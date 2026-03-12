import "./App.css";
import pluginApi from "./PluginApi";

function App() {
  const homeSlots = pluginApi.getSlot("home");

  return (
    <>
      <header>
        <h1>
          <a href="/">MFE Plugin Sample</a>
        </h1>
      </header>
      <main>
        <aside>
          <nav>
            <a href="/patients">Patients</a>
            <a href="/visits">Visits</a>
            <a href="/billing">Billing</a>
            {pluginApi.getMenus().map((menu) => (
              <a key={menu.id} href={menu.route}>
                {menu.label}
              </a>
            ))}
          </nav>
        </aside>

        {window.location.pathname === "/" && (
          <section>
            <h2>Welcome to the MFE Plugin Sample Application</h2>
            <p>
              This application demonstrates a micro-frontend architecture using
              React and TypeScript.
            </p>
            {homeSlots.length > 0 && (
              <div>
                <h3>Plugin Widgets</h3>
                {homeSlots.map((Slot, index) => (
                  <Slot key={`home-slot-${index}`} />
                ))}
              </div>
            )}
          </section>
        )}
      </main>
    </>
  );
}

export default App;
