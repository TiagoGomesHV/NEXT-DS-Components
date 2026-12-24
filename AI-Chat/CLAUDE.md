# AI Chat: working on the component

Iterate in `src/`, never in a `v<N>/` folder. `src/` builds to `dist/index.html`, which is what gets published.

## Commands
- Build: `python3 build.py` (`--check` says if the result still equals the latest version folder)
- Test: `node tests/run.js` (every checkbox, breakpoint and example; must end with 0 errors)
- Release an approved change: copy `dist/index.html` to `v<N+1>/AI_Chat_Component_Prototype.html` with `fonts/`, add a `GUIDE.md`, update `README.md` here and the root `README.md`.

## Keep token use low
- Never open `dist/index.html`, a `v<N>/` html or `src/js/10-icons.js`: they are large. Grep them if needed.
- Find the right file with the map below, then `grep -n` for the name, and read only those lines.
- Make small edits with Edit; don't rewrite whole files.
- Check a change with one Playwright screenshot of the area, not the whole page.

## File map (`src/`, joined in name order)
| File | Holds |
|---|---|
| `page.html` | Head, top bar, Controls panel shell, VSP 360 header and nav, chat markup |
| `css/01-base.css` | Tokens (Dawn, Wicked), base, chat, messages, composer |
| `css/02-usecase-panels.css` | Controls list, detail panel |
| `css/03-vsp-shell.css` | VSP 360 frame, header, nav, chat polish, composer chips |
| `css/04-controls.css` | Top bar, Controls tabs, entry point, placeholders |
| `css/05-kit.css` | Hides parts of features that are off (`body.no-<id>`) |
| `css/06-component.css` | Component checkboxes, welcome and disclaimer toggles, 32 px chat sides, Breakpoints (follow the frame width), nav open/collapsed, darker workspace when Controls are hidden |
| `js/10-icons.js` | `IC` icon paths (Phosphor Light). Don't read; grep a name |
| `js/11-setup.js` | `S` state, `AGENTS`, `MODELS`, `F()` features, helpers (`esc`, `ic`, `toast`, `lsGet`, `lsSet`) |
| `js/12-content.js` | `C` answer library, `A()` and `U()` message factories, `REASON` |
| `js/13-stream.js` | Streaming, `stopRun`, `ghostFrom` (suggested reply) |
| `js/14-render.js` | `renderAll`, `renderHeader`, `renderThread`, `partHTML`, `welcomeHTML`, `renderComposer`, `renderHist`, `renderTrace` |
| `js/15-actions.js` | `ACT` actions, `route` (typed prompts), `send`, popovers, @ and / lists |
| `js/16-states.js` | `SC` forced states, `DESC` descriptions, `PARTS`, `setPart` |
| `js/20-overrides.js` | Model chip, context bar, welcome and part-type overrides |
| `js/21-usecase-flow.js` | Dormant use-case flow (not shown in the page) |
| `js/22-window-tooltip-entry.js` | Floating window drag and resize, side panel width, history dock, tooltips, entry point (header or floating button) |
| `js/23-init.js` | Start-up |
| `js/30-kit.js` | `iqKit`: feature list, prompt routing per feature |
| `js/31-component.js` | Component checkboxes (`GROUPS`), Examples list (`EX`), reasoning on or off |
| `js/32-breakpoints.js` | Breakpoints 1440+, 1024, 810; size follows the real frame width (wide, mid, narrow); narrow history over the chat |

Later files override earlier ones by reassigning functions (`const _x=fn; fn=function(){...}`), so the last definition of a function wins: grep all files for its name before changing it.

## Rules
- Ask Tiago before building anything new.
- Only button labels use Title Case. Titles and headings use sentence case.
- Hitachi NEXT DS tokens (Dawn and Wicked) and Hitachi Sans only. Non-DS colours: the HMAX prompt gradient stops and `--proto-bg` (Dawn #F8F8F8, Wicked #242424).
- Top bar, in informative blue: "AI Chat Component Design Deliverable. Dec 24, 2026", with Hide/Show Component Controls on the right.
- Both themes must work. Run the tests after every change.
- Published page (private artifact): https://claude.ai/artifact/4sfULdGbonxGxS9LMU7ifu
