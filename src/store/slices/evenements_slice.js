import { createSlice } from "@reduxjs/toolkit";
import db from "../../data/db.json";

const evenementsSlice = createSlice({
  name: "evenements",
  initialState: db.evenements,
  reducers: {
    annulerEvenement(state, action) {
      for (let i = 0; i < state.length; i++) {
        if (state[i].id === action.payload) {
          state[i].statut = "annule";
        }
      }
    },
  },
});

export const annulerEvenement = evenementsSlice.actions.annulerEvenement;

export default evenementsSlice.reducer;
