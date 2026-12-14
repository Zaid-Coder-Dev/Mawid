import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import PageTitle from "../../../components/titles";
import { Card, KpiStrip } from "../../../components/cards";
import { StatusTag, DateBadge } from "../../../components/tags";
import { PrimaryButton, SecondaryButton, DangerButton } from "../../../components/buttons";
import { Tabs } from "../../../components/navigation";
import { Popup } from "../../../components/popups";
import DescriptionList from "../../../components/descriptions";
import { ProgressBar } from "../../../components/Diagram";
import DetailSession from "./DetailSession";
import DetailParticipants from "./DetailParticipants";
import DetailInscriptions from "./DetailInscriptions";
import DetailEvaluations from "./DetailEvaluations";
import DetailStatistiques from "./DetailStatistiques";
import {
  selectEvenements,
  cancelEvent,
} from "../../../store/slices/evenements_slice";
import "./Organisateur.css";

function DetailEvenement() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const evenements = useSelector(selectEvenements);

  const [onglet, setOnglet] = useState("apercu");
  const [popupAnnuler, setPopupAnnuler] = useState(false);
  const [motif, setMotif] = useState("");

  const evenement = evenements.find((e) => Number(e.id) === Number(id));

  if (!evenement) {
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

  const date = new Date(evenement.dateDebut);

  const onglets = [
    { value: "apercu", label: "Aperçu" },
    { value: "sessions", label: "Sessions" },
    { value: "participants", label: "Participants (" + evenement.inscrits + ")" },
    { value: "inscriptions", label: "Inscriptions (" + evenement.inscrits + ")" },
    { value: "evaluations", label: "Évaluations" },
    { value: "statistiques", label: "Statistiques" },
  ];

  function confirmerAnnulation() {
    dispatch(cancelEvent({ eventId: evenement.id, reason: motif }));
    setPopupAnnuler(false);
    setMotif("");
  }

  return (
    <div className="detail_page">
      <PageTitle
        title={evenement.titre}
        subtitle={
          date.toLocaleDateString("fr-FR", {
            day: "numeric", month: "long", year: "numeric",
          }) + " · " + evenement.adresse + " · " + evenement.prix + " MAD"
        }
        backTo={{ text: "Mes événements", to: "/organisateur/evenements" }}
      />

      <div className="detail_header">
        <DateBadge
          day={date.getDate()}
          month={date.toLocaleDateString("fr-FR", { month: "short" })}
          size={56}
        />
        <StatusTag status={evenement.statut} />
        <div className="detail_header_actions">
          <SecondaryButton
            text="Modifier"
            onClick={() => navigate("/organisateur/evenements/" + evenement.id + "/modifier")}
          />
          <DangerButton
            text="Annuler l'événement"
            onClick={() => setPopupAnnuler(true)}
          />
        </div>
      </div>

      <Tabs items={onglets} value={onglet} onChange={setOnglet} />

      {onglet === "apercu" && (
        <div className="detail_grid">
          <div className="detail_main">
            <KpiStrip
              items={[
                {
                  label: "Inscrits",
                  value: evenement.inscrits + " / " + evenement.capaciteMax,
                  hint: (evenement.capaciteMax - evenement.inscrits) + " places libres",
                },
                {
                  label: "Revenus",
                  value: evenement.inscrits * evenement.prix + " MAD",
                  hint: evenement.inscrits + " paiements reçus",
                },
                {
                  label: "Note moyenne",
                  value: "4,4 / 5",
                  hint: "19 avis",
                },
                {
                  label: "Liste d'attente",
                  value: "2",
                  hint: "personnes",
                },
              ]}
            />

            <Card title="Description">
              <p>{evenement.description}</p>
              <DescriptionList
                items={[
                  { label: "DATE", value: date.toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" }) },
                  { label: "LIEU", value: evenement.adresse },
                  { label: "CATÉGORIE", value: evenement.categorie },
                  { label: "PRIX", value: evenement.prix + " MAD" },
                  { label: "CAPACITÉ", value: evenement.capaciteMax + " places" },
                  { label: "INSCRIPTIONS", value: evenement.validationManuelle ? "Validation manuelle" : "Validation automatique" },
                ]}
              />
            </Card>
          </div>

          <div className="detail_side">
            <Card title="Remplissage">
              <ProgressBar
                value={Math.round((evenement.inscrits / evenement.capaciteMax) * 100)}
              />
              <p>
                {evenement.inscrits} places sur {evenement.capaciteMax} occupées
              </p>
              <PrimaryButton
                text="Voir les inscriptions"
                onClick={() => setOnglet("inscriptions")}
              />
            </Card>
          </div>
        </div>
      )}

      {onglet === "sessions" && <DetailSession eventId={evenement.id} />}
      {onglet === "participants" && <DetailParticipants eventId={evenement.id} />}
      {onglet === "inscriptions" && <DetailInscriptions eventId={evenement.id} />}
      {onglet === "evaluations" && <DetailEvaluations eventId={evenement.id} />}
      {onglet === "statistiques" && <DetailStatistiques eventId={evenement.id} />}

      {popupAnnuler && (
        <Popup
          title={"Annuler « " + evenement.titre + " » ?"}
          body={"Les participants et la liste d'attente seront prévenus par e-mail, et les paiements seront remboursés. Cette action est définitive."}
          textArea={true}
          textAreaLabel="Motif (envoyé aux participants) *"
          textAreaValue={motif}
          onTextAreaChange={(e) => setMotif(e.target.value)}
          confirmLabel="Annuler l'événement"
          tone="danger"
          onConfirm={confirmerAnnulation}
          onCancel={() => setPopupAnnuler(false)}
        />
      )}
    </div>
  );
}

export default DetailEvenement;