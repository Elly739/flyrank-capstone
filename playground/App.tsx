import Modal from "./components/Modal";
import Tabs from "./components/Tabs";
import Disclosure from "./components/Disclosure";
import { useState } from "react";

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main style={{ padding: 32, fontFamily: "system-ui, sans-serif", maxWidth: 800, margin: "0 auto" }}>
      <h1>Accessible Components Playground</h1>

      <section style={{ marginBottom: 40 }}>
        <h2>Modal Dialog</h2>
        <button onClick={() => setModalOpen(true)} style={{ padding: "10px 20px", fontSize: 16, cursor: "pointer" }}>
          Open Modal
        </button>
        <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Demo Modal" />
      </section>

      <section style={{ marginBottom: 40 }}>
        <h2>Tabs</h2>
        <Tabs
          tabs={[
            { id: "profile", label: "Profile", content: <p>Manage your profile information here.</p> },
            { id: "settings", label: "Settings", content: <p>Adjust your application settings.</p> },
            { id: "security", label: "Security", content: <p>Configure security and privacy options.</p> },
          ]}
        />
      </section>

      <section>
        <h2>Disclosure (Accordion)</h2>
        <Disclosure
          items={[
            { id: "what", trigger: "What is FlyRank?", content: <p>FlyRank is an AI-powered frontend engineering platform for building modern web applications.</p> },
            { id: "why", trigger: "Why accessibility?", content: <p>Accessible components ensure everyone, including users with disabilities, can interact with web applications effectively.</p> },
          ]}
        />
      </section>
    </main>
  );
}
