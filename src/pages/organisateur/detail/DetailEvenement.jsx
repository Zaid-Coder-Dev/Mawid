import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import PageTitle from "../../../components/titles";
import { StatusTag, DateBadge } from "../../../components/tags";
import { SecondaryButton, DangerButton } from "../../../components/buttons";
import { Tabs } from "../../../components/navigation";
import DetailSession from "./DetailSession";
import DetailParticipants from "./DetailParticipants";
import DetailInscriptions from "./DetailInscriptions";
import DetailEvaluations from "./DetailEvaluations";
import DetailStatistiques from "./DetailStatistiques";
import InfosTab from "./InfosTab";
import ApercuTab from "./ApercuTab";
import EvenementPopups from "./EvenementPopups";
import {
  selectEvenements,
  selectSessions,
  selectInscriptions,
  selectPaiements,
  selectEvaluations,
  cancelEvent,
  updateEvent,
} from "../../../store/slices/evenements_slice";
import "./Organisateur.css";

const val = (v) => (v ?? "") !== "" ? v : "—";

export default function DetailEvenement() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const evenements = useSelector(selectEvenements);
  const allSessions = useSelector(selectSessions);
  const allInscriptions = useSelector(selectInscriptions);
  const allPaiements = useSelector(selectPaiements);
  const allEvaluations = useSelector(selectEvaluations);

  const [onglet, setOnglet] = useState("apercu");
  const [popup, setPopup] = useState(null);
  const [form, setForm] = useState({});
  const [apercuImage, setApercuImage] = useState(null);
  const [fichierImage, setFichierImage] = useState(null);
  const [popupAnnuler, setPopupAnnuler] = useState(false);
  const [motif, setMotif] = useState("");

  const e = evenements.find((x) => Number(x.id) === Number(id));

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

  const onglets = [
    { value: "apercu", label: "Aperçu" },
    { value: "infos", label: "Informations" },
    { value: "sessions", label: "Sessions" },
    { value: "participants", label: `Participants (${e.inscrits || 0})` },
    { value: "inscriptions", label: `Inscriptions (${e.inscrits || 0})` },
    { value: "evaluations", label: "Évaluations" },
    { value: "statistiques", label: "Statistiques" },
  ];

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
          <SecondaryButton 
  text="Modifier" 
  onClick={() => navigate(`/organisateur/evenements/${e.id}/modifier`)} 
/>
          <DangerButton text="Annuler l'événement" onClick={() => setPopupAnnuler(true)} />
        </div>
      </div>

      <Tabs items={onglets} value={onglet} onChange={setOnglet} />

      {/* ✅ Aperçu distinct : KPI, revenus, inscriptions, sessions */}
      {onglet === "apercu" && (
        <ApercuTab
          evenement={e}
          sessions={sessions}
          inscriptions={allInscriptions}
          paiements={allPaiements}
          evaluations={allEvaluations}
          onOuvrirOnglet={setOnglet}
        />
      )}

      {/* ✅ Informations : fiche détaillée */}
      {onglet === "infos" && (
        <InfosTab
          evenement={e}
          sessions={sessions}
          onEdit={ouvrir}
          onImage={() => ouvrir("image")}
          onSessions={() => setOnglet("sessions")}
        />
      )}

      {onglet === "sessions" && <DetailSession eventId={e.id} />}
      {onglet === "participants" && <DetailParticipants eventId={e.id} />}
      {onglet === "inscriptions" && <DetailInscriptions eventId={e.id} />}
      {onglet === "evaluations" && <DetailEvaluations eventId={e.id} />}
      {onglet === "statistiques" && <DetailStatistiques eventId={e.id} />}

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
          setPopupAnnuler(false);
          setMotif("");
        }}
        onCloseAnnulation={() => setPopupAnnuler(false)}
      />
    </div>
  );
}