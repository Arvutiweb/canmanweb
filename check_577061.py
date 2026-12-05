import pathlib, pandas as pd
ods = pathlib.Path('scripts/WPI_Multimedia.ods')
df = pd.read_excel(ods, engine='odf', dtype=str).fillna('')
cols = {c.lower(): c for c in df.columns}
c_category = cols.get('category')
for i, row in df.iterrows():
    idv = str(row.get(cols.get('id', ''), '')).strip() if cols.get('id') else ''
    idov = str(row.get(cols.get('ido', ''), '')).strip() if cols.get('ido') else ''
    sku = str(row.get(cols.get('sku', ''), '')).strip()
    if sku == '577061':
        cat = row[c_category] if c_category else ''
        print('row %d: id=%r ido=%r sku=%r category=%r' % (i, idv, idov, sku, cat))