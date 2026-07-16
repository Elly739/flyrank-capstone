import { Task } from "../types/task";
import TaskItem from "./TaskItem";

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, title: string) => void;
}

export default function TaskList({ tasks, onToggle, onDelete, onUpdate }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <p style={{ color: "var(--text)", textAlign: "center", padding: 40 }}>
        No tasks found.
      </p>
    );
  }

  return (
    <>
      <div id="task-count" style={styles.srOnly} aria-live="polite" aria-atomic="true">
        {tasks.length} {tasks.length === 1 ? "task" : "tasks"} in current view
      </div>
      <ul style={styles.list}>
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={onToggle}
            onDelete={onDelete}
            onUpdate={onUpdate}
          />
        ))}
      </ul>
    </>
  );
}

const styles: Record<string, React.CSSProperties> = {
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  srOnly: {
    position: "absolute",
    width: 1,
    height: 1,
    padding: 0,
    margin: -1,
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "nowrap",
    border: 0,
  },
};
