## MFE Plugin Sample

This project demonstrates a simple micro-frontend plugin system using React, Vite, and a runtime-loaded plugin API.

## How the plugin system works

- The app boots in [src/main.tsx](src/main.tsx) and calls `pluginApi.loadUp()` before rendering the UI.
- The loader fetches [public/plugins/manifest.json](public/plugins/manifest.json), which lists available plugins.
- Each plugin entry points to a JS file in `public/plugins/`. The loader injects a `<script>` tag with the file and type.
- Every plugin is expected to attach itself to `window` using the name specified in the manifest (for example, `window.Pharmacy`).
- The plugin exposes a `register` function. During loading, the app calls `window[plugin.name].register(pluginApi)`.
- The plugin can register menus or slot renderers using the methods in [src/PluginApi.ts](src/PluginApi.ts).

## Plugin API surface

Plugins interact with a small API provided by the host app:

- `registerMenu({ id, label, route, component })` adds a navigation link and a routed component rendered by the app when the route matches.
- `registerSlot(slotName, render)` registers a React component into a named slot.
- `navigate(path)` updates the browser URL via `history.pushState`.

Menus are read and rendered in [src/App.tsx](src/App.tsx) via `pluginApi.getMenus()`.

## Creating a new plugin

1. Create a plugin file in `public/plugins/`, for example `public/plugins/labs-plugin.js`.
2. Export a `register` function that receives the API instance and registers your contributions.
3. Assign the exported register function to a global on `window` that matches the manifest `name`.
4. Add a new entry to [public/plugins/manifest.json](public/plugins/manifest.json).

Example plugin:

```js
export function register(pluginApi) {
  pluginApi.registerMenu({
    id: "labs",
    label: "Labs",
    route: "/labs",
    component: function LabsPage() {
      return React.createElement("p", null, "Labs module loaded.");
    },
  });
}

window.Labs = { register };
```

Manifest entry:

```json
{
  "name": "Labs",
  "file": "labs-plugin.js",
  "type": "module"
}
```

## Running the app

```bash
npm install
npm run dev
```

## Notes and limitations

- This is a lightweight demo, so there is no module federation or shared dependency runtime.
- Plugins are simple script modules served from `public/`, so they must be valid browser modules.
- The app renders a registered menu component when the current path matches its `route`.
- Slots are optional; the sample UI includes a `home` slot example.
