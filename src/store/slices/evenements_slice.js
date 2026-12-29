import { createSlice } from "@reduxjs/toolkit";
import db from "../../data/db.json";

// db.json utilise heureDebut / heureFin / intervenantId,
// mais les pages lisent debut / fin / intervenant.
const sessionsInitiales = db.sessions.map((s) => {
  const i = db.intervenants.find((x) => x.id === s.intervenantId);
  return {
    ...s,
    debut: s.heureDebut,
    fin: s.heureFin,
    intervenant: i ? `${i.prenom} ${i.nom}` : "",
  };
});

const initialState = {
  utilisateurs: db.utilisateurs,
  currentUser:
    db.utilisateurs.find((u) => u.role === "organisateur") ||
    db.utilisateurs[0] ||
    null,
  evenements: db.evenements,
  sessions: sessionsInitiales,
  intervenants: db.intervenants,
  inscriptions: db.inscriptions,
  paiements: db.paiements,
  evaluations: db.evaluations,
  filter: "tous",
  search: "",
  viewMode: "cartes",
};

const evenementSlice = createSlice({
  name: "evenements",
  initialState,
  reducers: {
    // ---------- Utilisateurs ----------
    setCurrentUser: (state, action) => {
      state.currentUser = action.payload;
    },
    logoutUser: (state) => {
      state.currentUser = null;
    },
    registerUser: (state, action) => {
      const created = {
        ...action.payload,
        id: state.utilisateurs.length + 1,
        statut: "actif",
        dateInscription: new Date().toISOString().slice(0, 10),
      };
      state.utilisateurs.push(created);
      state.currentUser = created;
    },
    updateUser: (state, action) => {
      const { userId, updates } = action.payload;
      const user = state.utilisateurs.find(
        (u) => Number(u.id) === Number(userId)
      );
      if (user) Object.assign(user, updates);

      if (
        state.currentUser &&
        Number(state.currentUser.id) === Number(userId)
      ) {
        Object.assign(state.currentUser, updates);
      }
    },

    // ---------- Filtres / Recherche / Vue ----------
    setEventFilter: (state, action) => {
      state.filter = action.payload;
    },
    setEventSearch: (state, action) => {
      state.search = action.payload;
    },
    setViewMode: (state, action) => {
      state.viewMode = action.payload;
    },

    // ---------- Événements ----------
    createEvent: (state, action) => {
      const nextId =
        state.evenements.reduce(
          (max, e) => Math.max(max, Number(e.id) || 0),
          0
        ) + 1;

      const newEvent = {
        ...action.payload,
        id: nextId,
        organisateurId:
          action.payload.organisateurId || state.currentUser?.id || null,
      };
      state.evenements.unshift(newEvent);

      // ✅ CORRECTION : persister les sessions dans la collection dédiée
      if (Array.isArray(action.payload.sessions)) {
        const maxSessionId = state.sessions.reduce(
          (max, s) => Math.max(max, Number(s.id) || 0),
          0
        );
        action.payload.sessions.forEach((s, idx) => {
          state.sessions.push({
            ...s,
            id: maxSessionId + idx + 1,
            evenementId: newEvent.id,
          });
        });
      }

      // ✅ Bonus : persister aussi les intervenants (dédupliqués par nom)
      if (Array.isArray(action.payload.sessions)) {
        action.payload.sessions.forEach((s) => {
          if (!s.intervenant) return;
          const exists = state.intervenants.some(
            (i) =>
              i.nom?.toLowerCase() === s.intervenant.toLowerCase() &&
              Number(i.evenementId) === Number(newEvent.id)
          );
          if (!exists) {
            const maxIntervId = state.intervenants.reduce(
              (max, i) => Math.max(max, Number(i.id) || 0),
              0
            );
            state.intervenants.push({
              id: maxIntervId + 1,
              nom: s.intervenant,
              evenementId: newEvent.id,
            });
          }
        });
      }
    },

    updateEvent: (state, action) => {
      const { eventId, updates } = action.payload;
      const evt = state.evenements.find(
        (e) => Number(e.id) === Number(eventId)
      );
      if (evt) Object.assign(evt, updates);
    },
    cancelEvent: (state, action) => {
      const { eventId, reason } = action.payload;
      const evt = state.evenements.find(
        (e) => Number(e.id) === Number(eventId)
      );
      if (evt) {
        evt.statut = "annule";
        evt.motifAnnulation = reason;
      }
    },

    // ---------- Sessions ----------
    addSession: (state, action) => {
      const nextSessionId =
        state.sessions.reduce(
          (max, s) => Math.max(max, Number(s.id) || 0),
          0
        ) + 1;
      state.sessions.push({ ...action.payload, id: nextSessionId });
    },
    updateSession: (state, action) => {
      const { id, ...data } = action.payload;
      const session = state.sessions.find(
        (s) => Number(s.id) === Number(id)
      );
      if (session) Object.assign(session, data, { id: session.id });
    },
    removeSession: (state, action) => {
      state.sessions = state.sessions.filter(
        (s) => Number(s.id) !== Number(action.payload)
      );
    },

    // ---------- Inscriptions ----------
    updateParticipantPresence: (state, action) => {
      const { inscriptionId, presence } = action.payload;
      const ins = state.inscriptions.find(
        (i) => Number(i.id) === Number(inscriptionId)
      );
      if (ins) ins.presence = presence;
    },
    removeParticipant: (state, action) => {
      const { inscriptionId } = action.payload;
      state.inscriptions = state.inscriptions.filter(
        (ins) => Number(ins.id) !== Number(inscriptionId)
      );
    },
    updateInscriptionStatus: (state, action) => {
      const { inscriptionId, statut } = action.payload;
      const ins = state.inscriptions.find(
        (i) => Number(i.id) === Number(inscriptionId)
      );
      if (ins) ins.statut = statut;
    },
    acceptAllInscriptions: (state, action) => {
      const { evenementId } = action.payload;
      state.inscriptions.forEach((ins) => {
        if (
          Number(ins.evenementId) === Number(evenementId) &&
          ins.statut === "enattente"
        ) {
          ins.statut = "confirmee";
        }
      });
    },
    proposeWaitlistSpot: (state, action) => {
      const { inscriptionId } = action.payload;
      const ins = state.inscriptions.find(
        (i) => Number(i.id) === Number(inscriptionId)
      );
      if (ins) ins.statut = "placeproposee";
    },
  },
});

