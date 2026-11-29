import { configureStore } from "@reduxjs/toolkit";
import {
  FLUSH,
  PAUSE,
  PERSIST,
  PURGE,
  persistStore,
  REGISTER,
  REHYDRATE,
} from "redux-persist";
//! import { loggerMiddleware } from "./middlewares/logger.middleware";
import { rootReducer } from "./rootReducer";

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) => {
    // console.log(getDefaultMiddlewares());
    // !   return getDefaultMiddlewares().concat(loggerMiddleware);

    return getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    });
  },
  devTools: import.meta.env.VITE_NODE_ENV === "development",
});

export const persistor = persistStore(store);

// Infer the `RootState`, `AppDispatch`, and `AppStore` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
