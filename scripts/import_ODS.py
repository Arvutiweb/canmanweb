import pathlib, json
import pandas as pd
import subprocess
import sys
import time
import re
import unicodedata
from odf.opendocument import load
from odf.table import Table, TableCell, TableRow
from odf.teletype import extractText
from odf.text import P

ROOT = pathlib.Path(__file__).resolve().parents[1]
SCRIPTS = ROOT / "scripts"
CATALOG_ROOT = ROOT / "src/data/products"
PUBLIC_IMAGES = ROOT / "public/images"
AUTO_PRODUCTS_FILE = ROOT / "src/data/productCatalog/autoProducts.ts"
CATEGORY_ORDER_FILE = ROOT / "scripts" / "category_order.json"

RECENT_ODS_WINDOW_HOURS = 1

# SKUID, mille puhul ID=p (hindade/lao uuendamine) ei muuda andmeid veebis;
# käsk käsitletakse töötatuks ja ID-märker liigutatakse "ido" veerku.
WEB_PRICE_UPDATE_SKIP_SKUS = set()


def discover_recent_ods_files(scan_dir, hours):
    """Return *.ods files under scan_dir modified within the last `hours` hours.

    Files are sorted by modification time (oldest first) for deterministic order.
    Returns an empty list when no files match.
    """
    if hours is None:
        return []
    cutoff = time.time() - (hours * 3600)
    recent = []
    for path in scan_dir.glob("*.ods"):
        try:
            if path.is_file() and path.stat().st_mtime >= cutoff:
                recent.append(path)
        except OSError:
            continue
    recent.sort(key=lambda p: p.stat().st_mtime)
    return recent

def clean_text(v):
    """hoiab TEXT-ina, eemaldab .0 lõpu"""
    s = str(v).strip()
    if not s or s.lower() == 'nan':
        return ""
    # 340016.0 -> 340016
    if s.endswith('.0'):
        s = s[:-2]
    try:
        # 340016.0 (float) -> 340016
        if '.' in s:
            f = float(s)
            if f.is_integer():
                return str(int(f))
    except:
        pass
    return s


def parse_number(value):
    text = clean_text(value).replace(" ", "").replace(",", ".")
    if not text:
        return None
    try:
        return float(text)
    except ValueError:
        return None


def slugify(value):
    normalized = unicodedata.normalize("NFKD", value).encode("ascii", "ignore").decode("ascii")
    return re.sub(r"-+", "-", re.sub(r"[^a-z0-9]+", "-", normalized.lower())).strip("-")


_category_order_cache = None


def load_category_order():
    """Load category ordering config from category_order.json.

    Returns a dict mapping category name -> {order, highlight, color}.
    Also stores defaults under "__defaults__" key.
    Categories not in the config get default_order, default_highlight, default_color.
    """
    global _category_order_cache
    if _category_order_cache is not None:
        return _category_order_cache
    result = {}
    try:
        with open(CATEGORY_ORDER_FILE, encoding="utf-8") as f:
            config = json.load(f)
        default_order = config.get("default_order", 50)
        default_highlight = config.get("default_highlight", False)
        default_color = config.get("default_color", "")
        result["__defaults__"] = {
            "order": default_order,
            "highlight": default_highlight,
            "color": default_color,
        }
        for entry in config.get("categories", []):
            name = entry.get("name", "").strip()
            if name:
                result[name] = {
                    "order": entry.get("order", default_order),
                    "highlight": entry.get("highlight", default_highlight),
                    "color": entry.get("color", default_color),
                }
    except FileNotFoundError:
        print(f"HOIATUS: {CATEGORY_ORDER_FILE.name} ei leitud, kasutan vaikeväärtusi.")
        result["__defaults__"] = {"order": 50, "highlight": False, "color": ""}
    except Exception as e:
        print(f"HOIATUS: ei saanud lugeda {CATEGORY_ORDER_FILE.name}: {e}")
        result["__defaults__"] = {"order": 50, "highlight": False, "color": ""}
    _category_order_cache = result
    return result


def get_category_meta(category_name):
    """Return {order, highlight, color} for a category name.

    Categories not in the config get default_order, default_highlight, default_color.
    """
    config = load_category_order()
    meta = config.get(category_name)
    if meta:
        return meta
    return dict(config.get("__defaults__", {"order": 50, "highlight": False, "color": ""}))


def normalize_image_stem(name):
    return "".join(char.casefold() for char in pathlib.Path(name).stem if char.isalnum())


