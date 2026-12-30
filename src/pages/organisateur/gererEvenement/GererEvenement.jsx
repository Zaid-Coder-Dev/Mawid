import { rembourserPaiement } from "../../../store/slices/paiements_slice";
import { versPage } from "../conversionSessions";
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import PageTitle from "../../../components/titles";
import { StatusTag, DateBadge } from "../../../components/tags";
import { PrimaryButton, SecondaryButton, DangerButton } from "../../../components/buttons";
import { Tabs } from "../../../components/navigation";
import OngletSessions from "./OngletSessions";
import OngletParticipants from "./OngletParticipants";
import OngletInscriptions from "./OngletInscriptions";
import OngletEvaluations from "./OngletEvaluations";
import OngletStatistiques from "./OngletStatistiques";
import OngletInfos from "./OngletInfos";
import OngletApercu from "./OngletApercu";
import EvenementPopups from "./EvenementPopups";
import { Popup } from "../../../components/popups";
import { cancelEvent, deleteEvent, updateEvent } from "../../../store/slices/evenements_slice";
import "./GererEvenement.css";

const val = (v) => (v ?? "") !== "" ? v : "—";

export default function GererEvenement() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const evenements = useSelector((state) => state.evenements);
  const sessionsStore = useSelector((state) => state.sessions);
  const intervenants = useSelector((state) => state.intervenants);
  const utilisateur = useSelector((state) => state.auth.utilisateur);
  const allSessions = sessionsStore.map((s) => versPage(s, intervenants));
  const allInscriptions = useSelector((state) => state.inscriptions);
  const allPaiements = useSelector((state) => state.paiements);
  const allEvaluations = useSelector((state) => state.evaluations);

  const [onglet, setOnglet] = useState("apercu");
  const [popup, setPopup] = useState(null);
  const [form, setForm] = useState({});
  const [apercuImage, setApercuImage] = useState(null);
  const [fichierImage, setFichierImage] = useState(null);
  const [popupAnnuler, setPopupAnnuler] = useState(false);
  const [motif, setMotif] = useState("");
  const [popupSupprimer, setPopupSupprimer] = useState(false);

  const e = evenements.find(
    (x) => x.id === Number(id) && utilisateur && x.organisateurId === utilisateur.id
  );

  if (!e) {
    return (
      <>
        <PageTitle
          title="Événement introuvable"
          backTo={{ text: "Mes événements", to: "/organisateur/evenements" }}
        />
        <SecondaryButton
          text="Retour aux événements"
          onClick={() => navigate("/organisateur/evenements")}
        />
      </>
    );
  }

  const date = new Date(e.dateDebut);
  const sessions = allSessions.filter((s) => Number(s.evenementId) === Number(e.id));

  const estBrouillon = e.statut === "brouillon";

  let onglets = [
    { value: "apercu", label: "Résumé" },
    { value: "infos", label: "Modifier" },
    { value: "sessions", label: "Sessions" },
    { value: "participants", label: `Participants (${e.inscrits || 0})` },
    { value: "inscriptions", label: `Inscriptions (${e.inscrits || 0})` },
    { value: "evaluations", label: "Évaluations" },
    { value: "statistiques", label: "Statistiques" },
  ];

  // un brouillon n'a ni inscrits, ni avis, ni statistiques
  if (estBrouillon) {
    onglets = onglets.filter((o) => ["apercu", "infos", "sessions"].includes(o.value));
  }

  const ouvrir = (type) => {
    setApercuImage(null);
    setFichierImage(null);
    if (type === "base") {
      setForm({
        titre: e.titre || "",
        categorie: e.categorie || "",
        statut: e.statut || "brouillon",
        description: e.description || "",
      });
    }
    if (type === "date") {
      setForm({
        dateDebut: e.dateDebut || "",
        dateFin: e.dateFin || "",
        adresse: e.adresse || "",
        ville: e.ville || "",
        latitude: e.latitude || "",
        longitude: e.longitude || "",
      });
    }
    if (type === "prix") {
      setForm({
        prix: e.prix ?? 0,
        capaciteMax: e.capaciteMax ?? 0,
        validationManuelle: !!e.validationManuelle,
      });
    }
    setPopup(type);
  };

  const setChamp = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const choisirFichier = (ev) => {
    const file = ev.target.files[0];
    if (!file) return;
    setFichierImage(file);
    setApercuImage(URL.createObjectURL(file));
  };

  const enregistrer = () => {
    const updates =
      popup === "image"
        ? fichierImage
          ? { image: URL.createObjectURL(fichierImage) }
          : null
        : popup === "base"
        ? {
            titre: form.titre,
            categorie: form.categorie,
            statut: form.statut,
            description: form.description,
          }
        : popup === "date"
        ? {
            dateDebut: form.dateDebut,
            dateFin: form.dateFin,
            adresse: form.adresse,
            ville: form.ville,
            latitude: form.latitude,
            longitude: form.longitude,
          }
        : popup === "prix"
        ? {
            prix: Number(form.prix),
            capaciteMax: Number(form.capaciteMax),
            validationManuelle: form.validationManuelle,
          }
        : null;

    if (updates) dispatch(updateEvent({ eventId: e.id, updates }));
    setPopup(null);
    setFichierImage(null);
    setApercuImage(null);
  };

  return (
    <div className="detail_page">
      <PageTitle
        title={e.titre}
        subtitle={`${date.toLocaleDateString("fr-FR", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })} · ${val(e.adresse)} · ${val(e.prix)} MAD`}
        backTo={{ text: "Mes événements", to: "/organisateur/evenements" }}
      />

      <div className="detail_header">
        <DateBadge
          day={date.getDate()}
          month={date.toLocaleDateString("fr-FR", { month: "short" })}
          size={56}
        />
        <StatusTag status={e.statut} />
        <div className="detail_header_actions">
          {estBrouillon && (
            <>
              <SecondaryButton text="Supprimer le brouillon" onClick={() => setPopupSupprimer(true)} />
              <PrimaryButton
                text="Publier l'événement"
                onClick={() => dispatch(updateEvent({ eventId: e.id, updates: { statut: "publie" } }))}
              />
            </>
          )}
          {!estBrouillon && e.statut !== "annule" && e.statut !== "termine" && (
            <DangerButton text="Annuler l'événement" onClick={() => setPopupAnnuler(true)} />
          )}
        </div>
      </div>

      <Tabs items={onglets} value={onglet} onChange={setOnglet} />

      {onglet === "apercu" && (
        <OngletApercu
          evenement={e}
          sessions={sessions}
          inscriptions={allInscriptions}
          paiements={allPaiements}
          evaluations={allEvaluations}
          onOuvrirOnglet={setOnglet}
        />
      )}

      {onglet === "infos" && (
        <OngletInfos
          evenement={e}
          sessions={sessions}
          onEdit={ouvrir}
          onImage={() => ouvrir("image")}
          onSessions={() => setOnglet("sessions")}
        />
      )}

      {onglet === "sessions" && <OngletSessions eventId={e.id} />}
      {onglet === "participants" && <OngletParticipants eventId={e.id} />}
      {onglet === "inscriptions" && <OngletInscriptions eventId={e.id} />}
      {onglet === "evaluations" && <OngletEvaluations eventId={e.id} />}
      {onglet === "statistiques" && <OngletStatistiques eventId={e.id} />}

      {popupSupprimer && (
        <Popup
          title={`Supprimer « ${e.titre} » ?`}
          body="Ce brouillon et ses sessions seront supprimés définitivement."
          confirmLabel="Supprimer"
          tone="danger"
          onConfirm={() => {
            dispatch(deleteEvent(e.id));
            navigate("/organisateur/evenements");
          }}
          onCancel={() => setPopupSupprimer(false)}
        />
      )}

      <EvenementPopups
        evenement={e}
        popup={popup}
        form={form}
        setChamp={setChamp}
        apercuImage={apercuImage}
        choisirFichier={choisirFichier}
        onClose={() => setPopup(null)}
        onSave={enregistrer}
        popupAnnuler={popupAnnuler}
        motif={motif}
        setMotif={setMotif}
        onConfirmAnnulation={() => {
          dispatch(cancelEvent({ eventId: e.id, reason: motif }));
          for (let i = 0; i < allInscriptions.length; i++) {
            if (allInscriptions[i].evenementId === e.id) {
              dispatch(rembourserPaiement(allInscriptions[i].id));
            }
          }
          setPopupAnnuler(false);
          setMotif("");
        }}
        onCloseAnnulation={() => setPopupAnnuler(false)}
      />
    </div>
  );
}