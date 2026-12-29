import { createSlice } from "@reduxjs/toolkit";
import db from "../../data/db.json";

const evaluationsSlice = createSlice({
  name: "evaluations",
  initialState: db.evaluations,
  reducers: {
    ajouterEvaluation(state, action) {
      state.push(action.payload);
    },
  },
});

export const ajouterEvaluation = evaluationsSlice.actions.ajouterEvaluation;
export default evaluationsSlice.reducer;
