import { createSlice } from "@reduxjs/toolkit";
import db from "../../data/db.json";

const inscriptionsSlice = createSlice({
  name: "inscriptions",
  initialState: db.inscriptions,
  reducers: {
    ajouterInscription(state, action) {
      state.push(action.payload);
    },
    changerStatut(state, action) {
      for (let i = 0; i < state.length; i++) {
        if (state[i].id === action.payload.id) {
          state[i].statut = action.payload.statut;
        }
      }
    },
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
export const changerStatut = inscriptionsSlice.actions.changerStatut;
export const ajouterInscription = inscriptionsSlice.actions.ajouterInscription;
export default inscriptionsSlice.reducer;
