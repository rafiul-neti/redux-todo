import { createSlice } from "@reduxjs/toolkit";

interface initialState {
  priority: string;
}

const initialState: initialState = {
  priority: "medium",
};

const filtersSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {},
});

export default filtersSlice.reducer;
