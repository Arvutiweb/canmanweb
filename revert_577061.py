import pathlib
from odf.opendocument import load
from odf.table import Table, TableRow, TableCell
from odf.teletype import extractText
from odf.text import P

SCRIPTS = pathlib.Path("scripts")

def get_cell_at(row, target_column):
    column_index = 0
    for cell in list(row.childNodes):
        if not getattr(cell, "qname", None) or cell.qname[1] not in ("table-cell", "covered-table-cell"):
            continue
        repeat = int(cell.getAttribute("numbercolumnsrepeated") or 1)
        if column_index <= target_column < column_index + repeat:
            return cell
        column_index += repeat
    raise ValueError(f"Column {target_column} not found in row")

def set_cell_text(cell, value):
    for child in list(cell.childNodes):
        cell.removeChild(child)
    cell.setAttribute("valuetype", "string")
    if value:
        cell.addElement(P(text=value))

# Revert WPI_Multimedia.ods: move 'n' from ido back to id for SKU 577061
ods_path = SCRIPTS / "WPI_Multimedia.ods"
document = load(str(ods_path))
tables = document.spreadsheet.getElementsByType(Table)
rows = list(tables[0].getElementsByType(TableRow))

# Find column indices from header row
header_row = rows[0]
col_indices = {}
col_index = 0
for cell in list(header_row.childNodes):
    if not getattr(cell, "qname", None) or cell.qname[1] not in ("table-cell", "covered-table-cell"):
        continue
    text = extractText(cell).strip().lower()
    if text in ("id", "ido", "sku"):
        col_indices[text] = col_index
    repeat = int(cell.getAttribute("numbercolumnsrepeated") or 1)
    col_index += repeat

id_col = col_indices.get("id")
ido_col = col_indices.get("ido")
sku_col = col_indices.get("sku")

found = False
for row in rows[1:]:  # skip header
    sku_cell = get_cell_at(row, sku_col)
    sku_text = extractText(sku_cell).strip()
    if sku_text == "577061":
        id_cell = get_cell_at(row, id_col)
        ido_cell = get_cell_at(row, ido_col)
        id_text = extractText(id_cell).strip()
        ido_text = extractText(ido_cell).strip()
        print("Before: id=%r ido=%r sku=%r" % (id_text, ido_text, sku_text))
        set_cell_text(id_cell, "n")
        set_cell_text(ido_cell, "")  # clear ido since validation failed
        document.save(str(ods_path))
        print("After: id=%r ido=%r sku=%r" % (extractText(id_cell).strip(), extractText(ido_cell).strip(), sku_text))
        found = True
        break

if not found:
    print("SKU 577061 not found in ODS")
else:
    print("ODS reverted: SKU 577061 id marker back to 'n'")