def refresh_image_maps():
    files = sorted(PUBLIC_IMAGES.glob("*.*"), key=lambda file: file.name.casefold())
    exact = {file.stem.casefold(): file.name for file in files}
    normalized = {}
    for file in files:
        normalized.setdefault(normalize_image_stem(file.name), []).append(file.name)
    return exact, normalized


stem_map, normalized_stem_map = refresh_image_maps()


def resolve_image(name):
    key = pathlib.Path(name).stem.casefold()
    real = stem_map.get(key)
    if not real:
        matches = normalized_stem_map.get(normalize_image_stem(name), [])
        if len(matches) == 1:
            real = matches[0]
    if not real:
        print(f"HOIATUS: pilti ei leitud: {name}; kasutan kohatäitjat.")
        return "/images/placeholder.webp"
    return f"/images/{real}"


def validate_new_product_fields(row, cols, sku, ods_name):
    """Validate required fields for ID=n (new product).
    
    Returns True if all required fields are present.
    Returns False and logs a single warning if any required field is missing,
    so the ID marker stays as 'n' and the row can be retried after the ODS
    is repaired.
    """
    value = lambda column: clean_text(row[cols[column]]) if column in cols else ""

    category = value("category")
    name = value("name")
    price = parse_number(value("price"))

    errors = []
    if not category:
        errors.append(("kategooria (Category) puudub", "C"))
    if not name:
        errors.append(("nimi (Name) puudub", "N"))
    if price is None:
        errors.append(("hind (Price) puudub või on vigane", "P"))

    if errors:
        name = value("name")
        first_col_letter = errors[0][1]
        print(
            f"HOIATUS: ID=n SKU {sku} (nimi: {name or '(puuduv)'}) ({ods_name}) - "
            f"{', '.join(e[0] for e in errors)}; k\u00e4sku ei t\u00f6\u00f6tatud, ID j\u00e4\u00e4b 'n' ja ootab ODS parandamist."
        )
        return False, first_col_letter
    return True, None


def create_product(row, cols, images):
    value = lambda column: clean_text(row[cols[column]]) if column in cols else ""
    sku = value("sku")
    title = value("name")
    categories = [part.strip() for part in value("category").split(">") if part.strip()]
    category_l1 = categories[0] if categories else "Muu"
    category_l2 = categories[1] if len(categories) > 1 else ""
    category_l3 = categories[2] if len(categories) > 2 else ""
    price = parse_number(value("price"))
    sale_price = parse_number(value("s_price"))
    if price is None:
        price = sale_price if sale_price is not None else 0
        sale_price = None
    elif sale_price is not None and (sale_price <= 0 or sale_price >= price):
        sale_price = None
    stock = parse_number(value("stock"))
    specs = {
        key: value(column)
        for key, column in (("CPU", "cpu"), ("RAM", "ram"), ("Disk", "disk"), ("OS", "os"))
        if value(column)
    }
    slug = slugify(f"{title} {sku}") or sku
    primary_image = images[0] if images else "/images/placeholder.webp"

    # Category ordering / highlighting
    cat_meta = get_category_meta(category_l1)

    product = {
        "id": sku,
        "sku": sku,
        "title": title or sku,
        "name": title or sku,
        "slug": slug,
        "brand": value("brand"),
        "price": price,
        "regularPrice": price,
        "salePrice": sale_price,
        "finalPrice": sale_price if sale_price is not None else price,
        "stock": int(stock) if stock is not None and stock.is_integer() else stock or 0,
        "condition": value("condition").lower() or "uus",
        "category": category_l1,
        "categories": " > ".join(categories),
        "categorySlug": "/".join(slugify(category) for category in categories),
        "categoryL1": category_l1,
        "topCategory": category_l1,
        "categoryL2": category_l2,
        "subCategory": category_l2,
        "categoryL3": category_l3,
        "categoryL4": categories[3] if len(categories) > 3 else "",
        "categoryPath": categories,
        "categoryOrder": cat_meta["order"],
        "categoryHighlight": cat_meta["highlight"],
        "categoryColor": cat_meta["color"],
        "tags": value("tags"),
        "color": value("color"),
        "specs": specs,
        "shortDescription": value("product short description"),
        "description": value("description"),
        "images": images or ["/images/placeholder.webp"],
        "image": primary_image,
        "imageUrl": primary_image,
        "rawImages": [],
    }
    return product


