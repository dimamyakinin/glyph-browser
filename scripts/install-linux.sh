#!/usr/bin/env bash
set -euo pipefail
project_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
export GLYPH_PROJECT_DIR="$project_dir"
python3 - <<'PYINSTALL'
import os, shutil, shlex
from pathlib import Path
from datetime import datetime
source=Path(os.environ['GLYPH_PROJECT_DIR'])
home=Path.home()
data=Path(os.environ.get('XDG_DATA_HOME', str(home/'.local/share')))
if not data.is_absolute():
    raise SystemExit('XDG_DATA_HOME должен быть абсолютным путём')
target=data/'glyph-browser'
# Chromium separates extension paths with commas; reject ambiguous destinations.
if ',' in str(target) or '\n' in str(target):
    raise SystemExit('Путь установки не должен содержать запятую или перевод строки')
if source.resolve() == target.resolve():
    raise SystemExit('Запустите установщик из распакованного репозитория, вне каталога установки')
for component in ('theme','new-tab','sites'):
    if not (source/component/'manifest.json').is_file():
        raise SystemExit('Не найден компонент: '+component)
if target.exists():
    backup=target.with_name('glyph-browser.backup-'+datetime.now().strftime('%Y%m%d-%H%M%S-%f'))
    shutil.copytree(target, backup)
    print('Резервная копия:', backup)
target.mkdir(parents=True, exist_ok=True)
for component in ('theme','new-tab','sites'):
    destination=target/component
    if destination.exists():
        shutil.rmtree(destination)
    shutil.copytree(source/component,destination,ignore=shutil.ignore_patterns('Cached Theme.pak'))
launcher=home/'.local/bin/glyph-browser'
launcher.parent.mkdir(parents=True,exist_ok=True)
launcher.write_text('#!/usr/bin/env bash\nset -euo pipefail\n'
    +'glyph_dir='+shlex.quote(str(target))+'\n'
    +'exec "${GLYPH_CHROMIUM_BIN:-chromium}" "--load-extension=$glyph_dir/theme,$glyph_dir/new-tab,$glyph_dir/sites" "$@"\n')
launcher.chmod(0o755)
applications=data/'applications'
applications.mkdir(parents=True,exist_ok=True)
# Desktop Entry quoted arguments escape reserved characters independently of shell quoting.
quoted=str(launcher).replace('\\','\\\\').replace('"','\\"').replace('`','\\`').replace('$','\\$').replace('%','%%')
(applications/'glyph-browser.desktop').write_text(
    '[Desktop Entry]\nType=Application\nName=Glyph Browser\n'
    'Comment=Chromium with Glyph theme and new tab\n'
    f'Exec="{quoted}" %U\nIcon=chromium\nTerminal=false\nCategories=Network;WebBrowser;\n')
print('Установлено:',target)
print('Полностью закройте Chromium, затем запустите Glyph Browser из меню.')
print('Если тема не применилась, загрузите папку theme вручную на chrome://extensions.')
PYINSTALL
