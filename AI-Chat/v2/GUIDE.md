# AI Chat guide (v2)

Source of truth: `AI_Chat_Component_Prototype.html` with `fonts/` (in this folder). It is the iQ Studio AI Chat 1.2 component shown inside a simulated VSP 360 page, with a Controls panel to switch features and force example replies. This guide says what it holds; the code decides how it looks and behaves.

Opens from disk with no internet: fonts are local, there are no libraries.

## What the page shows
| Area | Holds |
|---|---|
| Top bar | "AI Chat Component Design Deliverable. Dec 24, 2026", the Breakpoints (1440+, 1024, 810) and Hide/Show Component Controls |
| Product frame | VSP 360 header and navigation; the page itself is grey placeholders. With Controls hidden, the workspace around it is darker so its edges show |
| Chat | Side panel by default; also full page, floating window and phone, from the chat header. The side panel resizes up to 40% of the content area (navigation not counted). Full page opens with history closed |
| Controls, Component tab | Checkboxes for what changes from one chat to another (below) |
| Controls, Examples tab | 33 replies a user gets by typing, and error states; each starts in a fresh chat |

## Component checkboxes (default)
| Group | Checkbox | Default |
|---|---|---|
| Agent and model | Agent switch, Model selector | Off |
| Welcome screen | AI capabilities | Off |
| Welcome screen | Suggested prompts | On |
| Prompt box | Data sources, Context bar | Off |
| Transparency | Trace panel | Off |

Always on, no checkbox: the disclaimer, history, conversation menu, files and links, @ mentions and / commands, every kind of answer (charts, code, files, reasoning, steps, approvals, handoff, suggestions), cited sources, feedback, expand.

## Breakpoints
The buttons set the frame width (1440+ fills the space, 1024 px, 810 px). What the page does follows the frame's real width, so resizing the window, or opening the Controls panel, gives the same result:

| Frame width | Navigation | Chat | History |
|---|---|---|---|
| 1400 px and up | Open with labels | As chosen | As chosen |
| 960 to 1399 px | Icons, can be expanded | As chosen | As chosen |
| Under 960 px | Icons, can't be expanded | Full page only | Fills the chat area, with a back button |

## Using it in a prototype
Copy the html and `fonts/` to `prototypes/`. Change features from the Controls panel, not the code. To embed only the chat elsewhere, use the AI chat kit (separate artifact), not this page.
