import { useState, useCallback } from "react";

interface DisclosureItem {
  id: string;
  trigger: string;
  content: React.ReactNode;
}

interface DisclosureProps {
  items: DisclosureItem[];
  defaultOpen?: string;
}

export default function Disclosure({ items, defaultOpen }: DisclosureProps) {
  const [openId, setOpenId] = useState<string | undefined>(defaultOpen);

  const toggle = useCallback((id: string) => {
    setOpenId((prev) => (prev === id ? undefined : id));
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent, id: string) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle(id);
      }
    },
    [toggle]
  );

  return (
    <div style={styles.container}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} style={styles.item}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`panel-${item.id}`}
              onClick={() => toggle(item.id)}
              onKeyDown={(e) => handleKeyDown(e, item.id)}
              style={styles.trigger}
            >
              <span>{isOpen ? "▼" : "▶"}</span>
              <span style={{ marginLeft: 8 }}>{item.trigger}</span>
            </button>
            {isOpen && (
              <div
                id={`panel-${item.id}`}
                role="region"
                aria-labelledby={`trigger-${item.id}`}
                style={styles.panel}
              >
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  item: {
    border: "1px solid #e5e7eb",
    borderRadius: 8,
    overflow: "hidden",
  },
  trigger: {
    display: "flex",
    alignItems: "center",
    width: "100%",
    padding: "12px 16px",
    border: "none",
    background: "#f9fafb",
    cursor: "pointer",
    fontSize: 16,
    fontWeight: 500,
    textAlign: "left",
  },
  panel: {
    padding: "16px",
    background: "#fff",
    borderTop: "1px solid #e5e7eb",
  },
};