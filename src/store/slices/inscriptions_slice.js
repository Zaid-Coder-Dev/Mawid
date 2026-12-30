import { createSlice } from "@reduxjs/toolkit";
import db from "../../data/db.json";

const inscriptionsSlice = createSlice({
  name: "inscriptions",
  initialState: db.inscriptions,
  reducers: {
    updateParticipantPresence(state, action) {
      for (let i = 0; i < state.length; i++) {
        if (state[i].id === action.payload.inscriptionId) {
          state[i].presence = action.payload.presence;
        }
      }
    },
    removeParticipant(state, action) {
      for (let i = 0; i < state.length; i++) {
        if (state[i].id === action.payload.inscriptionId) {
          state[i].statut = "annule";
        }
      }
    },
    updateInscriptionStatus(state, action) {
      for (let i = 0; i < state.length; i++) {
        if (state[i].id === action.payload.inscriptionId) {
          state[i].statut = action.payload.statut;
        }
      }
    },
    proposeWaitlistSpot(state, action) {
      for (let i = 0; i < state.length; i++) {
        if (state[i].id === action.payload.inscriptionId) {
          state[i].statut = "placeproposee";
        }
      }
    },
    acceptAllInscriptions(state, action) {
      for (let i = 0; i < state.length; i++) {
        if (state[i].evenementId === action.payload.evenementId && state[i].statut === "enattente") {
          state[i].statut = "confirmee";
        }
      }
    },
    ajouterInscription(state, action) {
      state.push(action.payload);
    },
    changerStatut(state, action) {
      for (let i = 0; i < state.length; i++) {
        if (state[i].id === action.payload.id) {
          state[i].statut = action.payload.statut;
        }
      }
    },
    annulerInscription(state, action) {
      for (let i = 0; i < state.length; i++) {
        if (state[i].id === action.payload) {
          state[i].statut = "annule";
        }
      }
    },
  },
});

export const annulerInscription = inscriptionsSlice.actions.annulerInscription;
export const changerStatut = inscriptionsSlice.actions.changerStatut;
export const ajouterInscription = inscriptionsSlice.actions.ajouterInscription;
export const updateParticipantPresence = inscriptionsSlice.actions.updateParticipantPresence;
export const removeParticipant = inscriptionsSlice.actions.removeParticipant;
export const updateInscriptionStatus = inscriptionsSlice.actions.updateInscriptionStatus;
export const proposeWaitlistSpot = inscriptionsSlice.actions.proposeWaitlistSpot;
export const acceptAllInscriptions = inscriptionsSlice.actions.acceptAllInscriptions;
export default inscriptionsSlice.reducer;
