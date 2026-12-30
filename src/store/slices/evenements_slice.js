import { createSlice } from "@reduxjs/toolkit";
import db from "../../data/db.json";

const evenementsSlice = createSlice({
  name: "evenements",
  initialState: db.evenements,
  reducers: {
    changerInscrits(state, action) {
      for (let i = 0; i < state.length; i++) {
        if (state[i].id === action.payload.id) {
          state[i].inscrits = state[i].inscrits + action.payload.nombre;
        }
      }
    },
    createEvent(state, action) {
      state.unshift(action.payload);
    },
    updateEvent(state, action) {
      for (let i = 0; i < state.length; i++) {
        if (state[i].id === action.payload.eventId) {
          Object.assign(state[i], action.payload.updates);
        }
      }
    },
    deleteEvent(state, action) {
      return state.filter((e) => e.id !== action.payload);
    },
    cancelEvent(state, action) {
      for (let i = 0; i < state.length; i++) {
        if (state[i].id === action.payload.eventId) {
          state[i].statut = "annule";
          state[i].motifAnnulation = action.payload.reason;
        }
      }
    },
    annulerEvenement(state, action) {
      for (let i = 0; i < state.length; i++) {
        if (state[i].id === action.payload) {
          state[i].statut = "annule";
        }
      }
    },
  },
});

export const annulerEvenement = evenementsSlice.actions.annulerEvenement;

export const changerInscrits = evenementsSlice.actions.changerInscrits;
export const createEvent = evenementsSlice.actions.createEvent;
export const updateEvent = evenementsSlice.actions.updateEvent;
export const deleteEvent = evenementsSlice.actions.deleteEvent;
export const cancelEvent = evenementsSlice.actions.cancelEvent;
export default evenementsSlice.reducer;
