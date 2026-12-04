import pandas as pd
import json
import pathlib
import re
import unicodedata

ROOT = pathlib.Path(__file__).resolve().parents[1]
CATALOG_ROOT = ROOT / "src/data/products"
AUTO_PRODUCTS_FILE = ROOT / "src/data/productCatalog/autoProducts.ts"

def clean_text(v):
    s = str(v).strip()
    if not s or s.lower() == 'nan':
        return ""
    if s.endswith('.0'):
        s = s[:-2]
    try:
        if '.' in s:
            f = float(s)
            if f.is_integer():
                return str(int(f))
    except:
        pass
    return s

# Read ODS with pandas
ods = pathlib.Path("scripts/WPI_Desktops.ods")
df = pd.read_excel(ods, engine='odf', dtype=str).fillna("")
cols = {c.lower(): c for c in df.columns}
print("Columns:", list(df.columns))
print("Cols map:", cols)

# Find rows with ID=t
c_id = cols.get("id")
c_sku = cols.get("sku")
for row_index, row in df.iterrows():
    action = clean_text(row[c_id]).lower()
    if action == "t":
        sku = clean_text(row[c_sku])
        print(f"\n=== Row {row_index+2}: ID=t, SKU={sku} ===")
        for col_name in df.columns:
            val = clean_text(row[col_name])
            if val:
                print(f"  {col_name} = '{val}'")

# Now load existing product from autoProducts.ts
auto_products_content = AUTO_PRODUCTS_FILE.read_text(encoding='utf-8')
array_start = auto_products_content.index("[", auto_products_content.index("=", auto_products_content.index("export const autoProducts")))
array_end = auto_products_content.rfind("];")
auto_products = json.loads(auto_products_content[array_start:array_end + 1])

for sku in ["320001", "320002", "320075"]:
    for idx, product in enumerate(auto_products):
        if product.get("sku") == sku:
            print(f"\n=== Existing product SKU={sku} ===")
            for key in ["name", "brand", "condition", "tags", "color", "shortDescription", "description", "category", "categoryL1", "categoryL2", "categoryL3", "categories", "specs"]:
                val = product.get(key, "")
                if isinstance(val, dict):
                    print(f"  {key} = {val}")
                elif val:
                    print(f"  {key} = '{val}'")
            break
