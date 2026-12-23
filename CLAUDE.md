# NEXT DS components

One folder per component, one subfolder per version: `<Component>/v<N>/`. `README.md` lists the components; each component's `README.md` lists its versions.

## Building from a component
1. Use the latest version listed in the component's `README.md`, unless the request names another.
2. Read that version's `GUIDE.md` first.
3. Copy its prototype to `prototypes/<name>.html`. Never edit a file inside a version folder.
4. Change only what the guide says may change.
5. Do not rebuild, restyle or rewrite any component, hover, dropdown or menu.
6. If a request needs a change to the shared components, say so and ask before doing it.
7. Open the result in a browser, compare hovers and dropdowns with the original, and list what changed.

## Adding a component or a version
- New component: `<Component>/v1/` with its files and a `GUIDE.md`, a `<Component>/README.md`, and a row in the root `README.md`.
- New version: the next `v<N>/` folder, then update both READMEs. Keep earlier versions as they are.
