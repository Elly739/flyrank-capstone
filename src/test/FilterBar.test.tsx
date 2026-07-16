import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import FilterBar from "../components/FilterBar";

describe("FilterBar", () => {
  it("renders all filter tabs with counts", () => {
    render(
      <FilterBar
        filter="all"
        onFilterChange={vi.fn()}
        counts={{ all: 5, completed: 2, pending: 3 }}
      />
    );

    expect(screen.getByRole("tab", { name: /all \(5\)/i })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /completed \(2\)/i })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /pending \(3\)/i })).toBeInTheDocument();
  });

  it("marks the active filter as selected", () => {
    render(
      <FilterBar
        filter="completed"
        onFilterChange={vi.fn()}
        counts={{ all: 5, completed: 2, pending: 3 }}
      />
    );

    expect(screen.getByRole("tab", { name: /completed \(2\)/i })).toHaveAttribute(
      "aria-selected",
      "true"
    );
    expect(screen.getByRole("tab", { name: /all \(5\)/i })).toHaveAttribute(
      "aria-selected",
      "false"
    );
  });

  it("calls onFilterChange when a tab is clicked", async () => {
    const onFilterChange = vi.fn();
    render(
      <FilterBar
        filter="all"
        onFilterChange={onFilterChange}
        counts={{ all: 5, completed: 2, pending: 3 }}
      />
    );

    await userEvent.click(screen.getByRole("tab", { name: /pending \(3\)/i }));
    expect(onFilterChange).toHaveBeenCalledWith("pending");
  });
});
