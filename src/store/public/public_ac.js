import {
  CONNECTER,DECONNECTER,
  AJOUTER_UTILISATEUR,
  DEMANDER_REINITIALISATION,
  VERIFIER_CODE,
  CHANGER_MOT_DE_PASSE,RECHERCHER,FILTRER,REINITIALISER_RECHERCHE
} from "./public_actions";

export function connecter(utilisateur) {
  return { type: CONNECTER, payload: utilisateur };
}

export function deconnecter() {
  return { type: DECONNECTER };
}

export function ajouterUtilisateur(utilisateur) {
  return { type: AJOUTER_UTILISATEUR, payload: utilisateur };
}

export function demanderReinitialisation(email, code) {
  return { type: DEMANDER_REINITIALISATION, payload: { email, code } };
}

export function verifierCode() {
  return { type: VERIFIER_CODE };
}

export function changerMotDePasse(email, motDePasse) {
  return { type: CHANGER_MOT_DE_PASSE, payload: { email, motDePasse } };
}

export function rechercher(texte) {
  return { type: RECHERCHER, payload: texte };
}

export function filtrer(champs) {
  return { type: FILTRER, payload: champs };
}

export function reinitialiserRecherche() {
  return { type: REINITIALISER_RECHERCHE };
}