import { configureStore, type Middleware } from "@reduxjs/toolkit";
import { persistStore } from "redux-persist";
import { logger } from "redux-logger";

import { persistedReducer } from "@/redux/root.reducer";

const Middlewares: Middleware[] = [];

if (import.meta.env.DEV) {
  Middlewares.push(logger);
}

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
      immutableCheck: false,
    }).concat(Middlewares),
});
export const persistor = persistStore(store);

// For TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
