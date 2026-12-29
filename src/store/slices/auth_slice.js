import { createSlice } from "@reduxjs/toolkit";
import db from "../../data/db.json";
import { updateUser } from "./evenements_slice";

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
  extraReducers: (builder) => {
    builder.addCase(updateUser, (state, action) => {
      const { userId, updates } = action.payload;
      const user = state.utilisateurs.find((u) => u.id === userId);
      if (user) Object.assign(user, updates);
      if (state.utilisateur?.id === userId) Object.assign(state.utilisateur, updates);
    });
  },
});

export const connecter = authSlice.actions.connecter;
export const deconnecter = authSlice.actions.deconnecter;
export const ajouterUtilisateur = authSlice.actions.ajouterUtilisateur;
export const demanderReinitialisation = authSlice.actions.demanderReinitialisation;
export const verifierCode = authSlice.actions.verifierCode;
export const changerMotDePasse = authSlice.actions.changerMotDePasse;

export default authSlice.reducer;
