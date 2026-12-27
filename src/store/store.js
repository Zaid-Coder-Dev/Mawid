import { configureStore } from "@reduxjs/toolkit";
import auth_reducer from "./slices/auth_slice";
import evenements_reducer from "./slices/evenements_slice";
import filtres_reducer from "./slices/filtres_slice";
import sessions_reducer from "./slices/sessions_slice";
import intervenants_reducer from "./slices/intervenants_slice";

import inscriptions_reducer from "./slices/inscriptions_slice";

import paiements_reducer from "./slices/paiements_slice";

import evaluations_reducer from "./slices/evaluations_slice";

const store = configureStore({
  reducer: {
    auth: auth_reducer,
    evaluations: evaluations_reducer,
    paiements: paiements_reducer,
    inscriptions: inscriptions_reducer,
    evenements: evenements_reducer,
    filtres: filtres_reducer,
    sessions: sessions_reducer,
    intervenants: intervenants_reducer,
  },
});

export default store;
