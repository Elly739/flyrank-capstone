import "./App.css";
import SettingsForm from "./components/SettingsForm";

function App() {
  return (
    <main
      style={{
        maxWidth: "600px",
        margin: "2rem auto",
        padding: "1rem",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1>User Settings</h1>
      <SettingsForm />
    </main>
  );
}

export default App;