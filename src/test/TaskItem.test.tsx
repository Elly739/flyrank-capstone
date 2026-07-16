import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TaskItem from "../components/TaskItem";
import { Task } from "../types/task";

const mockTask: Task = {
  id: "1",
  title: "Test task",
  completed: false,
  createdAt: Date.now(),
};

describe("TaskItem", () => {
  it("renders task title and actions", () => {
    render(
      <TaskItem
        task={mockTask}
        onToggle={vi.fn()}
        onDelete={vi.fn()}
        onUpdate={vi.fn()}
      />
    );

    expect(screen.getByText("Test task")).toBeInTheDocument();
    expect(screen.getByRole("checkbox")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /delete/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /edit/i })).toBeInTheDocument();
  });

  it("calls onToggle when checkbox is clicked", async () => {
    const onToggle = vi.fn();
    render(
      <TaskItem
        task={mockTask}
        onToggle={onToggle}
        onDelete={vi.fn()}
        onUpdate={vi.fn()}
      />
    );

    await userEvent.click(screen.getByRole("checkbox"));
    expect(onToggle).toHaveBeenCalledWith("1");
  });

  it("calls onDelete when delete button is clicked", async () => {
    const onDelete = vi.fn();
    render(
      <TaskItem
        task={mockTask}
        onToggle={vi.fn()}
        onDelete={onDelete}
        onUpdate={vi.fn()}
      />
    );

    await userEvent.click(screen.getByRole("button", { name: /delete/i }));
    expect(onDelete).toHaveBeenCalledWith("1");
  });

  it("enters edit mode on double-click or edit button", async () => {
    render(
      <TaskItem
        task={mockTask}
        onToggle={vi.fn()}
        onDelete={vi.fn()}
        onUpdate={vi.fn()}
      />
    );

    await userEvent.click(screen.getByRole("button", { name: /edit/i }));
    expect(screen.getByDisplayValue("Test task")).toBeInTheDocument();
  });

  it("saves edited title and calls onUpdate", async () => {
    const onUpdate = vi.fn();
    render(
      <TaskItem
        task={mockTask}
        onToggle={vi.fn()}
        onDelete={vi.fn()}
        onUpdate={onUpdate}
      />
    );

    await userEvent.click(screen.getByRole("button", { name: /edit/i }));
    const input = screen.getByDisplayValue("Test task");
    await userEvent.clear(input);
    await userEvent.type(input, "Updated task");
    fireEvent.blur(input);

    expect(onUpdate).toHaveBeenCalledWith("1", "Updated task");
  });

  it("shows validation error for empty edited title on blur", async () => {
    render(
      <TaskItem
        task={mockTask}
        onToggle={vi.fn()}
        onDelete={vi.fn()}
        onUpdate={vi.fn()}
      />
    );

    await userEvent.click(screen.getByRole("button", { name: /edit/i }));
    const input = screen.getByDisplayValue("Test task");
    await userEvent.clear(input);
    fireEvent.blur(input);

    expect(screen.getByRole("alert")).toHaveTextContent(/cannot be empty/i);
  });
});
