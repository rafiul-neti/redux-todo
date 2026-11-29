import { combineReducers } from "@reduxjs/toolkit";
import { persistReducer } from "redux-persist";
// import storage from "redux-persist/lib/storage"; // defaults to localStorage for web
import filtersReducer from "./features/filters/filters.slice";
import tasksReducer from "./features/tasks/tasks.slice";

/* redux expects the localStorage methods in a promisified way, but the 'storage' from "redux-persist/lib/storage" doesn't provide them in this way. So we made it below.  */
const storage = {
  getItem: (key: string) => Promise.resolve(localStorage.getItem(key)),
  setItem: (key: string, value: string) =>
    Promise.resolve(localStorage.setItem(key, value)),
  removeItem: (key: string) => Promise.resolve(localStorage.removeItem(key)),
};

const persistConfig = {
  key: "redux-store",
  storage,
  whitelist: ["tasks"],
};

export const combineReducer = combineReducers({
  tasks: tasksReducer,
  filters: filtersReducer,
});

export const rootReducer = persistReducer(persistConfig, combineReducer);
