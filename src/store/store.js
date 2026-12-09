import { configureStore } from "@reduxjs/toolkit";
import auth_reducer from "./slices/auth_slice";
import evenements_reducer from "./slices/evenements_slice";
import filtres_reducer from "./slices/filtres_slice";

const store = configureStore({
  reducer: {
    auth: auth_reducer,
    evenements: evenements_reducer,
    filtres: filtres_reducer,
  },
});

export default store;
