import { createSlice } from "@reduxjs/toolkit";
import db from "../../data/db.json";

const paiementsSlice = createSlice({
  name: "paiements",
  initialState: db.paiements,
  reducers: {},
});

export default paiementsSlice.reducer;
