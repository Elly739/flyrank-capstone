import { useState } from "react";

interface SettingsData {
  fullName: string;
  email: string;
  theme: "light" | "dark";
  notifications: boolean;
}

export default function SettingsForm() {
  const [settings, setSettings] = useState<SettingsData>({
    fullName: "",
    email: "",
    theme: "light",
    notifications: true,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const target = e.target;
    const name = target.name;

    if (target.type === "checkbox") {
      const checkbox = target as HTMLInputElement;
      setSettings((prev) => ({ ...prev, [name]: checkbox.checked }));
    } else {
      setSettings((prev) => ({ ...prev, [name]: target.value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Saving settings:", settings);
    alert("Settings saved!");
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <div style={styles.field}>
        <label htmlFor="fullName" style={styles.label}>
          Full Name
        </label>
        <input
          id="fullName"
          type="text"
          name="fullName"
          value={settings.fullName}
          onChange={handleChange}
          style={styles.input}
          placeholder="Enter your full name"
        />
      </div>

      <div style={styles.field}>
        <label htmlFor="email" style={styles.label}>
          Email
        </label>
        <input
          id="email"
          type="email"
          name="email"
          value={settings.email}
          onChange={handleChange}
          style={styles.input}
          placeholder="you@example.com"
        />
      </div>

      <div style={styles.field}>
        <label htmlFor="theme" style={styles.label}>
          Theme
        </label>
        <select
          id="theme"
          name="theme"
          value={settings.theme}
          onChange={handleChange}
          style={styles.select}
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </div>

      <div style={styles.field}>
        <label style={styles.checkboxLabel}>
          <input
            type="checkbox"
            name="notifications"
            checked={settings.notifications}
            onChange={handleChange}
            style={styles.checkbox}
          />
          <span>Enable notifications</span>
        </label>
      </div>

      <button type="submit" style={styles.button}>
        Save Settings
      </button>
    </form>
  );
}

const styles: Record<string, React.CSSProperties> = {
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 20,
    maxWidth: 420,
    margin: "0 auto",
    padding: 24,
    border: "1px solid var(--border)",
    borderRadius: 12,
    textAlign: "left",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  label: {
    fontWeight: 500,
    color: "var(--text-h)",
  },
  input: {
    padding: "10px 12px",
    fontSize: 16,
    border: "1px solid var(--border)",
    borderRadius: 8,
    background: "var(--bg)",
    color: "var(--text-h)",
    outline: "none",
  },
  select: {
    padding: "10px 12px",
    fontSize: 16,
    border: "1px solid var(--border)",
    borderRadius: 8,
    background: "var(--bg)",
    color: "var(--text-h)",
    outline: "none",
  },
  checkboxLabel: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    cursor: "pointer",
    color: "var(--text-h)",
    fontWeight: 500,
  },
  checkbox: {
    width: 18,
    height: 18,
    cursor: "pointer",
  },
  button: {
    padding: "12px 16px",
    fontSize: 16,
    fontWeight: 600,
    border: "none",
    borderRadius: 8,
    background: "var(--accent)",
    color: "#fff",
    cursor: "pointer",
    marginTop: 8,
  },
};
