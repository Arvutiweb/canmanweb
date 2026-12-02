#!/usr/bin/env python3
"""Add_All_products.py - Add all products (including images) from all ODS files to the web.

Scans every .ods file in the scripts/ directory, reads every data row, and:
- Creates new products for SKUs not yet in the catalog.
- Overwrites existing products when any field differs from the ODS data.
- Resolves and assigns product images from public/images/.

Usage:
    python scripts/Add_All_products.py
"""

import json
import pathlib
import re
import sys
import unicodedata

import pandas as pd

ROOT = pathlib.Path(__file__).resolve().parents[1]
CATALOG_ROOT = ROOT / "src/data/products"
PUBLIC_IMAGES = ROOT / "public/images"
AUTO_PRODUCTS_FILE = ROOT / "src/data/productCatalog/autoProducts.ts"
SCRIPTS_DIR = ROOT / "scripts"


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def clean_text(v):
    """hoiab TEXT-ina, eemaldab .0 lõpu"""
    s = str(v).strip()
    if not s or s.lower() == "nan":
        return ""
    if s.endswith(".0"):
        s = s[:-2]
    try:
        if "." in s:
            f = float(s)
            if f.is_integer():
                return str(int(f))
    except Exception:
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


# ---------------------------------------------------------------------------
# Product creation from ODS row
# ---------------------------------------------------------------------------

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


# ---------------------------------------------------------------------------
# Difference detection
# ---------------------------------------------------------------------------

def products_differ(existing, new):
    """Return True if any relevant field differs between existing and new product."""
    fields = [
        "title", "name", "slug", "brand", "price", "regularPrice", "salePrice",
        "finalPrice", "stock", "condition", "category", "categories",
        "categorySlug", "categoryL1", "topCategory", "categoryL2", "subCategory",
        "categoryL3", "categoryL4", "categoryPath", "tags", "color", "specs",
        "shortDescription", "description", "images", "image", "imageUrl",
    ]
    for field in fields:
        if existing.get(field) != new.get(field):
            return True
    return False


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------

def main():
    # 1. Discover all ODS files in scripts/
    ods_files = sorted(SCRIPTS_DIR.glob("*.ods"))
    if not ods_files:
        print("HOIATUS: ODS-faile ei leitud scripts/ kaustas.")
        return

    print(f"Leitud {len(ods_files)} ODS-faili:")
    for ods in ods_files:
        print(f"  - {ods.name}")

    # 2. Build SKU index from existing catalog (JSON files + autoProducts.ts)
    sku_map = {}
    file_cache = {}
    updated_json_files = set()

    for jf in CATALOG_ROOT.rglob("*.json"):
        try:
            data = json.loads(jf.read_text(encoding="utf-8"))
            if isinstance(data, list):
                file_cache[jf] = data
                for idx, prod in enumerate(data):
                    sku = clean_text(prod.get("sku", ""))
                    if sku:
                        prod["sku"] = sku
                        sku_map.setdefault(sku, []).append(("json", jf, idx))
        except Exception as e:
            print(f"HOIATUS: ei saanud lugeda {jf}: {e}")

    # Load autoProducts.ts
    auto_products_content = AUTO_PRODUCTS_FILE.read_text(encoding="utf-8")
    array_start = auto_products_content.index("[", auto_products_content.index("=", auto_products_content.index("export const autoProducts")))
    array_end = auto_products_content.rfind("];")
    if array_end < array_start:
        raise ValueError(f"Vigane automaatse tootekataloogi fail: {AUTO_PRODUCTS_FILE}")
    auto_products = json.loads(auto_products_content[array_start:array_end + 1])
    for idx, product in enumerate(auto_products):
        sku = clean_text(product.get("sku", ""))
        if sku:
            sku_map.setdefault(sku, []).append(("auto", auto_products, idx))

    print(f"\nCatalogis {len(sku_map)} unikaalset SKU-d")

    # 3. Process each ODS file
    updated_auto_products = False
    total_new = 0
    total_updated = 0
    total_skipped = 0

    for ods in ods_files:
        print(f"\n{'='*60}")
        print(f"Töötlen: {ods.name}")
        print(f"{'='*60}")

        try:
            df = pd.read_excel(ods, engine="odf", dtype=str).fillna("")
        except Exception as e:
            print(f"HOIATUS: ei saanud lugeda {ods}: {e}")
            continue

        cols = {c.lower(): c for c in df.columns}
        c_sku = cols.get("sku")
        c_images = cols.get("images")

        if not c_sku:
            print(f"  HOIATUS: 'sku' veergu ei leitud, jätan vahele.")
            continue

        for row_index, row in df.iterrows():
            sku = clean_text(row[c_sku]) if c_sku else ""
            if not sku:
                continue

            # Resolve images
            images = []
            if c_images:
                raw = str(row[c_images]).strip()
                if raw:
                    parts = [x.strip() for x in raw.replace(";", ",").split(",") if x.strip()]
                    images = [resolve_image(name) for name in parts]

            new_product = create_product(row, cols, images)

            if sku not in sku_map:
                # New product - add to autoProducts.ts
                auto_products.append(new_product)
                sku_map[sku] = [("auto", auto_products, len(auto_products) - 1)]
                updated_auto_products = True
                total_new += 1
                print(f"  [UUS] {sku} -> {new_product['title'][:60]}")
            else:
                # Existing product - check for differences
                changed = False
                for catalog_type, catalog_ref, idx in sku_map[sku]:
                    catalog = file_cache[catalog_ref] if catalog_type == "json" else catalog_ref
                    existing = catalog[idx]
                    if products_differ(existing, new_product):
                        catalog[idx] = new_product
                        changed = True
                        if catalog_type == "json":
                            updated_json_files.add(catalog_ref)
                        else:
                            catalog[idx]["image"] = new_product["image"]
                            catalog[idx]["imageUrl"] = new_product["imageUrl"]
                            updated_auto_products = True

                if changed:
                    total_updated += 1
                    print(f"  [UUENDATUD] {sku} -> {new_product['title'][:60]}")
                else:
                    total_skipped += 1
                    print(f"  [MUUDATU] {sku}")

    # 4. Write updated JSON files
    for jf in updated_json_files:
        jf.write_text(json.dumps(file_cache[jf], ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"  Kirjutatud: {jf.relative_to(ROOT)}")

    # 5. Write updated autoProducts.ts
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
            encoding="utf-8",
        )
        print(f"  Kirjutatud: {AUTO_PRODUCTS_FILE.relative_to(ROOT)}")

    # 6. Summary
    print(f"\n{'='*60}")
    print("KOKKUVÕTE")
    print(f"{'='*60}")
    print(f"  Uusi tooteid lisatud:  {total_new}")
    print(f"  Olemasolevaid uuendatud: {total_updated}")
    print(f"  Muudatuseta jäänud:     {total_skipped}")
    print(f"{'='*60}")


if __name__ == "__main__":
    main()