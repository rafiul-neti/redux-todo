import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";
import type { ITask, TInitialState, TTaskStatus } from "./tasks.type";

const initialState: TInitialState = []; // redux toolkit uses 'immer (a JS package) to maintain the immutability

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: {
      prepare: (input: Omit<ITask, "id" | "createdAt" | "updatedAt">) => {
        const task = {
          id: nanoid(),
          title: input.title.trim(),
          description: input.description.trim(),
          status: input.status,
          priority: input.priority,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        };

        return { payload: task };
      },
      reducer: (state, action: PayloadAction<ITask>) => {
        state.push(action.payload);
      },
    },
    updateTask: (
      state,
      action: PayloadAction<
        Pick<ITask, "description" | "priority" | "title" | "status" | "id">
      >,
    ) => {
      const { id, ...updatedTaskValues } = action.payload;

      const task = state.find((item) => item.id === id);
      if (!task) return;

      Object.assign(task, updatedTaskValues, { updatedAt: Date.now() });
    },
    updateStatus: (
      state,
      { payload }: PayloadAction<{ id: string; status: TTaskStatus }>,
    ) => {
      const { id, status } = payload;

      const task = state.find((item) => item.id === id);
      if (!task) return;

      task.status = status;
      task.updatedAt = Date.now();
    },
    deleteTask: (state, { payload }: PayloadAction<{ id: string }>) => {
      const { id } = payload;

      const task = state.find((item) => item.id === id);
      if (!task) return;

      return state.filter((prev) => prev.id !== task.id);
    },
  },
});

export const { addTask, updateTask, updateStatus, deleteTask } =
  tasksSlice.actions;

export default tasksSlice.reducer;
