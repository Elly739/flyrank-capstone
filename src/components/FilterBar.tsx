import { FilterType } from "../types/task";

interface FilterBarProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  counts: { all: number; completed: number; pending: number };
}

export default function FilterBar({ filter, onFilterChange, counts }: FilterBarProps) {
  const filters: { key: FilterType; label: string }[] = [
    { key: "all", label: `All (${counts.all})` },
    { key: "completed", label: `Completed (${counts.completed})` },
    { key: "pending", label: `Pending (${counts.pending})` },
  ];

  return (
    <>
      <div
        id="task-filter-status"
        style={styles.srOnly}
        aria-live="polite"
        aria-atomic="true"
      >
        {filter === "all"
          ? `Showing all ${counts.all} tasks`
          : filter === "completed"
          ? `Showing ${counts.completed} completed tasks`
          : `Showing ${counts.pending} pending tasks`}
      </div>
      <div style={styles.tabBar} role="tablist" aria-label="Task filters">
        {filters.map(({ key, label }) => (
          <button
            key={key}
            role="tab"
            aria-selected={filter === key}
            onClick={() => onFilterChange(key)}
            style={{
              ...styles.tab,
              ...(filter === key ? styles.tabActive : {}),
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </>
  );
}

const styles: Record<string, React.CSSProperties> = {
  tabBar: {
    display: "inline-flex",
    gap: 8,
    padding: 6,
    borderRadius: 10,
    background: "var(--social-bg)",
    marginBottom: 20,
  },
  tab: {
    padding: "8px 16px",
    fontSize: 14,
    fontWeight: 500,
    border: "none",
    borderRadius: 8,
    background: "transparent",
    color: "var(--text)",
    cursor: "pointer",
  },
  tabActive: {
    background: "var(--bg)",
    color: "var(--text-h)",
    boxShadow: "var(--shadow)",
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
