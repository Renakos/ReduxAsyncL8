import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "./slices/todoSlice";
import reducer from "./slices/randomDogSlice";

export const store = configureStore({
  reducer: {
    todo: todoReducer,
    randomDog: reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;