def apply_price_update(product, row, cols):
    updates = {}
    for column, field in (("stock", "stock"), ("price", "price"), ("s_price", "sale")):
        raw = clean_text(row[cols[column]]) if column in cols else ""
        if not raw:
            continue
        value = parse_number(raw)
        if value is None:
            print(f"HOIATUS: vigane {column} väärtus SKU {clean_text(row[cols['sku']])}: {raw}")
            return False
        updates[field] = value
    if not updates:
        print(f"HOIATUS: ID=p real SKU {clean_text(row[cols['sku']])} puuduvad hinna/lao väärtused.")
        return False

    if "stock" in updates:
        stock = updates["stock"]
        product["stock"] = int(stock) if stock.is_integer() else stock
    if "price" in updates:
        product["price"] = updates["price"]
        product["regularPrice"] = updates["price"]
        # If the ODS row does not provide a sale price, clear any existing
        # sale price so the final price falls back to the new regular price.
        if "sale" not in updates:
            product.pop("sale_price", None)
            product["salePrice"] = None
    if "sale" in updates:
        sale_price = updates["sale"]
        regular_price = product.get("regularPrice", product.get("price"))
        if sale_price <= 0 or regular_price is None or sale_price >= regular_price:
            product.pop("sale_price", None)
            product["salePrice"] = None
        else:
            product["sale_price"] = sale_price
            product["salePrice"] = sale_price

    sale_price = product.get("salePrice", product.get("sale_price"))
    product["finalPrice"] = sale_price if sale_price else product.get(
        "regularPrice", product.get("price")
    )
    return True


def apply_text_update(product, row, cols):
    """Update text/category fields of an existing product from an ODS row (ID=t).

    Overwrites, based on SKU, the fields: Brand, OS, Category2, Categories,
    Tags, Condition, Name, CPU, RAM, Disk, Product short description,
    Description. Recomputes slug when the name changes.

    Returns True if any field was changed.
    """
    value = lambda column: clean_text(row[cols[column]]) if column in cols else ""
    changed = False

    def set_field(key, new_value):
        nonlocal changed
        if new_value and product.get(key) != new_value:
            product[key] = new_value
            changed = True

    # Simple text fields
    name = value("name")
    if name:
        set_field("name", name)
        set_field("title", name)
    set_field("brand", value("brand"))
    set_field("condition", value("condition").lower() or "uus")
    set_field("tags", value("tags"))
    set_field("color", value("color"))
    set_field("shortDescription", value("product short description"))
    set_field("description", value("description"))
    # Specs (CPU, RAM, Disk, OS)
    specs = product.setdefault("specs", {})
    for field, column in (("CPU", "cpu"), ("RAM", "ram"), ("Disk", "disk"), ("OS", "os")):
        v = value(column)
        if v and specs.get(field) != v:
            specs[field] = v
            changed = True

    # Category / Category2 -> category hierarchy fields
    category_raw = value("category")
    if category_raw:
        categories = [part.strip() for part in category_raw.split(">") if part.strip()]
        if categories:
            category2 = value("category2")
            if category2 and len(categories) > 1:
                categories[1] = category2
            category_l1 = categories[0]
            category_l2 = categories[1] if len(categories) > 1 else ""
            category_l3 = categories[2] if len(categories) > 2 else ""
            category_l4 = categories[3] if len(categories) > 3 else ""
            categories_str = " > ".join(categories)
            set_field("category", category_l1)
            set_field("categoryL1", category_l1)
            set_field("topCategory", category_l1)
            set_field("categoryL2", category_l2)
            set_field("subCategory", category_l2)
            set_field("categoryL3", category_l3)
            set_field("categoryL4", category_l4)
            set_field("categories", categories_str)
            set_field("categorySlug", "/".join(slugify(c) for c in categories))
            set_field("categoryPath", categories)
            # Apply category ordering / highlighting metadata
            cat_meta = get_category_meta(category_l1)
            set_field("categoryOrder", str(cat_meta["order"]))
            set_field("categoryHighlight", "true" if cat_meta["highlight"] else "false")
            set_field("categoryColor", cat_meta["color"])

    # Recompute slug when the name changes
    sku = clean_text(row[cols["sku"]]) if "sku" in cols else ""
    if name:
        new_slug = slugify(f"{name} {sku}") or sku
        set_field("slug", new_slug)

    return changed


