import { configureStore } from "@reduxjs/toolkit";
import webSocketReducer from "./socketslice";

export const store = configureStore({
  reducer: {
    websocket: webSocketReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
