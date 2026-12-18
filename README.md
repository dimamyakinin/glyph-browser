# Glyph Browser

> [!WARNING]
> **RU:** Этот репозиторий собран с помощью нейросети (OpenAI Codex). Код, скрипты и документация могут содержать ошибки; перед использованием просмотрите их и сохраните резервную копию настроек.
>
> **EN:** This repository was assembled with AI assistance (OpenAI Codex). Code, scripts, and documentation may contain errors; review them and back up your settings before use.

**[Русский](#russian) · [English](#english)**

<a id="russian"></a>

## Русский

**Моя настройка Chromium в стиле Glyph — для установки у себя и переноса на другой компьютер.**

Чёрный интерфейс, редкая точечная сетка, часы Doto, поиск и закреплённые сайты с монохромными точечными иконками. Дополнительное расширение оформляет Google и YouTube.

![Новая вкладка Glyph](preview.png)

Это комплект темы и расширений для обычного Chromium, а не отдельная сборка движка. Сам браузер устанавливается и обновляется отдельно. Профили, пароли, история и личные сайты автора в комплект не входят.

## Скачать

- [Готовый выпуск и ZIP для установки](https://github.com/dimamyakinin/glyph-browser/releases/latest)
- [Исходники ZIP](https://github.com/dimamyakinin/glyph-browser/archive/refs/heads/main.zip)
- Через Git: `git clone https://github.com/dimamyakinin/glyph-browser.git`

Сборка не требуется: расширения написаны на JavaScript и CSS, шрифты новой вкладки уже вложены.

## Установить за несколько минут

1. Установите Chromium. Распакуйте скачанный ZIP в постоянную папку: браузеру нужны эти файлы и после установки.
2. Откройте `chrome://extensions`, включите **Режим разработчика**.
3. Через **Загрузить распакованное расширение** по очереди выберите `theme`, `new-tab`, `sites`.
4. Если появится подтверждение замены новой вкладки, сохраните изменение. Откройте новую вкладку через `Ctrl+T`.
5. В `chrome://settings/onStartup` выберите **Открывать новую вкладку**, если хотите видеть Glyph при каждом обычном запуске. Для восстановления сеанса выберите **Ранее открытые вкладки**.

Нужен только стартовый экран? Достаточно `new-tab`. Все три части можно включать и отключать отдельно.

На Linux можно выполнить `bash scripts/install-linux.sh`: он скопирует файлы в постоянное место и создаст отдельный ярлык **Glyph Browser**. Затем загрузите тему вручную, если Chromium не применил её через параметры запуска. Подробности и удаление — в [инструкции установки](docs/INSTALL.md).

## Что внутри

| Папка | Назначение |
| --- | --- |
| `theme/` | Цвета панели, вкладок, адресной строки и фон штатной новой вкладки |
| `new-tab/` | Часы, дата, поиск выбранным поисковиком, закрепления, исправление стартовой вкладки |
| `sites/` | Оформление результатов Google и страниц YouTube, включая Music и Studio |
| `scripts/` | Установка на Linux, перенос закреплений и упаковка выпуска |
| `tests/` | Проверки поведения стартовой вкладки и распознавания адресов |

## Открытие вкладок и перенос

- [Все сценарии открытия и проверки](docs/TABS.md): запуск, `Ctrl+T`, новое окно, ссылки извне, закреплённые вкладки, восстановление сеанса, инкогнито.
- [Перенос на другой компьютер](docs/MIGRATION.md): закреплённые сайты, настройки, обновление и возврат назад.
- [Установка и устранение проблем](docs/INSTALL.md): Linux, другие платформы, шрифты и конфликты расширений.
- [Устройство проекта и разрешения](docs/DEVELOPMENT.md).

## Совместимость

Исходный установленный комплект сверен с Chromium **158.0.8127.36 на Arch Linux**. Автоматические проверки проверяют логику JavaScript; ручная проверка каждого браузера и каждой платформы перед выпуском не проводилась. В Chrome, Edge и Brave возможности загрузки распакованных расширений и тем могут отличаться. Firefox не поддерживается этим комплектом.

Новая вкладка работает без сети. Ссылки и поиск требуют подключения. Расширение сайтов зависит от разметки Google/YouTube и может требовать обновлений. Его шрифты Space Grotesk и Space Mono нужно установить в систему отдельно; они лежат в `new-tab/fonts/`.

## Разработка и лицензии

[История изменений](CHANGELOG.md).

Проверки: `node --test tests/*.test.cjs`. Упаковка: `bash scripts/package.sh`.

Код проекта — [MIT](LICENSE), шрифты — [SIL OFL 1.1](new-tab/fonts/OFL.txt). Chromium и сторонние сайты имеют собственные лицензии и не включены в этот репозиторий. Проект не связан с Google.

---

<a id="english"></a>

## English

**My Glyph-style Chromium setup, ready to install and move to another computer.**

A black interface, subtle dot grid, Doto clock, search, and pinned sites with monochrome dotted icons. An optional extension also styles Google and YouTube.

![Glyph new tab preview](preview.png)

This is a theme and extension bundle for standard Chromium, not a separate browser engine build. Install and update Chromium separately. The author's browser profile, passwords, history, and personal pinned sites are not included.

### Download

- [Latest release and installation ZIP](https://github.com/dimamyakinin/glyph-browser/releases/latest)
- [Source code ZIP](https://github.com/dimamyakinin/glyph-browser/archive/refs/heads/main.zip)
- Using Git: `git clone https://github.com/dimamyakinin/glyph-browser.git`

No build step is required. The extensions use JavaScript and CSS, and the new tab fonts are bundled.

### Quick installation

1. Install Chromium. Extract the ZIP to a permanent folder: the browser needs these files after installation too.
2. Open `chrome://extensions` and enable **Developer mode**.
3. Click **Load unpacked** and load `theme`, `new-tab`, and `sites` separately.
4. If Chromium asks you to confirm the new tab replacement, keep the change. Press `Ctrl+T` to open a new tab.
5. In `chrome://settings/onStartup`, choose **Open the New Tab page** to show Glyph on normal startup, or **Continue where you left off** to restore your session.

For just the start page, load only `new-tab`. Each component can be enabled or disabled independently.

On Linux, run `bash scripts/install-linux.sh` from the extracted project. It copies the extensions to `${XDG_DATA_HOME:-~/.local/share}/glyph-browser`, backs up an existing installation, and creates a **Glyph Browser** launcher. It leaves your default browser and existing Chromium flags unchanged. Fully close Chromium before using the launcher. If the theme does not load through launch flags, load its folder manually in `chrome://extensions`.

The launcher uses your regular Chromium profile. For an isolated trial, run:

```bash
~/.local/bin/glyph-browser --user-data-dir="$HOME/.local/share/glyph-browser-test-profile"
```

On Windows and macOS, use manual installation in a Chromium-based browser that permits unpacked themes and extensions. The installer is Linux-only.

### Included components

| Folder | Purpose |
| --- | --- |
| `theme/` | Tab strip, toolbar, address bar colors, and stock new tab background |
| `new-tab/` | Clock, date, default-engine search, pinned sites, and startup tab repair |
| `sites/` | Google search and YouTube styling, including Music and Studio |
| `scripts/` | Linux installation, pinned site transfer, and release packaging |
| `tests/` | Startup behavior and web address recognition checks |

### Tab behavior

| Action | Expected behavior |
| --- | --- |
| `Ctrl+T` or the “+” button | Opens the Glyph new tab |
| New normal window (`Ctrl+N`) | Shows Glyph when Chromium creates a standard new tab |
| Cold start with “Open the New Tab page” | Shows Glyph; the worker repairs a late extension registration |
| Restored pinned tabs plus one normal new tab | Keeps pinned tabs and replaces the normal new tab with Glyph |
| Restored session or configured startup websites | Keeps the websites; open Glyph with `Ctrl+T` |
| External link or an explicit URL argument | Opens the requested website without interception by Glyph |
| URL entered on Glyph / click on a pinned site | Opens the website in the current tab |
| Search text entered on Glyph | Searches with Chromium's selected search engine in the current tab |
| Multiple normal tabs or a single inactive tab at startup | Startup repair leaves them unchanged |
| Incognito | The repair skips incognito tabs; the stock incognito page is not replaced |
| App / PWA windows | Excluded from the startup repair query |

The repair checks normal, unpinned tabs across all normal windows. It only redirects a single active stock new tab, never an existing website or a pending navigation to one. If its URL is not ready, the worker retries up to 20 times at 100 ms intervals. Startup and installation events share the same task during a worker lifetime.

### Move to another computer

1. On the old computer, open a Glyph new tab and its DevTools console (`Ctrl+Shift+J`). Review and run the contents of `scripts/export-pins.js`. It downloads `glyph-pins.json`.
2. Install the bundle on the new computer.
3. Open a Glyph new tab and run the contents of `scripts/import-pins.js` in its DevTools console. Choose your exported JSON file and confirm replacement of the current list. Export any existing pins first.
4. Set your preferred search engine and startup behavior in Chromium. Transfer bookmarks using the browser's own export/import or sync features.
5. Check a cold start, `Ctrl+T`, `Ctrl+N`, session restore, an external link, and incognito.

Run these scripts only in the Glyph extension page's console. Pinned sites are stored in the extension's local storage and are not automatically synced. The export can contain private URLs, so keep it private. The import validates the file, accepts HTTP/HTTPS sites, removes duplicate URLs, and replaces the current list.

Passwords, cookies, logins, history, open sessions, and PWAs are not transferred by these scripts. Use your browser's tools for them. Moving an unpacked extension to a different folder may change its ID and storage; export your pins before moving or reinstalling it.

### Update, troubleshoot, or remove

Export your pins before updating. For a Git checkout, use `git pull --ff-only`. For a ZIP installation, replace files at the same permanent path. For a Linux launcher installation, rerun `bash scripts/install-linux.sh`. Reload the extensions in `chrome://extensions` and refresh website tabs.

- **Stock new tab still appears:** check that `new-tab` is enabled, accept Chromium's replacement prompt, and disable conflicting new tab extensions.
- **Glyph does not appear at startup:** check your startup settings; configured websites and restored sessions keep their own behavior.
- **A pinned icon is missing:** visit that site first, then open a fresh new tab. Icons come from Chromium's local favicon cache; a globe is shown when unavailable.
- **Website styling is broken:** reload the page after updating `sites`. Google or YouTube markup changes may require CSS updates.

To remove the bundle, disable or remove `new-tab` and `sites` in `chrome://extensions`, then reset the theme in `chrome://settings/appearance`. For the Linux installation, also remove `~/.local/bin/glyph-browser` and `glyph-browser.desktop` from your XDG applications directory. Once extensions are removed, their installation folder can be deleted. Your Chromium profile remains in place. The installer keeps previous file copies in adjacent `glyph-browser.backup-*` directories.

### Compatibility and permissions

The source bundle was compared with the installed setup on **Chromium 158.0.8127.36, Arch Linux**. Automated checks cover JavaScript logic; every browser and platform has not been manually tested. Chrome, Edge, and Brave may handle unpacked themes and extensions differently. Firefox is not supported by this bundle.

The new tab works offline; browsing and search need a connection. Website styling depends on Google/YouTube markup. To use Space Grotesk and Space Mono on those websites, install the font files from `new-tab/fonts/` in your operating system. New tab fonts are already bundled.

The new tab requests `search` for your selected search engine, `storage` for pinned sites, `favicon` for cached icons, and `tabs` for guarded startup repair. The website extension runs CSS and scripts on the Google/YouTube URLs listed in `sites/manifest.json`. The separate angelOS download integration from the original setup is not required and is not included.

### Documentation and development

[Changelog](CHANGELOG.en.md).

Detailed guides are available in both Russian and English. The links below open the English versions; each guide includes a language switch.

- [Installation and troubleshooting](docs/INSTALL.en.md)
- [Tab scenarios and manual checks](docs/TABS.en.md)
- [Migration and backups](docs/MIGRATION.en.md)
- [Architecture and permissions](docs/DEVELOPMENT.en.md)

Run tests with `node --test tests/*.test.cjs`. Package a release with `bash scripts/package.sh`. GitHub Actions also checks JavaScript syntax and packaging. Automated checks do not replace manual browser testing.

### License

Project code is licensed under [MIT](LICENSE); bundled fonts use [SIL OFL 1.1](new-tab/fonts/OFL.txt). Chromium and third-party websites have their own licenses and are not included. This project is not affiliated with Google.

[Back to language selection](#glyph-browser)
