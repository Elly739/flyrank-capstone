import { useState } from "react";
import { Task } from "../types/task";
import { taskTitleSchema } from "../schemas/task";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, title: string) => void;
}

export default function TaskItem({ task, onToggle, onDelete, onUpdate }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editError, setEditError] = useState("");

  const startEdit = () => {
    setEditTitle(task.title);
    setEditError("");
    setIsEditing(true);
  };

  const saveEdit = () => {
    const result = taskTitleSchema.safeParse(editTitle);
    if (!result.success) {
      setEditError(result.error.issues[0]?.message ?? "Invalid task title.");
      return;
    }
    onUpdate(task.id, result.data);
    setIsEditing(false);
    setEditError("");
  };

  const cancelEdit = () => {
    setEditTitle(task.title);
    setEditError("");
    setIsEditing(false);
  };

  return (
    <li
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "12px 14px",
        borderBottom: "1px solid var(--border)",
        textAlign: "left",
        opacity: task.completed ? 0.6 : 1,
      }}
    >
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        style={{ width: 18, height: 18, cursor: "pointer", flexShrink: 0 }}
        aria-label={`Mark "${task.title}" as ${task.completed ? "pending" : "complete"}`}
      />

      {isEditing ? (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
          <input
            type="text"
            value={editTitle}
            onChange={(e) => {
              setEditTitle(e.target.value);
              if (editError) setEditError("");
            }}
            onBlur={saveEdit}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveEdit();
              if (e.key === "Escape") cancelEdit();
            }}
            autoFocus
            style={{
              ...styles.input,
              borderColor: editError ? "#dc2626" : "var(--border)",
            }}
            aria-invalid={!!editError}
            aria-describedby={editError ? "task-edit-error" : undefined}
          />
          {editError && (
            <p id="task-edit-error" style={styles.error} role="alert">
              {editError}
            </p>
          )}
        </div>
      ) : (
        <span
          onDoubleClick={startEdit}
          style={{
            flex: 1,
            textDecoration: task.completed ? "line-through" : "none",
            color: "var(--text-h)",
            cursor: "pointer",
          }}
          title="Double-click to edit"
        >
          {task.title}
        </span>
      )}

      {!isEditing && (
        <button
          onClick={startEdit}
          style={styles.editButton}
          aria-label={`Edit "${task.title}"`}
        >
          Edit
        </button>
      )}

      <button
        onClick={() => onDelete(task.id)}
        style={styles.deleteButton}
        aria-label={`Delete "${task.title}"`}
      >
        Delete
      </button>
    </li>
  );
}

const styles: Record<string, React.CSSProperties> = {
  input: {
    width: "100%",
    padding: "8px 10px",
    fontSize: 16,
    border: "1px solid var(--border)",
    borderRadius: 6,
    background: "var(--bg)",
    color: "var(--text-h)",
    outline: "none",
    boxSizing: "border-box",
  },
  error: {
    color: "#dc2626",
    fontSize: 13,
    textAlign: "left",
  },
  editButton: {
    padding: "6px 12px",
    fontSize: 14,
    border: "1px solid var(--accent-border)",
    borderRadius: 6,
    background: "var(--accent-bg)",
    color: "var(--accent)",
    cursor: "pointer",
  },
  deleteButton: {
    padding: "6px 12px",
    fontSize: 14,
    border: "1px solid #dc2626",
    borderRadius: 6,
    background: "transparent",
    color: "#dc2626",
    cursor: "pointer",
  },
};
