import { createSlice } from "@reduxjs/toolkit";

const filtresSlice = createSlice({
  name: "filtres",
  initialState: {
    recherche: "",
    categorie: "Tous",
    ville: "",
    gratuits: false,
  },
  reducers: {
    rechercher(state, action) {
      state.recherche = action.payload;
    },
    filtrer(state, action) {
      Object.assign(state, action.payload);
    },
    reinitialiserRecherche(state) {
      state.recherche = "";
      state.categorie = "Tous";
      state.ville = "";
      state.gratuits = false;
    },
  },
});

export function filtrerEvenements(evenements, filtres) {
  const texte = filtres.recherche.toLowerCase();

  return evenements.filter(
    (ev) =>
      ev.statut !== "brouillon" &&
      (ev.titre.toLowerCase().includes(texte) ||
        ev.categorie.toLowerCase().includes(texte) ||
        ev.ville.toLowerCase().includes(texte)) &&
      (filtres.categorie === "Tous" || ev.categorie === filtres.categorie) &&
      (filtres.ville === "" || ev.ville === filtres.ville) &&
      (!filtres.gratuits || ev.prix === 0)
  );
}

export const rechercher = filtresSlice.actions.rechercher;
export const filtrer = filtresSlice.actions.filtrer;
export const reinitialiserRecherche = filtresSlice.actions.reinitialiserRecherche;

export default filtresSlice.reducer;
