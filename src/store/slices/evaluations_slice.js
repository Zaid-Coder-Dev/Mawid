import { createSlice } from "@reduxjs/toolkit";
import db from "../../data/db.json";

const evaluationsSlice = createSlice({
  name: "evaluations",
  initialState: db.evaluations,
  reducers: {},
});

export default evaluationsSlice.reducer;
