import { createSlice } from "@reduxjs/toolkit";
import db from "../../data/db.json";

const intervenantsSlice = createSlice({
  name: "intervenants",
  initialState: db.intervenants,
  reducers: {
    ajouterIntervenant(state, action) {
      state.push(action.payload);
    },
  },
});

export const ajouterIntervenant = intervenantsSlice.actions.ajouterIntervenant;
export default intervenantsSlice.reducer;
