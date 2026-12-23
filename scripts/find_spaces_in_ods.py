import pathlib, pandas as pd

SCRIPTS = pathlib.Path('G:\\canman_react\\projekt\\scripts')
for ods in sorted(SCRIPTS.glob('*.ods')):
    try:
        df = pd.read_excel(ods, engine='odf', dtype=str).fillna('')
    except Exception as e:
        print(f'{ods.name}: VIGA lugemisel: {e}')
        continue
    cols = {c.lower(): c for c in df.columns}
    c_id = cols.get('id')
    c_images = cols.get('images')
    if not c_id or not c_images:
        continue
    mask = df[c_id].str.strip().str.lower().isin(['n','i']) & df[c_images].str.strip().ne('')
    for idx, row in df[mask].iterrows():
        imgs = str(row[c_images]).strip()
        parts = [x.strip() for x in imgs.replace(';', ',').split(',') if x.strip()]
        for p in parts:
            if ' ' in p:
                sku_col = cols.get('sku', 'SKU')
                sku = str(row.get(sku_col, '')).strip()
                print(f'{ods.name} rida {idx+2}: id={row[c_id]} sku={sku} image="{p}" -> "{p.replace(" ", "_")}"')