def get_cell_at(row, target_column, row_number):
    column_index = 0
    for cell in list(row.childNodes):
        if not getattr(cell, "qname", None) or cell.qname[1] not in (
            "table-cell",
            "covered-table-cell",
        ):
            continue
        repeat = int(cell.getAttribute("numbercolumnsrepeated") or 1)
        if column_index <= target_column < column_index + repeat:
            if repeat == 1:
                return cell
            offset = target_column - column_index
            target = TableCell()
            style = cell.getAttribute("stylename")
            if style:
                target.setAttribute("stylename", style)
            after_count = repeat - offset - 1
            if offset:
                cell.setAttribute("numbercolumnsrepeated", str(offset))
                row.insertBefore(target, cell.nextSibling)
            else:
                row.insertBefore(target, cell)
                if after_count:
                    cell.setAttribute("numbercolumnsrepeated", str(after_count))
                else:
                    row.removeChild(cell)
            if offset and after_count:
                after = TableCell()
                if style:
                    after.setAttribute("stylename", style)
                after.setAttribute("numbercolumnsrepeated", str(after_count))
                row.insertBefore(after, target.nextSibling)
            return target
        column_index += repeat
    raise ValueError(f"Lahtrit {target_column + 1} ei leitud ODS real {row_number}")


def set_cell_text(cell, value):
    for child in list(cell.childNodes):
        cell.removeChild(child)
    cell.setAttribute("valuetype", "string")
    if value:
        cell.addElement(P(text=value))


def build_sku_to_row_map(rows, sku_column_index):
    """Build a mapping from SKU value -> ODF table row index.

    Scans all table rows and extracts the SKU from the given column index.
    Returns {sku: table_row_index}.
    """
    mapping = {}
    for table_row_idx, row in enumerate(rows):
        cell_idx = 0
        sku = None
        for cell in list(row.childNodes):
            if not getattr(cell, "qname", None) or cell.qname[1] not in (
                "table-cell",
                "covered-table-cell",
            ):
                continue
            repeat = int(cell.getAttribute("numbercolumnsrepeated") or 1)
            if cell_idx <= sku_column_index < cell_idx + repeat:
                sku = extractText(cell).strip()
                break
            cell_idx += repeat
        if sku:
            mapping[sku] = table_row_idx
    return mapping


def move_processed_ids(ods, processed_rows, id_column, ido_column, sku_column_index):
    if not processed_rows:
        return

    document = load(str(ods))
    tables = document.spreadsheet.getElementsByType(Table)
    if not tables:
        raise ValueError(f"Töölehte ei leitud: {ods}")
    rows = list(tables[0].getElementsByType(TableRow))
    total_rows = len(rows)

    sku_to_row = build_sku_to_row_map(rows, sku_column_index)

    moved = 0
    skipped = 0
    for data_index, (action, sku) in processed_rows.items():
        if sku not in sku_to_row:
            print(f"HOIATUS: SKU {sku} ei leidu ODS tabelis failis {ods}, jätame vahele.")
            skipped += 1
            continue
        table_row_idx = sku_to_row[sku]

        # Kaitse: kirjutame ainult olemasolu reale, kosnever uuele reale
        if table_row_idx < 0 or table_row_idx >= total_rows:
            print(
                f"HOIATUS: SKU {sku} ridadeks {table_row_idx + 1} on väljaspool "
                f"tabeli vahemikku (1..{total_rows}), jätame vahele."
            )
            skipped += 1
            continue

        row = rows[table_row_idx]
        id_cell = get_cell_at(row, id_column, table_row_idx + 1)
        ido_cell = get_cell_at(row, ido_column, table_row_idx + 1)
        previous = extractText(ido_cell).strip()
        actions = [item.strip() for item in previous.split(",") if item.strip()]
        if action.casefold() not in {item.casefold() for item in actions}:
            actions.append(action)
        set_cell_text(ido_cell, ",".join(actions))
        set_cell_text(id_cell, "")
        moved += 1
        print(
            f"  {ods.name}: rida {table_row_idx + 1} SKU {sku} — id='{action}' liigutatud idod, id tühjendatud"
        )

    try:
        document.save(str(ods))
    except PermissionError as error:
        print(f"HOIATUS: ei saanud salvestada {ods}; sulge fail Excelis/LibreOfficis ja proovi uuesti.")
        return
    if skipped:
        print(f"{ods.name}: moved {moved} processed ID marker(s) to ido ({skipped} SKU ei leitud tabelis)")
    else:
        print(f"{ods.name}: moved {moved} processed ID marker(s) to ido")


