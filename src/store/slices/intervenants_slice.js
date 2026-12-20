import { createSlice } from "@reduxjs/toolkit";
import db from "../../data/db.json";

const intervenantsSlice = createSlice({
  name: "intervenants",
  initialState: db.intervenants,
  reducers: {},
});

export default intervenantsSlice.reducer;
