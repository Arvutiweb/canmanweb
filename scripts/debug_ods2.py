from odf.opendocument import load
from odf.table import Table, TableRow, TableCell
from odf.teletype import extractText

doc = load('scripts/WPI_Desktops.ods')
tables = doc.spreadsheet.getElementsByType(Table)
table = tables[0]
rows = list(table.getElementsByType(TableRow))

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
            return cell
        column_index += repeat
    return None

# Print header
header = rows[0]
header_cells = []
col_index = 0
for cell in list(header.childNodes):
    if not getattr(cell, "qname", None) or cell.qname[1] not in (
        "table-cell", "covered-table-cell",
    ):
        continue
    repeat = int(cell.getAttribute("numbercolumnsrepeated") or 1)
    for _ in range(repeat):
        header_cells.append(extractText(cell).strip())
    col_index += repeat

print('HEADER:', header_cells)
print('NUM COLUMNS:', len(header_cells))

col_map = {}
for i, h in enumerate(header_cells):
    if h:
        col_map[h.lower()] = i

print('Column map:', col_map)

# Print rows with SKU 320001, 320002, 320075 using get_cell_at
for row_idx in range(1, len(rows)):
    row = rows[row_idx]
    id_cell = get_cell_at(row, col_map.get('id', 13), row_idx + 1)
    ido_cell = get_cell_at(row, col_map.get('ido', 0), row_idx + 1)
    sku_cell = get_cell_at(row, col_map.get('sku', 8), row_idx + 1)
    
    id_val = extractText(id_cell).strip() if id_cell else ''
    ido_val = extractText(ido_cell).strip() if ido_cell else ''
    sku_val = extractText(sku_cell).strip() if sku_cell else ''
    
    if sku_val in ('320001', '320002', '320075'):
        print(f"\n=== Row {row_idx+1}: ID='{id_val}', ido='{ido_val}', SKU='{sku_val}' ===")
        for col_name in ['name', 'brand', 'condition', 'tags', 'color', 'category', 'category2', 'cpu', 'ram', 'disk', 'os', 'product short description', 'description']:
            if col_name in col_map:
                cell = get_cell_at(row, col_map[col_name], row_idx + 1)
                val = extractText(cell).strip() if cell else ''
                if val:
                    print(f"  {col_name} = '{val}'")
