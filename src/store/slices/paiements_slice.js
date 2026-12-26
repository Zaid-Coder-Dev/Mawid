import { createSlice } from "@reduxjs/toolkit";
import db from "../../data/db.json";

const paiementsSlice = createSlice({
  name: "paiements",
  initialState: db.paiements,
  reducers: {
    ajouterPaiement(state, action) {
      state.push(action.payload);
    },
    rembourserPaiement(state, action) {
      for (let i = 0; i < state.length; i++) {
        if (state[i].inscriptionId === action.payload && state[i].statut === "accepte") {
          state[i].statut = "rembourse";
        }
      }
    },
  },
});

export const rembourserPaiement = paiementsSlice.actions.rembourserPaiement;
export const ajouterPaiement = paiementsSlice.actions.ajouterPaiement;
export default paiementsSlice.reducer;