def fix_failed_ids(ods, failed_rows, id_column, sku_column_index):
    """Change ID marker from 'n' to 'nX' (e.g. 'nP') for rows where validation failed.
    
    X is the first letter of the problematic column (P=Price, C=Category, N=Name).
    This signals to the user that the ODS file needs fixing before re-import.
    """
    if not failed_rows:
        return

    document = load(str(ods))
    tables = document.spreadsheet.getElementsByType(Table)
    if not tables:
        raise ValueError(f"Töölehte ei leitud: {ods}")
    rows = list(tables[0].getElementsByType(TableRow))
    total_rows = len(rows)

    sku_to_row = build_sku_to_row_map(rows, sku_column_index)

    fixed = 0
    skipped = 0
    for data_index, (col_letter, sku) in failed_rows.items():
        if sku not in sku_to_row:
            print(f"HOIATUS: SKU {sku} ei leidu ODS tabelis failis {ods}, jätame vahele.")
            skipped += 1
            continue
        table_row_idx = sku_to_row[sku]

        # Kaitse: kirjutame ainult olemasolu reale, kosnever uuele reale
        if table_row_idx < 0 or table_row_idx >= total_rows:
            print(
                f"HOIATUS: SKU {sku} ridadeks {table_row_idx + 1} on väljaspool "
                f"tabeli vahemikku (1..{total_rows}), jätame vahele."
            )
            skipped += 1
            continue

        row = rows[table_row_idx]
        id_cell = get_cell_at(row, id_column, table_row_idx + 1)
        current_id = extractText(id_cell).strip().lower()
        if current_id == "n":
            new_id = f"n{col_letter}"
            set_cell_text(id_cell, new_id)
            print(f"{ods.name}: rida {table_row_idx + 1} ID 'n' -> '{new_id}' (validation failed)")
            fixed += 1

    try:
        document.save(str(ods))
    except PermissionError as error:
        print(f"HOIATUS: ei saanud salvestada {ods}; sulge fail Excelis/LibreOfficis ja proovi uuesti.")
        return
    if skipped:
        print(f"{ods.name}: fixed {fixed} failed ID marker(s) ({skipped} SKU ei leitud tabelis)")
    elif fixed:
        print(f"{ods.name}: fixed {fixed} failed ID marker(s)")


