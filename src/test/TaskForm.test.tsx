import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TaskForm from "../components/TaskForm";

describe("TaskForm", () => {
  it("calls onAdd with trimmed valid title", async () => {
    const onAdd = vi.fn();
    render(<TaskForm onAdd={onAdd} />);

    const input = screen.getByLabelText(/new task title/i) || screen.getByPlaceholderText(/what needs to be done/i);
    const button = screen.getByRole("button", { name: /add task/i });

    await userEvent.type(input, "  Buy milk  ");
    fireEvent.click(button);

    expect(onAdd).toHaveBeenCalledWith("Buy milk");
  });

  it("does not call onAdd for empty or whitespace-only input", async () => {
    const onAdd = vi.fn();
    render(<TaskForm onAdd={onAdd} />);

    const button = screen.getByRole("button", { name: /add task/i });
    fireEvent.click(button);

    expect(onAdd).not.toHaveBeenCalled();
  });

  it("shows validation error for titles exceeding max length", async () => {
    const onAdd = vi.fn();
    render(<TaskForm onAdd={onAdd} />);

    const input = screen.getByLabelText(/new task title/i) || screen.getByPlaceholderText(/what needs to be done/i);
    const button = screen.getByRole("button", { name: /add task/i });

    await userEvent.type(input, "a".repeat(201));
    fireEvent.click(button);

    expect(screen.getByRole("alert")).toHaveTextContent(/200 characters or fewer/i);
    expect(onAdd).not.toHaveBeenCalled();
  });

  it("renders custom submit label and cancel button when provided", () => {
    const onAdd = vi.fn();
    const onCancel = vi.fn();
    render(<TaskForm onAdd={onAdd} submitLabel="Save" onCancel={onCancel} />);

    expect(screen.getByRole("button", { name: /save/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /cancel/i })).toBeInTheDocument();
  });
});
