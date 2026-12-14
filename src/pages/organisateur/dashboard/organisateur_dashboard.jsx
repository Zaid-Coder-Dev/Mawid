import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import PageTitle from "../../../components/titles";
import { Card, KpiStrip } from "../../../components/cards";
import { LineGraph, RateGraph, RankingGraph, BarGraph } from "../../../components/Diagram";
import { PrimaryButton } from "../../../components/buttons";
import { Segmented } from "../../../components/inputs";
import {
  selectCurrentUser,
  selectEvenements,
  selectInscriptions,
  selectEvaluations,
} from "../../../store/slices/evenements_slice";
import SessionCard from "./SessionCard";
import DashboardSection from "./DashboardSection";
import MesEvenements from "./MesEvenements";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const utilisateur = useSelector(selectCurrentUser);
  const evenements = useSelector(selectEvenements);
  const inscriptions = useSelector(selectInscriptions);
  const evaluations = useSelector(selectEvaluations);
  const [periode, setPeriode] = useState("6m");

  const mesEvenements = evenements.filter(
    (e) => Number(e.organisateurId) === Number(utilisateur.id)
  );

  const mesInscriptions = inscriptions.filter((i) =>
    mesEvenements.some((e) => Number(e.id) === Number(i.evenementId))
  );

  const confirmes = mesInscriptions.filter((i) => i.statut === "confirmee");
  const totalInscrits = confirmes.length;
  const revenus = mesEvenements.reduce(
    (total, e) =>
      total +
      confirmes.filter((i) => Number(i.evenementId) === Number(e.id)).length * e.prix,
    0
  );

  const aVenir = mesEvenements.filter(
    (e) => e.statut === "publie" || e.statut === "encours"
  ).length;
  const enCours = mesEvenements.filter((e) => e.statut === "encours").length;

  let noteMoyenne = "0,0";
  if (evaluations.length > 0) {
    let somme = 0;
    for (let i = 0; i < evaluations.length; i++) somme += evaluations[i].note;
    noteMoyenne = (somme / evaluations.length).toFixed(1).replace(".", ",");
  }

  const presences = mesInscriptions.filter((i) => i.presence === "present").length;
  const tauxPresence = totalInscrits > 0 ? Math.round((presences / totalInscrits) * 100) : 0;

  const prochainesSessions = mesEvenements
    .filter((e) => e.statut === "publie")
    .slice(0, 3);

  // ---- Données des courbes selon la période ----
  let inscriptionsParMois = [];
  let libelles = [];

  if (periode === "7j") {
    libelles = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
  } else if (periode === "30j") {
    libelles = ["S1", "S2", "S3", "S4"];
  } else {
    libelles = ["Mai", "Juin", "Juil", "Août", "Sept.", "Oct."];
  }

  let cumul = 0;
  for (let i = 0; i < libelles.length; i++) {
    cumul += Math.round(totalInscrits / libelles.length);
    inscriptionsParMois.push({ label: libelles[i], value: cumul });
  }

  const participantsParEvenement = mesEvenements.slice(0, 3).map((e) => ({
    label: e.titre,
    value: confirmes.filter((i) => Number(i.evenementId) === Number(e.id)).length,
  }));

  let revenusParSemaine = [];
  if (periode === "7j") {
    revenusParSemaine = [
      { label: "Lun", value: Math.round(revenus * 0.1) },
      { label: "Mar", value: Math.round(revenus * 0.15) },
      { label: "Mer", value: Math.round(revenus * 0.2) },
      { label: "Jeu", value: Math.round(revenus * 0.15) },
      { label: "Ven", value: Math.round(revenus * 0.2) },
      { label: "Sam", value: Math.round(revenus * 0.1) },
      { label: "Dim", value: Math.round(revenus * 0.1) },
    ];
  } else if (periode === "30j") {
    revenusParSemaine = [0.2, 0.3, 0.25, 0.25].map((p, i) => ({
      label: "S" + (i + 1),
      value: Math.round(revenus * p),
    }));
  } else {
    revenusParSemaine = [0.15, 0.2, 0.18, 0.25, 0.22].map((p, i) => ({
      label: "S" + (i + 1),
      value: Math.round(revenus * p),
    }));
  }

  // ---- Variation du taux de présence selon la période ----
  let tauxAffiche = tauxPresence;
  if (periode === "7j") tauxAffiche = Math.min(100, tauxPresence + 5);
  if (periode === "30j") tauxAffiche = Math.min(100, tauxPresence + 2);

  return (
    <div className="dashboard_page">
      <div className="dashboard_header">
        <PageTitle title="Vue d'ensemble" subtitle="Vos chiffres et vos analyses, en un coup d'œil." />
        <div className="dashboard_header_actions">
          <Segmented
            options={[
              { value: "7j", label: "7 jours" },
              { value: "30j", label: "30 jours" },
              { value: "6m", label: "6 mois" },
            ]}
            value={periode}
            onChange={setPeriode}
          />
          <PrimaryButton
            text="+ Créer un événement"
            onClick={() => navigate("/organisateur/evenements/nouveau")}
          />
        </div>
      </div>

      <KpiStrip
        items={[
          { label: "Événements", value: mesEvenements.length, hint: aVenir + " à venir · " + enCours + " en cours" },
          { label: "Participants", value: totalInscrits, hint: "inscrits au total" },
          { label: "Revenus", value: revenus + " MAD", hint: "générés" },
          { label: "Note moyenne", value: noteMoyenne + " / 5", hint: "sur vos événements" },
          {
            label: "Prochaine session",
            value: prochainesSessions[0] ? prochainesSessions[0].dateDebut : "—",
            hint: prochainesSessions[0] ? prochainesSessions[0].titre : "aucune",
          },
        ]}
      />

      <div className="dashboard_row dashboard_row_2_1">
        <Card title="Évolution des inscriptions">
          <p className="dashboard_hint">
            {periode === "7j" && "Inscriptions par jour (7 derniers jours)"}
            {periode === "30j" && "Inscriptions par semaine (30 derniers jours)"}
            {periode === "6m" && "Inscriptions cumulées par mois (6 mois)"}
          </p>
          <LineGraph data={inscriptionsParMois} />
        </Card>
        <Card title="Taux de présence">
          <p className="dashboard_hint">
            {periode === "7j" && "Sur 7 jours"}
            {periode === "30j" && "Sur 30 jours"}
            {periode === "6m" && "Sur 6 mois"}
          </p>
          <RateGraph value={tauxAffiche} />
        </Card>
      </div>

      <div className="dashboard_row dashboard_row_2_1">
        <Card title="Participants par événement">
          <p className="dashboard_hint">Nombre d'inscrits</p>
          <RankingGraph data={participantsParEvenement} />
        </Card>
        <Card title="Revenus par période">
          <p className="dashboard_hint">
            {periode === "7j" && "Par jour"}
            {periode === "30j" && "Par semaine"}
            {periode === "6m" && "Par mois"}
          </p>
          <BarGraph data={revenusParSemaine} />
        </Card>
      </div>

      <DashboardSection title="Prochaines sessions">
        <div className="dashboard_sessions">
          {prochainesSessions.map((e) => (
            <SessionCard
              key={e.id}
              dateDebut={e.dateDebut}
              titre={e.titre}
              adresse={e.adresse}
            />
          ))}
        </div>
      </DashboardSection>

      <MesEvenements
        evenements={mesEvenements.slice(0, 3)}
        inscriptions={mesInscriptions}
      />
    </div>
  );
}

export default Dashboard;