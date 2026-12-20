import { createSlice } from "@reduxjs/toolkit";
import db from "../../data/db.json";

const sessionsSlice = createSlice({
  name: "sessions",
  initialState: db.sessions,
  reducers: {},
});

export default sessionsSlice.reducer;
