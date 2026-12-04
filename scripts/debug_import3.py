import pandas as pd
import pathlib

ods = pathlib.Path("scripts/WPI_Desktops.ods")
df = pd.read_excel(ods, engine='odf', dtype=str).fillna("")
print("Shape:", df.shape)
print("Columns:", list(df.columns))
print("\nFirst 15 rows, ID column values:")
for i in range(min(15, len(df))):
    row = df.iloc[i]
    id_val = row.get('ID', 'N/A')
    sku_val = row.get('SKU', 'N/A')
    print(f"  Row {i+2}: ID='{id_val}', SKU='{sku_val}'")
