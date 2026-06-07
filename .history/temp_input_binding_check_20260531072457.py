import re
from pathlib import Path
path = Path('apps/seller-portal/src/pages/AddProduct.tsx')
text = path.read_text(encoding='utf-8')
patterns = [r'<input[^>]*>', r'<select[^>]*>', r'<textarea[^>]*>']
for pat in patterns:
    for m in re.finditer(pat, text):
        tag = m.group(0)
        if 'type="hidden"' in tag or "type='hidden'" in tag:
            continue
        name = re.search(r'name=[\"\']([^\"\']+)[\"\']', tag)
        name = name.group(1) if name else '<no-name>'
        has_onchange = 'onChange=' in tag or 'onchange=' in tag
        has_value = 'value=' in tag
        has_checked = 'checked=' in tag
        print(f'{tag[:120]}...\n  name={name} onchange={has_onchange} value={has_value} checked={has_checked}\n')
