import { useState, useEffect } from "react";
import { taskTitleSchema } from "../schemas/task";

interface TaskFormProps {
  onAdd: (title: string) => void;
  initialValue?: string;
  submitLabel?: string;
  onCancel?: () => void;
}

export default function TaskForm({
  onAdd,
  initialValue = "",
  submitLabel = "Add Task",
  onCancel,
}: TaskFormProps) {
  const [title, setTitle] = useState(initialValue);
  const [error, setError] = useState("");

  useEffect(() => {
    setTitle(initialValue);
    setError("");
  }, [initialValue]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = taskTitleSchema.safeParse(title);
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Invalid task title.");
      return;
    }
    onAdd(result.data);
    setTitle("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <div style={{ flex: 1 }}>
      <input
        type="text"
        value={title}
        onChange={(e) => {
          setTitle(e.target.value);
          if (error) setError("");
        }}
        placeholder="What needs to be done?"
        aria-label="New task title"
        style={{ ...styles.input, borderColor: error ? "#dc2626" : "var(--border)" }}
          aria-invalid={!!error}
          aria-describedby={error ? "task-error" : undefined}
        />
        {error && (
          <p id="task-error" style={styles.error} role="alert">
            {error}
          </p>
        )}
      </div>
      <button type="submit" style={styles.button}>
        {submitLabel}
      </button>
      {onCancel && (
        <button type="button" onClick={onCancel} style={styles.cancelButton}>
          Cancel
        </button>
      )}
    </form>
  );
}

const styles: Record<string, React.CSSProperties> = {
  form: {
    display: "flex",
    gap: 12,
    marginBottom: 24,
    alignItems: "flex-start",
  },
  input: {
    width: "100%",
    padding: "12px 14px",
    fontSize: 16,
    border: "1px solid var(--border)",
    borderRadius: 8,
    background: "var(--bg)",
    color: "var(--text-h)",
    outline: "none",
    boxSizing: "border-box",
  },
  error: {
    color: "#dc2626",
    fontSize: 14,
    marginTop: 4,
    textAlign: "left",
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
    whiteSpace: "nowrap",
  },
  cancelButton: {
    padding: "12px 18px",
    fontSize: 16,
    fontWeight: 600,
    border: "1px solid var(--border)",
    borderRadius: 8,
    background: "transparent",
    color: "var(--text-h)",
    cursor: "pointer",
    whiteSpace: "nowrap",
  },
};
