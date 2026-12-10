# Avatar Stack Helper

[简体中文](README.md) | English

A browser extension for the Roblox avatar page that lets you stack clothing and accessories beyond the default limits.

> This is not an official Roblox project. You are responsible for any risks related to your account, avatar, or third-party extensions.

## Features

- Automatically shows the "Stack Helper" panel on `https://www.roblox.com/my/avatar`.
- Click an item card to wear it; click the same card again to remove it without replacing other worn items.
- Paste item IDs separated by semicolons to wear multiple missing items at once.
- The panel is draggable and supports a "简中 | EN" language switch.
- Worn items show a green `✓`; clicking a worn item removes it.
- Only takes over clothing (excluding classic clothing), accessories, and hair. Other item types are left alone.
- Shows clear messages for unowned items and full pools.

## Two Capacity Pools

The extension uses two separate pools instead of one combined total:

| Item type | Accessory pool | Clothing pool |
| --- | --- | --- |
| Hair | +1 | +1 |
| Accessories | +1 | 0 |
| Layered clothing | 0 | +1 |

- Accessory pool limit: 10.
- Clothing pool limit: 10.
- Hair occupies one slot in each pool, so 10 hair items fill both pools.
- Classic clothing (classic T-shirts, shirts, and pants) is not handled by this extension and keeps Roblox's original behavior.

> The 10 / 10 limits are the extension's web-side targets. Roblox's server check is still authoritative. If the server rejects a request, the extension reports which pool is full.

## Installation

The repository root is the extension directory.

1. Download or clone this repository.
2. Open the extensions page:
   - Edge: `edge://extensions`
   - Chrome: `chrome://extensions`
3. Enable Developer mode.
4. Click "Load unpacked" and select the repository root.
5. Open or refresh `https://www.roblox.com/my/avatar`.

There is no build step.

## Tampermonkey Version

If you prefer not to install the extension, use the Tampermonkey script:

1. Turn on Tampermonkey's "Allow user scripts" setting.
2. Open `userscript/Avatar-Stack-Helper.user.js` in the repository and click **Raw**.
3. Tampermonkey opens its install page. Click "Install".
4. Open or refresh `https://www.roblox.com/my/avatar`; the same "Stack Helper" panel appears on the right.

Do not enable the extension and the userscript at the same time. Otherwise both may take over the page and show duplicate panels.

## Usage

1. Open the Roblox avatar page. The "Stack Helper" panel appears on the right.
2. Click an item card to wear it. Click the same card again to remove it.
3. If the item is not shown on the page, paste its ID into the input box, separated by semicolons:

   ```text
   123456;234567;345678
   ```

4. Click "穿上这些饰品" (Wear these items) to apply.
5. Click "简中 | EN" in the panel header to switch languages.
6. Drag the panel by its header to move it.

## How It Works

- `page.js` runs in the page's main world and reads the React item data used by the Roblox avatar page. This lets the extension recognize full shoe bundles that do not expose a regular catalog link, and writes the needed data onto the item cards.
- `content.js` runs in the isolated world, handles clicks on supported cards, and maintains the panel, green checks, and localized messages.
- `background.js` uses the existing Roblox browser session to call avatar endpoints. It resolves items, counts the two pools, wears/removes items, and maps server errors to messages.
- `userscript/Avatar-Stack-Helper.user.js` is the Tampermonkey version with the same logic and its own request wrapper.
- No account password or login token is sent to an external server. The extension only uses the existing Roblox session in your browser.

## Project Layout

```text
manifest.json   Manifest V3 extension manifest
background.js   Background logic, API requests, pool counting
content.js      Panel, card clicks, green checks, localization
content.css     Panel and card marker styles
page.js         Main-world React item reader
_locales/        Chinese and English extension name/description
userscript/     Tampermonkey script (Avatar-Stack-Helper.user.js)
icons/          Extension icons
README.md       Chinese README
README.en.md    English README
```

## Security

- The extension does not collect passwords, read chat messages, or upload local files.
- `host_permissions` are limited to Roblox avatar, catalog, economy, and user-related domains.
- All requests use the existing Roblox session in your browser. Do not give this extension to anyone you do not trust.
