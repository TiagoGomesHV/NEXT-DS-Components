# AI Chat guide (v1)

Source of truth: `AI_Chat_Component_Prototype.html` with `fonts/` (in this folder). It is the iQ Studio AI Chat 1.2 component shown inside a simulated VSP 360 page, with a Controls panel to switch features and force example replies. This guide says what it holds; the code decides how it looks and behaves.

Opens from disk with no internet: fonts are local, there are no libraries.

## What the page shows
| Area | Holds |
|---|---|
| Top bar | "AI Chat Component Design Deliverable. Dec 24, 2026", the Layout widths (1440+, 1024, 810) and Hide/Show Component Controls |
| Product frame | VSP 360 header and navigation; the page itself is grey placeholders |
| Chat | Side panel by default; also full page, floating window and phone, from the chat header |
| Controls, Component tab | Checkboxes for what changes from one chat to another (below) |
| Controls, Examples tab | 33 replies a user gets by typing, and error states; each starts in a fresh chat |

## Component checkboxes (default)
| Group | Checkbox | Default |
|---|---|---|
| Agent and model | Agent switch, Model selector | Off |
| Welcome screen | AI capabilities | Off |
| Welcome screen | Suggested prompts | On |
| Prompt box | Data sources, Context bar | Off |
| Prompt box | Disclaimer | On (off shows: "This disclaimer can be added in the user preferences panel as a generic disclaimer.") |
| Transparency | Trace panel | Off |

Always on, no checkbox: history, conversation menu, files and links, @ mentions and / commands, every kind of answer (charts, code, files, reasoning, steps, approvals, handoff, suggestions), cited sources, feedback, expand.

## Layout widths
| Width | Frame | Navigation | Chat |
|---|---|---|---|
| 1440+ | Fills the space | Open with labels | As chosen |
| 1024 | 1024 px | Icons | Side panel |
| 810 | 810 px | Icons | Full page only |

## Using it in a prototype
Copy the html and `fonts/` to `prototypes/`. Change features from the Controls panel, not the code. To embed only the chat elsewhere, use the AI chat kit (separate artifact), not this page.
