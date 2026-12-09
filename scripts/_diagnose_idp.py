import pathlib, pandas as pd, json, re

ROOT = pathlib.Path(r"g:\canman_react\projekt")
SCRIPTS = ROOT / "scripts"
AUTO_PRODUCTS = ROOT / "src/data/productCatalog/autoProducts.ts"

def clean(v):
    s = str(v).strip()
    return "" if not s or s.lower() == "nan" else s

def parse_number(value):
    text = clean(value).replace(" ", "").replace(",", ".")
    if not text:
        return None
    try:
        return float(text)
    except ValueError:
        return None

# Load autoProducts.ts (same method as import_ODS.py)
text = AUTO_PRODUCTS.read_text(encoding="utf-8")
array_start = text.index("[", text.index("=", text.index("export const autoProducts")))
array_end = text.rfind("];")
catalog = json.loads(text[array_start:array_end + 1])
cat_by_sku = {}
for prod in catalog:
    sku = clean(prod.get("sku", ""))
    if sku:
        cat_by_sku[sku] = prod

print(f"Catalog loaded: {len(cat_by_sku)} SKUs")
print()

# Scan ODS files for ID=p rows (and ido=p as fallback)
ods_files = sorted(SCRIPTS.glob("*.ods"))
found_any = False

for ods in ods_files:
    try:
        # Read only needed columns to save memory
        df = pd.read_excel(ods, engine="odf", dtype=str, usecols=lambda c: c.lower() in ("id", "ido", "sku", "price", "s_price", "stock", "name")).fillna("")
        cols = {c.lower(): c for c in df.columns}
        c_id = cols.get("id"); c_ido = cols.get("ido"); c_sku = cols.get("sku")
        c_price = cols.get("price"); c_sprice = cols.get("s_price"); c_stock = cols.get("stock")
        if not c_id or not c_sku:
            continue
        # Check both id=p and (id empty AND ido=p)
        mask = df[c_id].str.strip().str.lower() == "p"
        # Also check ido=p where id is empty
        if c_ido:
            mask = mask | ((df[c_id].str.strip() == "") & (df[c_ido].str.strip().str.lower() == "p"))
        sub = df[mask]
        if len(sub) == 0:
            continue
        found_any = True
        print("=" * 80)
        print(f"ODS: {ods.name}")
        for _, row in sub.iterrows():
            sku = clean(row[c_sku]) if c_sku in row else ""
            price_ods = clean(row[c_price]) if c_price and c_price in row else "(missing)"
            sprice_ods = clean(row[c_sprice]) if c_sprice and c_sprice in row else "(missing)"
            stock_ods = clean(row[c_stock]) if c_stock and c_stock in row else "(missing)"
            ido = clean(row[c_ido]) if c_ido and c_ido in row else ""
            print(f"\n  SKU={sku} | id={clean(row[c_id]) if c_id in row else ''} | ido={ido}")
            print(f"    ODS:  price={price_ods} | s_price={sprice_ods} | stock={stock_ods}")
            
            if sku in cat_by_sku:
                p = cat_by_sku[sku]
                print(f"    CAT:  price={p.get('price')} | regularPrice={p.get('regularPrice')} | salePrice={p.get('salePrice')} | finalPrice={p.get('finalPrice')}")
                
                # Simulate apply_price_update
                price_val = parse_number(price_ods) if price_ods != "(missing)" else None
                sprice_val = parse_number(sprice_ods) if sprice_ods != "(missing)" else None
                updates = {}
                if price_val is not None:
                    updates["price"] = price_val
                if sprice_val is not None:
                    updates["sale"] = sprice_val
                
                if not updates:
                    print("    RESULT: NO UPDATES (all price fields empty in ODS)")
                else:
                    new_price = updates.get("price", p.get("price"))
                    new_regular = updates.get("price", p.get("regularPrice"))
                    new_sale = p.get("salePrice")
                    if "price" in updates and "sale" not in updates:
                        new_sale = None  # My fix clears sale
                    new_final = new_sale if new_sale else new_regular
                    print(f"    WOULD BE: price={new_price} | regularPrice={new_regular} | salePrice={new_sale} | finalPrice={new_final}")
                    if new_final == p.get("finalPrice"):
                        print("    *** finalPrice would NOT change ***")
                    else:
                        print("    *** finalPrice WOULD change ***")
            else:
                print(f"    CAT:  SKU NOT FOUND in catalog")
    except Exception as e:
        print(f"ERR reading {ods.name}: {e}")

if not found_any:
    print("No ID=p rows found in any ODS file.")

print("\nDone.")