def main():
    global stem_map, normalized_stem_map

    # --recent: scan all ODS files in scripts/ modified within the last hour
    if "--recent" in sys.argv:
        ods_files = discover_recent_ods_files(SCRIPTS, RECENT_ODS_WINDOW_HOURS)
        if not ods_files:
            window = f"the last {RECENT_ODS_WINDOW_HOURS} hour(s)"
            print(f"No .ods files modified in {window} under {SCRIPTS}.")
            print("Nothing to import.")
            return
        print(f"Leitud {len(ods_files)} ODS faili viimase {RECENT_ODS_WINDOW_HOURS} tunni jooksul:")
    else:
        ods_files = []
        for arg in sys.argv[1:]:
            p = pathlib.Path(arg)
            if p.is_absolute():
                ods_files.append(p)
            else:
                candidate = ROOT / arg
                if not candidate.is_file():
                    candidate = SCRIPTS / arg
                ods_files.append(candidate)
        if not ods_files:
            # Auto-discover all ODS files in scripts/ directory when no args given
            ods_files = sorted(SCRIPTS.glob("*.ods"))
            if not ods_files:
                print("HOIATUS: ODS-faile ei leitud scripts/ kaustas.")
                return
            print(f"Leitud {len(ods_files)} ODS-faili automaatselt:")
    for ods in ods_files:
        if not ods.is_file():
            raise FileNotFoundError(f"ODS-faili ei leitud: {ods}")

    spreadsheets = []
    image_rows_found = False
    for ods in ods_files:
        try:
            df = pd.read_excel(ods, engine='odf', dtype=str).fillna("")
        except Exception as error:
            print(f"HOIATUS: ei saanud lugeda {ods.name} ({error}), jätame vahele")
            continue
        cols = {c.lower(): c for c in df.columns}
        c_id = cols.get("id")
        c_ido = cols.get("ido")
        c_images = cols.get("images")

        # Skip files that have no active ID commands in the "id" column.
        # The "ido" column is history (already-processed markers moved there by
        # move_processed_ids) and must not trigger re-processing.
        has_active_ids = c_id and df[c_id].str.strip().str.lower().isin(["i", "n", "p", "t"]).any()
        has_image_rows = c_id and c_images and (
            df[c_id].str.strip().str.lower().isin(["i", "n"])
            & df[c_images].str.strip().ne("")
        ).any()
        if not has_active_ids and not has_image_rows:
            continue

        if c_id and df[c_id].str.strip().str.lower().isin(["i", "n", "p", "t"]).any():
            if "ido" not in cols:
                raise ValueError(f"ODS-failis puudub ido veerg: {ods}")
            try:
                with ods.open("r+b"):
                    pass
            except OSError as error:
                print(f"HOIATUS: ei saanud avada {ods} kirjutamiseks; sulge fail Excelis/LibreOfficis.")
                continue
        if c_id and c_images:
            image_rows = (
                df[c_id].str.strip().str.lower().isin(["i", "n"])
                & df[c_images].str.strip().ne("")
            )
            image_rows_found = image_rows_found or image_rows.any()
        spreadsheets.append((ods, df, cols))

    if image_rows_found:
        converter = ROOT / "scripts" / "convert-to-webp.py"
        subprocess.run([sys.executable, str(converter)], cwd=ROOT, check=False)
        stem_map, normalized_stem_map = refresh_image_maps()
    
    sku_map = {}
    file_cache = {}
    updated_json_files = set()
    for jf in CATALOG_ROOT.rglob("*.json"):
        try:
            data = json.loads(jf.read_text(encoding='utf-8'))
            if isinstance(data, list):
                file_cache[jf] = data
                for idx, prod in enumerate(data):
                    sku = clean_text(prod.get("sku",""))
                    if sku:
                        prod["sku"] = sku  # veendu et catalogis on TEXT
                        sku_map.setdefault(sku, []).append(("json", jf, idx))
        except Exception as e:
            pass

    auto_products_content = AUTO_PRODUCTS_FILE.read_text(encoding='utf-8')
    array_start = auto_products_content.index("[", auto_products_content.index("=", auto_products_content.index("export const autoProducts")))
    array_end = auto_products_content.rfind("];")
    if array_end < array_start:
        raise ValueError(f"Vigane automaatse tootekataloogi fail: {AUTO_PRODUCTS_FILE}")
    auto_products = json.loads(auto_products_content[array_start:array_end + 1])
    for idx, product in enumerate(auto_products):
        sku = clean_text(product.get("sku", ""))
        if sku:
            sku_map.setdefault(sku, []).append(("auto", auto_products, idx))

    print(f"Catalogis {len(sku_map)} SKU")

    updated_auto_products = False
    processed_ids = {}
    failed_ids = {}
    for ods, df, cols in spreadsheets:
        c_id = cols.get("id")
        c_sku = cols.get("sku")
        c_images = cols.get("images")
        if not c_id or not c_sku or not c_images:
            continue

        for row_index, row in df.iterrows():
            action = clean_text(row[c_id]).lower()
            if action not in ("i", "n", "p", "t"):
                continue
            sku = clean_text(row[c_sku])
            if not sku:
                continue
            if action == "p":
                if sku not in sku_map:
                    name = clean_text(row[cols.get("name", "")]) if cols.get("name") else ""
                    print(
                        f"HOIATUS: ID=p SKU {sku} (nimi: {name or '(puuduv)'}) ({ods.name}) ei leidu tootekataloogis; k\u00e4sku ei t\u00f6\u00f6tatud."
                    )
                    continue
                # ID=p ei muuda hinto/laudu veebis needeks SKU-deks, mille puhul
                # see on keelatud; k\u00e4sk k\u00f5igetakse t\u00f6\u00f6atud (m\u00e4rker liigutatud idod).
                if sku in WEB_PRICE_UPDATE_SKIP_SKUS:
                    processed = processed_ids.setdefault(
                        ods,
                        {
                            "rows": {},
                            "id_column": list(df.columns).index(c_id),
                            "ido_column": list(df.columns).index(cols["ido"]),
                            "sku_column": list(df.columns).index(c_sku),
                        },
                    )
                    processed["rows"][row_index] = (action, sku)
                    print(
                        f"{ods.name}: {sku} p -> hinnamuudatus v\u00e4listatud veebis, ID liigutatud idod"
                    )
                    continue
                updated = False
                for catalog_type, catalog_ref, idx in sku_map[sku]:
                    catalog = file_cache[catalog_ref] if catalog_type == "json" else catalog_ref
                    if apply_price_update(catalog[idx], row, cols):
                        updated = True
                        if catalog_type == "json":
                            updated_json_files.add(catalog_ref)
                        else:
                            updated_auto_products = True
                if updated:
                    processed = processed_ids.setdefault(
                        ods,
                        {
                            "rows": {},
                            "id_column": list(df.columns).index(c_id),
                            "ido_column": list(df.columns).index(cols["ido"]),
                            "sku_column": list(df.columns).index(c_sku),
                        },
                    )
                    processed["rows"][row_index] = (action, sku)
                    print(f"{ods.name}: {sku} p -> hind/ladu uuendatud")
                continue
            if action == "t":
                raw = str(row[c_images]).strip() if c_images else ""
                parts = [x.strip() for x in raw.replace(";", ",").split(",") if x.strip()]
                if sku not in sku_map:
                    # SKU not found: create a new product from ODS row (same as ID=n)
                    print(f"HOIATUS: ID=t SKU {sku} ({ods.name}) ei leidu tootekataloogis; loon uue toote.")
                    product = create_product(row, cols, [resolve_image(name) for name in parts])
                    auto_products.append(product)
                    sku_map[sku] = [("auto", auto_products, len(auto_products) - 1)]
                    updated_auto_products = True
                    processed = processed_ids.setdefault(
                        ods,
                        {
                            "rows": {},
                            "id_column": list(df.columns).index(c_id),
                            "ido_column": list(df.columns).index(cols["ido"]),
                            "sku_column": list(df.columns).index(c_sku),
                        },
                    )
                    processed["rows"][row_index] = (action, sku)
                    print(f"{ods.name}: {sku} t -> uus toode lisatud (SKU puudus kataloogis)")
                    continue
                updated = False
                for catalog_type, catalog_ref, idx in sku_map[sku]:
                    catalog = file_cache[catalog_ref] if catalog_type == "json" else catalog_ref
                    if apply_text_update(catalog[idx], row, cols):
                        updated = True
                        if catalog_type == "json":
                            updated_json_files.add(catalog_ref)
                        else:
                            updated_auto_products = True
                # ID=t command is always considered executed: move marker to ido regardless
                processed = processed_ids.setdefault(
                    ods,
                    {
                        "rows": {},
                        "id_column": list(df.columns).index(c_id),
                        "ido_column": list(df.columns).index(cols["ido"]),

                        "sku_column": list(df.columns).index(c_sku),

                    },
                )
                processed["rows"][row_index] = (action, sku)
                if updated:
                    print(f"{ods.name}: {sku} t -> tekstid/kategooriad uuendatud")
                else:
                    print(f"{ods.name}: {sku} t -> toimitud (muudatusi ei olnud)")
                continue
            raw = str(row[c_images]).strip()
            parts = [x.strip() for x in raw.replace(";", ",").split(",") if x.strip()]

            # Validate required fields for ID=n before creating/updating
            if action == "n":
                valid, col_letter = validate_new_product_fields(row, cols, sku, ods.name)
                if not valid:
                    # Validation failed: skip execution, track ID for marker fix (n -> nX)
                    failed = failed_ids.setdefault(
                        ods,
                        {
                            "rows": {},
                            "id_column": list(df.columns).index(c_id),
                            "sku_column": list(df.columns).index(c_sku),
                        },
                    )
                    failed["rows"][row_index] = (col_letter, sku)
                    continue

            if action in ("n", "i") and sku not in sku_map:
                product = create_product(row, cols, [resolve_image(name) for name in parts])
                auto_products.append(product)
                sku_map[sku] = [("auto", auto_products, len(auto_products) - 1)]
                updated_auto_products = True
                processed = processed_ids.setdefault(
                    ods,
                    {
                        "rows": {},
                        "id_column": list(df.columns).index(c_id),
                        "ido_column": list(df.columns).index(cols["ido"]),

                        "sku_column": list(df.columns).index(c_sku),

                    },
                )
                processed["rows"][row_index] = (action, sku)
                print(f"{ods.name}: {sku} {action} -> uus toode lisatud")
                continue
            if action == "n" and sku in sku_map:
                # Overwrite existing product data from ODS instead of creating duplicates
                product_data = create_product(row, cols, [resolve_image(name) for name in parts])
                for catalog_type, catalog_ref, idx in sku_map[sku]:
                    catalog = file_cache[catalog_ref] if catalog_type == "json" else catalog_ref
                    catalog[idx] = product_data
                    if catalog_type == "json":
                        updated_json_files.add(catalog_ref)
                    else:
                        catalog[idx]["image"] = product_data["image"]
                        catalog[idx]["imageUrl"] = product_data["imageUrl"]
                        updated_auto_products = True
                processed = processed_ids.setdefault(
                    ods,
                    {
                        "rows": {},
                        "id_column": list(df.columns).index(c_id),
                        "ido_column": list(df.columns).index(cols["ido"]),

                        "sku_column": list(df.columns).index(c_sku),

                    },
                )
                processed["rows"][row_index] = (action, sku)
                print(f"{ods.name}: {sku} n -> olemasoleva toodu andmed uuendatud")
                continue
            if action == "i" and sku in sku_map:
                # ID=i = images only update for existing product
                updated = False
                if parts:
                    imgs = [resolve_image(x) for x in parts]
                    for catalog_type, catalog_ref, idx in sku_map[sku]:
                        catalog = file_cache[catalog_ref] if catalog_type == "json" else catalog_ref
                        catalog[idx]["images"] = imgs
                        if catalog_type == "json":
                            updated_json_files.add(catalog_ref)
                        else:
                            catalog[idx]["image"] = imgs[0]
                            catalog[idx]["imageUrl"] = imgs[0]
                            updated_auto_products = True
                    updated = True
                # ID=i is always considered executed: move marker to ido regardless
                processed = processed_ids.setdefault(
                    ods,
                    {
                        "rows": {},
                        "id_column": list(df.columns).index(c_id),
                        "ido_column": list(df.columns).index(cols["ido"]),

                        "sku_column": list(df.columns).index(c_sku),

                    },
                )
                processed["rows"][row_index] = (action, sku)
                if updated:
                    print(f"{ods.name}: {sku} i -> pildid uuendatud")
                else:
                    print(f"{ods.name}: {sku} i -> toimitud (muudatusi ei olnud)")
                continue
            if sku not in sku_map:
                name = clean_text(row[cols.get("name", "")]) if cols.get("name") else ""
                print(
                    f"HOIATUS: ID={action} SKU {sku} (nimi: {name or '(puuduv)'}) ({ods.name}) ei leidu tootekataloogis; k\u00e4sku ei t\u00f6\u00f6tatud."
                )
                continue
            if not raw:
                continue
            if not parts:
                continue

            imgs = [resolve_image(x) for x in parts]
            for catalog_type, catalog_ref, idx in sku_map[sku]:
                catalog = file_cache[catalog_ref] if catalog_type == "json" else catalog_ref
                catalog[idx]["images"] = imgs
                if catalog_type == "json":
                    updated_json_files.add(catalog_ref)
                else:
                    catalog[idx]["image"] = imgs[0]
                    catalog[idx]["imageUrl"] = imgs[0]
                    updated_auto_products = True
            processed = processed_ids.setdefault(
                ods,
                {
                    "rows": {},
                    "id_column": list(df.columns).index(c_id),
                    "ido_column": list(df.columns).index(cols["ido"]),

                    "sku_column": list(df.columns).index(c_sku),

                },
            )
            processed["rows"][row_index] = (action, sku)
            print(f"{ods.name}: {sku} {action} -> {imgs}")

    for jf in updated_json_files:
        jf.write_text(json.dumps(file_cache[jf], ensure_ascii=False, indent=2), encoding='utf-8')

    if updated_auto_products:
        serialized = json.dumps(auto_products, ensure_ascii=False, indent=2)
        updated_count = re.sub(
            r"(?m)^// (.+ failist, )\d+ toodet$",
            lambda match: f"// {match.group(1)}{len(auto_products)} toodet",
            auto_products_content,
            count=1,
        )
        updated_array_start = updated_count.index(
            "[",
            updated_count.index("=", updated_count.index("export const autoProducts")),
        )
        AUTO_PRODUCTS_FILE.write_text(
            updated_count[:updated_array_start] + serialized + auto_products_content[array_end + 1:],
            encoding='utf-8',
        )

    for ods, processed in processed_ids.items():
        move_processed_ids(
            ods,
            processed["rows"],
            processed["id_column"],
            processed["ido_column"],
            processed["sku_column"],
        )

    for ods, failed in failed_ids.items():
        fix_failed_ids(ods, failed["rows"], failed["id_column"], failed["sku_column"])

if __name__ == "__main__":
    main()