export const {
  setCurrentUser,
  logoutUser,
  registerUser,
  updateUser,
  setEventFilter,
  setEventSearch,
  setViewMode,
  createEvent,
  updateEvent,
  cancelEvent,
  addSession,
  updateSession,
  removeSession,
  updateParticipantPresence,
  removeParticipant,
  updateInscriptionStatus,
  acceptAllInscriptions,
  proposeWaitlistSpot,
} = evenementSlice.actions;

// ---------- Sélecteurs ----------
export const selectCurrentUser = (state) => state.auth.utilisateur;
export const selectEvenements = (state) => state.evenements.evenements;
export const selectSessions = (state) => state.evenements.sessions;
export const selectInscriptions = (state) => state.evenements.inscriptions;
export const selectUtilisateurs = (state) => state.evenements.utilisateurs;
export const selectIntervenants = (state) => state.evenements.intervenants;
export const selectPaiements = (state) => state.evenements.paiements;
export const selectEvaluations = (state) => state.evenements.evaluations;
export const selectFilter = (state) => state.evenements.filter;
export const selectSearch = (state) => state.evenements.search;
export const selectViewMode = (state) => state.evenements.viewMode;

// Sélecteur pratique : sessions d'un événement donné
export const selectSessionsByEvent = (state, evenementId) =>
  state.evenements.sessions.filter(
    (s) => Number(s.evenementId) === Number(evenementId)
  );

export default evenementSlice.reducer;