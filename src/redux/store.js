import { configureStore } from "@reduxjs/toolkit";
import commandesReducer from "./commandesSlice";

export const store = configureStore({
  reducer: { commandes: commandesReducer },
});
