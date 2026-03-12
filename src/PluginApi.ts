import type { MenuRegistry, SlotRegistry } from "./types";

class PluginApi {
  private menus: MenuRegistry = [];
  private slots: SlotRegistry = {};

  public getMenus() {
    return this.menus;
  }

  public getSlot(slotName: string): React.FC<unknown>[] {
    return this.slots[slotName] || [];
  }

  public registerMenu(entry: {
    id: string;
    label: string;
    route: string;
    component: React.FC<unknown>;
  }) {
    this.menus.push(entry);
  }

  public registerSlot(slotName: string, render: React.FC<unknown>) {
    if (!this.slots[slotName]) this.slots[slotName] = [];
    this.slots[slotName].push(render);
  }

  public navigate(path: string) {
    window.history.pushState({}, "", path);
  }

  public async loadUp() {
    try {
      const manifest = await fetch("/plugins/manifest.json").then((r) =>
        r.json(),
      );

      for (const plugin of manifest.plugins) {
        await this.loadScript(`/plugins/${plugin.file}`, plugin.type);
        if (window[plugin.name].register) {
          window[plugin.name].register(this);
        } else {
          console.error(`Plugin ${plugin.name} not found`);
        }
      }
    } catch (err) {
      console.error("Failed to load plugins", err);
    }
  }

  private loadScript(src: string, type: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const el = document.createElement("script");
      el.src = src;
      el.type = type;
      el.async = true;
      el.onload = () => resolve();
      el.onerror = () => reject(new Error(`Failed to load ${src}`));
      document.body.appendChild(el);
    });
  }
}

const pluginApi = new PluginApi();

export default pluginApi;
