import { createContext, useContext } from "react";
import { Task, FilterType } from "../types/task";

export interface TaskContextValue {
  tasks: Task[];
  filter: FilterType;
  setFilter: (filter: FilterType) => void;
  addTask: (title: string) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  updateTask: (id: string, title: string) => void;
}

export const TaskContext = createContext<TaskContextValue | undefined>(undefined);

export function useTaskContext(): TaskContextValue {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTaskContext must be used within a TaskProvider");
  }
  return context;
}
