import { configureStore } from "@reduxjs/toolkit";
import { loggerMiddleware } from "./middlewares/logger.middleware";
import { rootReducer } from "./rootReducer";

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddlewares) => {
    // console.log(getDefaultMiddlewares());
    return getDefaultMiddlewares().concat(loggerMiddleware);
  },
  devTools: import.meta.env.VITE_NODE_ENV === "development",
});

// Infer the `RootState`, `AppDispatch`, and `AppStore` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
