#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.."
python3 - <<'PYPACK'
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
root=Path.cwd()
out=root/'dist/glyph-browser-v1.0.0.zip'
out.parent.mkdir(exist_ok=True)
allowed=('theme','new-tab','sites','docs','scripts','tests','README.md','LICENSE','CHANGELOG.md','CHANGELOG.en.md','preview.png')
with ZipFile(out,'w',ZIP_DEFLATED) as z:
    for name in allowed:
        item=root/name
        paths=sorted(item.rglob('*')) if item.is_dir() else [item]
        for path in paths:
            if path.is_file() and not path.is_symlink() and path.name != 'Cached Theme.pak':
                z.write(path, 'glyph-browser/'+path.relative_to(root).as_posix())
print(out)
PYPACK
