from pathlib import Path
import re
text = Path('apps/seller-portal/src/pages/AddProduct.tsx').read_text(encoding='utf-8')
lines = text.splitlines()
for i,line in enumerate(lines,1):
    if 'onChange={handleChange}' in line:
        start=max(0,i-5)
        block = '\n'.join(lines[start:i+1])
        name = None
        for j in range(start,i+1):
            if 'name=' in lines[j]:
                m = re.search(r'name=["\']([^"\']+)["\']', lines[j])
                if m: name=m.group(1)
        print(f'{i}: name={name}\n{block}\n---')
