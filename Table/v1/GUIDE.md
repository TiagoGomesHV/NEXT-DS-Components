# Table guide

Source of truth: `Volumes_Table_Prototype.html` (in this folder). This guide says where things are; the code decides how they look and behave.

## Layout of the file
| Block | Holds | Edit for a new table? |
|---|---|---|
| `<style>` at the top | Demo page and side panel styles | No |
| `<script>` "NEXT core" | Tokens, fonts, icons, shared components (`MenuButton`, `QuickFilter`, `Checkbox`, `TipBubble`, `TagView`), datasets | No |
| `<script>` "NEXT table module" | `DataTable`: filters, columns, edit, bulk actions, pagination | No |
| Last `<script>` | Which data the table shows, its options, the demo panel | **Yes** |

React 18.3.1 loads from cdnjs, so the page needs internet access to open.

## Making a new table
In the last `<script>`, `const VDS = dsById("vsp-volumes")` picks the data. Replace it with your own object of the same shape:

```js
const VDS = {
  title: "Hosts",                 // the search box reads "Search hosts"
  addLabel: "Add Host",
  sort: { key: "name", dir: "asc" },
  columns: [
    { key: "status", title: "Status", type: "singleSelect", options: ["Normal", "Warning"],
      status: { Normal: "positive", Warning: "warning" }, editable: false, sortable: true },
    { key: "name", title: "Name", type: "string", sortable: true },
    { key: "volumes", title: "Volumes", type: "number", align: "right" }
  ],
  make: (i) => ({ id: `host-${i}`, status: i % 7 ? "Normal" : "Warning", name: `host-${i}`, volumes: i % 40 }),
  bulk: [{ value: "attach", label: "Attach Volumes" }],
  more: [{ value: "delete", label: "Delete Hosts", danger: true, noun: "hosts" }]
};
```

Column settings in use: `key`, `title`, `type` (`string`, `number`, `singleSelect`), `options`, `status`, `align`, `sortable`, `editable`, `render`.

## Also in the last script, tied to Volumes
Adjust or remove these for another subject:
- `ROWS` (5,000 generated rows) and the count scenarios `SCN` (exact, estimated, unknown) with their notes
- `loadSystems` and `OPT_MODES`: the pretend server behind the Storage System filter (column key `system`)
- `VolSub` and `subRows`: the expanded row (server connections)
- `loadingLabel`, `emptyState`, the page `<title>`

## Behaviour that must stay
- Dropdowns and menus come from `MenuButton`. Do not write a new one. Keys: arrows, Home, End, Escape, Tab; an outside click closes.
- A menu inside table rows floats above the table and opens upward when there is no room below.
- Hover, open and focus styles come from the shared CSS. Add no hover rules of your own.
- Both themes, Dawn and Wicked, must work.
