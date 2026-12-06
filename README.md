# dsh-conversation-float

Move the current conversation into a floating window inside DSH.

[English](README.md) · [简体中文](docs/README.zh.md) · [日本語](docs/README.ja.md) · [Deutsch](docs/README.de.md) · [Español](docs/README.es.md) · [Français](docs/README.fr.md) · [Português](docs/README.pt.md) · [Русский](docs/README.ru.md)

## Overview

The plugin moves the conversation itself into a floating window inside DSH instead of drawing a second copy, so typing, sending and switching views behave exactly as they do in the main column.

## Features

- **Floating window**: drag the title bar to move it, drag the bottom-right corner to resize, with a dedicated scrollbar. 450×720 by default, 320×240 minimum; a window that would leave the visible area is pulled back on screen.
- **Switching places**: hold the title bar for about 1.2 seconds to enter drop judging, then drag to the left, centre or right target. Left stows the conversation, centre closes the window and returns it, right docks it as a right-sidebar tab.
- **Left taskbar**: one row per open window. A click recalls the window; the row disappears when the window is closed.
- **Right dock**: the conversation docks into the right sidebar as a tab and is saved with that session's right-sidebar layout. When the right bar is collapsed, a recovery entry with the right-sidebar glyph appears in the left bar; clicking it switches back to the session and expands the right bar.
- **Multiple windows**: one window per session; clicking one raises it. A window for a session that is not current shows a read-only transcript; when raised, it offers "Switch to this conversation".
- **Hiding the interface**: while a window exists, the conversation-header button toggles "Hide DSH" / "Show DSH", hiding the DSH interface outside the floating window; Esc restores it. If the last window is stowed while the interface is hidden, the interface returns and both sidebars are collapsed.
- **Float grouping**: the four-pane grid button between minimise and close opens a cell picker with two layouts, two columns or four cells (top-left/right, bottom-left/right). Picking a cell snaps this float into it; as long as the float is not moved or resized it keeps the cell. Shared edges drag: the column divider, plus the row divider in the four-cell layout. Empty or partly held slots stay locked, and two floats in one column block that whole-column slot. Dragging the shared edge moves a preview line and applies the new pane sizes on release, so the conversation is not reflowed every frame; when the last grouped float leaves, the splits return to the centre so the next group starts aligned.
- **Sidebar menu**: the left bar offers "Stow the conversation here", the right bar "Move the conversation here"; the entry is hidden when the conversation is already there.
- **Interface languages**: Chinese, English, German, Spanish, French, Japanese, Portuguese, Russian.

## Usage

| Operation | How | Result |
| --- | --- | --- |
| Open the float | window icon in the conversation header | creates a window when none exists; recalls a stowed window; toggles interface hiding when the window is on screen |
| Move | drag the title bar | the window moves, always kept inside the visible area |
| Resize | drag the bottom-right corner | changes width and height |
| Group | the four-pane grid button in the title bar | opens the two/four-cell picker; hover opens, click pins |
| Shared edge | drag the line between occupied cells | one side shrinks, the neighbour grows |
| Stow | "—" in the title bar | hides the window; the left taskbar keeps its row |
| Close | "✕" in the title bar | closes the tab; the conversation returns to the main column |
| Switch places | hold the title bar for about 1.2 s, then drag to a target | left: stow; centre: return; right: dock |
| Restore interface | Esc | only while the interface is hidden |

## Installation

Requires DSH 0.2.2 or later and Node 18 or later.

The desktop and the command line `dsh web` use different profiles:

| Use | Install command |
| --- | --- |
| Desktop | `dsh plugin --profile desktop add dsh-conversation-float` |
| Command line `dsh web` | `dsh plugin --profile web add dsh-conversation-float` |

You can also install it directly from npm:

```bash
npm install dsh-conversation-float
```

After installing, make sure `dsh-conversation-float` is in the profile's `dsh.profile.bundles` (installing from the desktop plugin page does this automatically), then restart DSH.

## Implementation notes

- The move takes the ancestor column that carries the conversation, not the conversation node itself. Sharing one document and one React root keeps events and input connected.
- Moving detaches the Lexical editor behind the composer from the shell's `persistDraft`, which shows up as "typing works but sending does not". The plugin calls `setRootElement` again after each layout change and restores the draft writer only when the slot is empty.
- Updates are driven by the session list, a MutationObserver on the main area (200 ms throttle) and frame-by-frame conditional waits; there is no polling. The only fixed timer is the 1.2 s hold.
- Window rectangles live in memory only. A right-sidebar snapshot restored from localStorage that carries a tab from a previous run is cleared at startup.
- Diagnostics: `window.__dshSessionWindow.diag()`. Test entry points that move the conversation are exposed only with `?dshFloatDebug=1` in the URL.

## Compatibility

- DSH 0.2.2 or later, below 1.0; Node 18 or later.
- No configuration options.
- Relies on a few undocumented DSH internals; may need follow-up after a major DSH upgrade.

## License

MIT © gosutry
