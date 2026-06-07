from pathlib import Path
path = Path('apps/seller-portal/src/pages/AddProduct.tsx')
text = path.read_text(encoding='utf-8')
for i, line in enumerate(text.splitlines(), 1):
    if 'TextField' in line or 'SelectBox' in line or 'Checkbox' in line or 'RadioButton' in line:
        print(f'{i}: {line.strip()}')
