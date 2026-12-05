import pathlib, json, re

f = pathlib.Path('src/data/productCatalog/autoProducts.ts')
content = f.read_text(encoding='utf-8')

start = content.index('[', content.index('export const autoProducts'))
array_end = content.rfind('];')
auto_products = json.loads(content[start:array_end + 1])

# Remove SKU 577061 (created with empty category - invalid)
before = len(auto_products)
auto_products = [p for p in auto_products if p.get('sku') != '577061']
after = len(auto_products)
print('Removed %d product(s) with SKU 577061' % (before - after))

# Rebuild the file
serialized = json.dumps(auto_products, ensure_ascii=False, indent=2)

# Update header count
updated_count = re.sub(
    r"(?m)^// (.+ failist, )\d+ toodet$",
    lambda match: f"// {match.group(1)}{len(auto_products)} toodet",
    content,
    count=1,
)

updated_array_start = updated_count.index("[", updated_count.index("=", updated_count.index("export const autoProducts")))
updated_count[:updated_array_start] + serialized + updated_count[array_end + 1:]

f.write_text(updated_count[:updated_array_start] + serialized + updated_count[array_end + 1:], encoding='utf-8')
print('Catalog updated: %d auto products' % len(auto_products))