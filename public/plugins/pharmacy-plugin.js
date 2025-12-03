export function register(PluginApi) {
  PluginApi.registerMenu({
    id: "pharmacy",
    label: "Pharmacy",
    route: "/pharmacy",
  });
}

window.Pharmacy = { register };
