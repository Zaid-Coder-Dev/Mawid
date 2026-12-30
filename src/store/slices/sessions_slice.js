
import { createSlice } from "@reduxjs/toolkit";
import db from "../../data/db.json";
import { deleteEvent } from "./evenements_slice";

const sessionsSlice = createSlice({
  name: "sessions",
  initialState: db.sessions,
  reducers: {
    addSession(state, action) {
      let id = 1;
      for (let i = 0; i < state.length; i++) {
        if (state[i].id >= id) {
          id = state[i].id + 1;
        }
      }

      state.push(Object.assign({}, action.payload, {
        id
      }));
    },
    updateSession(state, action) {
      for (let i = 0; i < state.length; i++) {
        if (state[i].id === action.payload.id) {
          state[i] = action.payload;
        }
      }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(deleteEvent, (state, action) =>
      state.filter((s) => Number(s.evenementId) !== Number(action.payload))
    );
  },
});

export const addSession = sessionsSlice.actions.addSession;
export const updateSession = sessionsSlice.actions.updateSession;
export default sessionsSlice.reducer;
