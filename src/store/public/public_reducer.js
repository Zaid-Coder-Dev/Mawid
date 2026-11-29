import db from "../../data/db.json";
import {
  CONNECTER,
  DECONNECTER,
  AJOUTER_UTILISATEUR,
  DEMANDER_REINITIALISATION,
  VERIFIER_CODE,
  CHANGER_MOT_DE_PASSE,
  RECHERCHER,
} from "./public_actions";

const initialState = {
  utilisateurs: db.utilisateurs,
  utilisateur: null,
  reinitialisation: null,
  evenements: db.evenements,
  recherche: "",
  resultats: db.evenements.filter((ev) => ev.statut !== "brouillon"),
};

export default function publicReducer(state = initialState, action) {
  switch (action.type) {
    case CONNECTER:
      return { ...state, utilisateur: action.payload };

    case DECONNECTER:
      return { ...state, utilisateur: null };

    case AJOUTER_UTILISATEUR:
      return { ...state, utilisateurs: [...state.utilisateurs, action.payload] };

    case DEMANDER_REINITIALISATION:
      return {
        ...state,
        reinitialisation: { email: action.payload.email, code: action.payload.code, verifie: false },
      };

    case VERIFIER_CODE:
      return { ...state, reinitialisation: { ...state.reinitialisation, verifie: true } };

    case CHANGER_MOT_DE_PASSE:
      return {
        ...state,
        utilisateurs: state.utilisateurs.map((u) =>
          u.email === action.payload.email
            ? { ...u, motDePasse: action.payload.motDePasse }
            : u
        ),
        reinitialisation: null,
      };

    case RECHERCHER: {
      const texte = action.payload.toLowerCase();

      return {
        ...state,
        recherche: action.payload,
        resultats: state.evenements.filter(
          (ev) =>
            ev.statut !== "brouillon" &&
            (ev.titre.toLowerCase().includes(texte) ||
              ev.categorie.toLowerCase().includes(texte) ||
              ev.ville.toLowerCase().includes(texte))
        ),
      };
    }

    default:
      return state;
  }
}