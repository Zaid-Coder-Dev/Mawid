import { createSlice } from "@reduxjs/toolkit";
import db from "../../data/db.json";

const inscriptionsSlice = createSlice({
  name: "inscriptions",
  initialState: db.inscriptions,
  reducers: {},
});

export default inscriptionsSlice.reducer;
