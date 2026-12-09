import { createSlice } from "@reduxjs/toolkit";
import db from "../../data/db.json";

const evenementsSlice = createSlice({
  name: "evenements",
  initialState: db.evenements,
  reducers: {},
});

export default evenementsSlice.reducer;
