from odf.opendocument import load
from odf.table import Table, TableRow
from odf.teletype import extractText

doc = load('scripts/WPI_Desktops.ods')
tables = doc.spreadsheet.getElementsByType(Table)
table = tables[0]
rows = list(table.getElementsByType(TableRow))

header = rows[0]
header_cells = []
for cell in list(header.childNodes):
    if getattr(cell, 'qname', None) and cell.qname[1] in ('table-cell', 'covered-table-cell'):
        header_cells.append(extractText(cell).strip())
print('HEADER:', header_cells)
print('NUM COLUMNS:', len(header_cells))

col_map = {}
for i, h in enumerate(header_cells):
    col_map[h.lower()] = i

print('Column map:', col_map)

# Print first 15 data rows
for row_idx in range(1, min(16, len(rows))):
    row = rows[row_idx]
    cells = []
    for cell in list(row.childNodes):
        if getattr(cell, 'qname', None) and cell.qname[1] in ('table-cell', 'covered-table-cell'):
            cells.append(extractText(cell).strip())
    print(f'Row {row_idx+1}: {cells[:8]}')
