import React from "https://esm.sh/react@18.2.0";

export function register(pluginApi) {
  pluginApi.registerMenu({
    id: "pharmacy",
    label: "Pharmacy",
    route: "/pharmacy",
  });

  pluginApi.registerSlot("home", function PharmacyWidget() {
    return React.createElement(
      "div",
      { style: { padding: "8px 12px", border: "1px solid #ddd" } },
      "Pharmacy plugin is ready.",
    );
  });
}

window.Pharmacy = { register };
