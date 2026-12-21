import { createSlice } from "@reduxjs/toolkit";
import db from "../../data/db.json";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    utilisateurs: db.utilisateurs,
    utilisateur: null,
    reinitialisation: null,
  },
  reducers: {
    connecter(state, action) {
      state.utilisateur = action.payload;
    },
    deconnecter(state) {
      state.utilisateur = null;
    },
    ajouterUtilisateur(state, action) {
      state.utilisateurs.push(action.payload);
    },
    modifierUtilisateur(state, action) {
      state.utilisateur = action.payload;
      for (let i = 0; i < state.utilisateurs.length; i++) {
        if (state.utilisateurs[i].id === action.payload.id) {
          state.utilisateurs[i] = action.payload;
        }
      }
    },
    suspendreUtilisateur(state, action) {
      for (let i = 0; i < state.utilisateurs.length; i++) {
        if (state.utilisateurs[i].id === action.payload) {
          state.utilisateurs[i].statut = "suspendu";
        }
      }
    },
    reactiverUtilisateur(state, action) {
      for (let i = 0; i < state.utilisateurs.length; i++) {
        if (state.utilisateurs[i].id === action.payload) {
          state.utilisateurs[i].statut = "actif";
        }
      }
    },
    demanderReinitialisation(state, action) {
      state.reinitialisation = {
        email: action.payload.email,
        code: action.payload.code,
        verifie: false,
      };
    },
    verifierCode(state) {
      state.reinitialisation.verifie = true;
    },
    changerMotDePasse(state, action) {
      for (let i = 0; i < state.utilisateurs.length; i++) {
        if (state.utilisateurs[i].email === action.payload.email) {
          state.utilisateurs[i].motDePasse = action.payload.motDePasse;
        }
      }
      state.reinitialisation = null;
    },
  },
});

export const connecter = authSlice.actions.connecter;
export const deconnecter = authSlice.actions.deconnecter;
export const ajouterUtilisateur = authSlice.actions.ajouterUtilisateur;
export const modifierUtilisateur = authSlice.actions.modifierUtilisateur;
export const suspendreUtilisateur = authSlice.actions.suspendreUtilisateur;
export const reactiverUtilisateur = authSlice.actions.reactiverUtilisateur;
export const demanderReinitialisation = authSlice.actions.demanderReinitialisation;
export const verifierCode = authSlice.actions.verifierCode;
export const changerMotDePasse = authSlice.actions.changerMotDePasse;

export default authSlice.reducer;
