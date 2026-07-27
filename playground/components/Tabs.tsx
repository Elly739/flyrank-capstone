import { useState, useCallback, KeyboardEvent } from "react";

interface Tab {
  id: string;
  label: string;
  content: React.ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  defaultTab?: string;
}

export default function Tabs({ tabs, defaultTab }: TabsProps) {
  const [activeId, setActiveId] = useState(defaultTab ?? tabs[0]?.id);

  const activeTab = tabs.find((t) => t.id === activeId) ?? tabs[0];

  const handleKeyDown = useCallback(
    (e: KeyboardEvent, index: number) => {
      let nextIndex = index;

      switch (e.key) {
        case "ArrowRight":
          e.preventDefault();
          nextIndex = (index + 1) % tabs.length;
          break;
        case "ArrowLeft":
          e.preventDefault();
          nextIndex = (index - 1 + tabs.length) % tabs.length;
          break;
        case "Home":
          e.preventDefault();
          nextIndex = 0;
          break;
        case "End":
          e.preventDefault();
          nextIndex = tabs.length - 1;
          break;
        default:
          return;
      }

      setActiveId(tabs[nextIndex].id);
      const tabButtons = document.querySelectorAll<HTMLElement>(
        '[role="tab"]'
      );
      tabButtons[nextIndex]?.focus();
    },
    [tabs]
  );

  return (
    <div>
      <div role="tablist" aria-label="Settings tabs" style={styles.tablist}>
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={activeId === tab.id}
            aria-controls={`panel-${tab.id}`}
            id={`tab-${tab.id}`}
            tabIndex={activeId === tab.id ? 0 : -1}
            onClick={() => setActiveId(tab.id)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            style={{
              ...styles.tab,
              ...(activeId === tab.id ? styles.tabActive : {}),
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`panel-${activeTab.id}`}
        aria-labelledby={`tab-${activeTab.id}`}
        tabIndex={0}
        style={styles.panel}
      >
        {activeTab.content}
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  tablist: {
    display: "flex",
    gap: 4,
    borderBottom: "2px solid #e5e7eb",
    marginBottom: 16,
  },
  tab: {
    padding: "8px 16px",
    border: "none",
    background: "none",
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 500,
    color: "#6b7280",
    borderBottom: "2px solid transparent",
    marginBottom: "-2px",
    transition: "color 0.2s, border-color 0.2s",
  },
  tabActive: {
    color: "#2563eb",
    borderBottomColor: "#2563eb",
  },
  panel: {
    padding: "16px 0",
  },
};