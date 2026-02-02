import { configureStore } from "@reduxjs/toolkit";
import pageReducer from "../pages/pageReducer.js";

export const store = configureStore({
  reducer: {
    page: pageReducer,
    products: pageReducer,
  },
  devTools: true,
});

export default store;
