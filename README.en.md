# Roblox Avatar Page Optimizer

[简体中文](README.md) | English

A browser extension for the Roblox avatar page that replaces the native avatar page with a smoother local editing interface, supporting clothing and accessory stacking, a local 3D preview, and inventory/catalog search.

> Unofficial project. Use at your own risk.

## Previews

![Preview 1](screenshots/1.png)

![Preview 2](screenshots/2.png)

![Preview 3](screenshots/3.png)

![Preview 4](screenshots/4.png)

## Features

- Full-screen custom avatar editor with automatic Chinese / English UI.
- Local 3D / 2D preview with drag rotation, zoom, and real-time outfit updates.
- Inventory and catalog sources; search works by item name only. Use "Batch IDs" for multiple IDs.
- Categories for body, body scale, skin tone, clothing, classic clothing, accessories, makeup, heads, emotes, animation packs, and backgrounds.
- Bundle item lists, emote slots, animation pack replacement, and R6 / R15 switch reminder.
- Makeup does not count toward the accessory pool: max 1 eyebrow, 1 eyelash, and 6 other makeup items.
- Undo, redo, reset, save, worn-item groups, accessory adjustment, and "My Avatars" management.

## Install

1. Open `edge://extensions` or `chrome://extensions`.
2. Enable Developer mode.
3. Click "Load unpacked" and select the `Roblox Avatar Page Optimizer` folder.
4. Open or refresh `https://www.roblox.com/my/avatar`.

## Userscript Installation

1. Install Tampermonkey in your browser first, enable Developer mode, and allow user scripts.
2. Open `userscript/Roblox Avatar Page Optimizer.user.js` in this directory.
3. Click Raw to import it, or import it manually.
4. If Tampermonkey asks for cross-origin request permission, allow it; the same editor UI as the extension will appear after the page loads.

> Install either the extension or the userscript; the extension version is recommended.

## Notes

- Uses only the existing Roblox browser session. No passwords are read and no login tokens are sent to external servers.