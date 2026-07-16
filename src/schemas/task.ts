import { z } from "zod";

export const taskTitleSchema = z
  .string()
  .trim()
  .min(1, "Task title cannot be empty.")
  .max(200, "Task title must be 200 characters or fewer.");

export type TaskTitleInput = z.input<typeof taskTitleSchema>;
