import { createSlice } from "@reduxjs/toolkit";

interface InitialState {
  name: string;
  description: string;
  priority: string;
  status: string;
}

const initialState: InitialState = {
  name: "",
  description: "",
  priority: "medium",
  status: "pending",
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {},
});

export default tasksSlice.reducer;
