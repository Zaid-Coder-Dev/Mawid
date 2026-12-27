import { createSlice } from "@reduxjs/toolkit";
import db from "../../data/db.json";

const inscriptionsSlice = createSlice({
  name: "inscriptions",
  initialState: db.inscriptions,
  reducers: {
    annulerInscription(state, action) {
      for (let i = 0; i < state.length; i++) {
        if (state[i].id === action.payload) {
          state[i].statut = "annule";
        }
      }
    },
  },
});

export const annulerInscription = inscriptionsSlice.actions.annulerInscription;

export default inscriptionsSlice.reducer;
