import React from "https://esm.sh/react@19";

export function register(pluginApi) {
  pluginApi.registerMenu({
    id: "pharmacy",
    label: "Pharmacy",
    route: "/pharmacy",
    component: function PharmacyPage() {
      return React.createElement(
        "div",
        { style: { padding: "16px" } },
        React.createElement("h1", null, "Pharmacy Page"),
        React.createElement(
          "p",
          null,
          "This is the pharmacy page provided by the pharmacy plugin.",
        ),
      );
    },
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
