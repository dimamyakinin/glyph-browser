# Installation

[Русский](INSTALL.md) · **English** · [README](../README.md#english)

## Manual installation: recommended

Extract the release into a permanent folder. In Chromium, open `chrome://extensions`, enable **Developer mode**, and load these three folders separately using **Load unpacked**: `theme`, `new-tab`, and `sites`. The repository root is not an extension. If prompted, confirm that you want to keep the new tab replacement.

Do not delete or move the folders after loading them without reinstalling. Before updating, export your pinned sites using the [migration guide](MIGRATION.en.md).

On Windows and macOS, use the same manual procedure if your Chromium-based browser permits local themes and extensions. The automatic installer supports Linux only.

## Linux: a separate launcher

Requires Bash, Python 3, and Chromium in PATH. Run this from the extracted project:

```bash
bash scripts/install-linux.sh
```

The installer copies only `theme`, `new-tab`, and `sites` into `~/.local/share/glyph-browser`, saves a previous installation alongside it, and creates `~/.local/bin/glyph-browser` plus a `glyph-browser.desktop` launcher. It respects `XDG_DATA_HOME`. It does not change your default browser or existing `chromium-flags.conf`.

Fully close Chromium, then launch **Glyph Browser** from your application menu. The launcher uses your regular Chromium profile. An already running browser process may ignore extension loading flags. If the theme does not apply, load it manually in `chrome://extensions` from `~/.local/share/glyph-browser/theme` (or the corresponding path under your custom `XDG_DATA_HOME`).

To try it in a separate profile:

```bash
glyph-browser --user-data-dir="$HOME/.local/share/glyph-browser-test-profile"
```

If the command is not found, use `~/.local/bin/glyph-browser`. The installer does not add its directory to PATH. Set `GLYPH_CHROMIUM_BIN` to select a different Chromium executable. Google Chrome may not support `--load-extension`; use manual installation in a supported browser.

If migrating an older configuration that already sets `--load-extension`, back it up first. Manually remove only the old `glyph/browser/theme`, `glyph/browser/new-tab`, and `glyph/browser/sites` paths. Keep unrelated extensions, such as the angelOS download integration. Avoid loading two copies of the new tab extension at once.

## Website fonts

The new tab fonts are bundled. To use the same typography on Google and YouTube, install Space Grotesk and Space Mono from `new-tab/fonts/` using your operating system's font tools. On Linux, you can copy them to `~/.local/share/fonts/` and run `fc-cache -f`.

## Troubleshooting

- **The stock new tab appears:** check that `new-tab` is enabled, that you accepted the browser's confirmation, and that no other extension controls the new tab page.
- **Glyph does not appear on startup:** check `chrome://settings/onStartup`. Specific startup pages and restored sessions keep their configured behavior.
- **A pinned site's icon is missing:** visit that site, then open a fresh new tab. Icons come from Chromium's local favicon cache; a globe appears if none is available.
- **Website styling disappeared:** reload the page after updating `sites`. Changes to a website's markup may require CSS updates.
- **An update still shows the old appearance:** reload the extension in `chrome://extensions` and refresh the pages. If needed, use `chrome://restart` after saving your work.

## Removal and rollback

Disable or remove `new-tab` and `sites` in `chrome://extensions`. Reset the theme in `chrome://settings/appearance`. To remove the Linux launcher, delete `~/.local/bin/glyph-browser` and `glyph-browser.desktop` from your XDG applications directory (normally `~/.local/share/applications`). Once the extensions are removed, you can delete the `glyph-browser` installation directory from your data directory. Your personal Chromium profile is preserved.

The Linux installer saves previous files in adjacent `glyph-browser.backup-*` directories. To roll back, restore those files to the original installation path and reload the extensions. Changing the path of an unpacked extension may change its ID.
