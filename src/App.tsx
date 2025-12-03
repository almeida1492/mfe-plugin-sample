import "./App.css";
import pluginApi from "./PluginApi";

function App() {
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
          </section>
        )}
      </main>
    </>
  );
}

export default App;
