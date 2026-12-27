import { createSlice } from "@reduxjs/toolkit";
import db from "../../data/db.json";

const evaluationsSlice = createSlice({
  name: "evaluations",
  initialState: db.evaluations,
  reducers: {
    ajouterEvaluation(state, action) {
      state.push(action.payload);
    },
    supprimerEvaluation(state, action) {
      return state.filter((item) => item.id !== action.payload);
    },
  },
});

export const ajouterEvaluation = evaluationsSlice.actions.ajouterEvaluation;
export const supprimerEvaluation = evaluationsSlice.actions.supprimerEvaluation;
export default evaluationsSlice.reducer;
