import { useState } from "react";

interface TaskFormProps {
  onAdd: (title: string) => void;
}

export default function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="What needs to be done?"
        style={styles.input}
        aria-label="New task title"
      />
      <button type="submit" style={styles.button}>
        Add Task
      </button>
    </form>
  );
}

const styles: Record<string, React.CSSProperties> = {
  form: {
    display: "flex",
    gap: 12,
    marginBottom: 24,
  },
  input: {
    flex: 1,
    padding: "12px 14px",
    fontSize: 16,
    border: "1px solid var(--border)",
    borderRadius: 8,
    background: "var(--bg)",
    color: "var(--text-h)",
    outline: "none",
  },
  button: {
    padding: "12px 18px",
    fontSize: 16,
    fontWeight: 600,
    border: "none",
    borderRadius: 8,
    background: "var(--accent)",
    color: "#fff",
    cursor: "pointer",
  },
};
