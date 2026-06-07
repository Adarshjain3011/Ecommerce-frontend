import re
from pathlib import Path
path = Path('apps/seller-portal/src/pages/AddProduct.tsx')
text = path.read_text(encoding='utf-8')
lines = text.splitlines()
for i, line in enumerate(lines, 1):
    if 'name="' in line or "name='" in line:
        m = re.search(r'name=["\']([^"\']+)["\']', line)
        if m:
            name = m.group(1)
            snippet = line
            if '>' not in line:
                j = i
                while j < len(lines) and '>' not in lines[j]:
                    snippet += ' ' + lines[j].strip()
                    j += 1
                if j < len(lines):
                    snippet += ' ' + lines[j].strip()
            has_value = 'value=' in snippet
            has_checked = 'checked=' in snippet
            has_onchange = 'onChange=' in snippet or 'onchange=' in snippet
            print(f'{i}: {name} | value={has_value} checked={has_checked} onChange={has_onchange} | {snippet.strip()}')
