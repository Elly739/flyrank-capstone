import { Task } from "../types/task";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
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
        style={{ width: 18, height: 18, cursor: "pointer" }}
        aria-label={`Mark "${task.title}" as ${task.completed ? "pending" : "complete"}`}
      />
      <span
        style={{
          flex: 1,
          textDecoration: task.completed ? "line-through" : "none",
          color: "var(--text-h)",
        }}
      >
        {task.title}
      </span>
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
