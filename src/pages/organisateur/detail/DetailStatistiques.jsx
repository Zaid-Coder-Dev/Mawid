import { useSelector } from "react-redux";
import { Card, KpiStrip } from "../../../components/cards";
import { BarGraph, ProgressBar } from "../../../components/Diagram";
import {
  selectEvenements,
  selectInscriptions,
  selectEvaluations,
} from "../../../store/slices/evenements_slice";
import "./Organisateur.css";

function DetailStatistiques(props) {
  const evenements = useSelector(selectEvenements);
  const allInscriptions = useSelector(selectInscriptions);
  const allEvaluations = useSelector(selectEvaluations);

  const event = evenements.find((e) => Number(e.id) === Number(props.eventId));
  const inscriptions = allInscriptions.filter((i) => Number(i.evenementId) === Number(props.eventId));
  const evaluations = allEvaluations.filter((e) => Number(e.evenementId) === Number(props.eventId));

  const capaciteMax = event ? event.capaciteMax : 30;
  const nbInscrits = inscriptions.filter((i) => i.statut === "confirmee").length;
  const tauxRemplissage = Math.round((nbInscrits / capaciteMax) * 100);

  const nbPresents = inscriptions.filter((i) => i.presence === "present").length;
  const tauxPresence = nbInscrits > 0 ? Math.round((nbPresents / nbInscrits) * 100) : 0;

  const revenus = nbInscrits * (event ? event.prix : 0);

  let noteMoyenne = "0,0";
  if (evaluations.length > 0) {
    let somme = 0;
    for (let i = 0; i < evaluations.length; i++) somme += evaluations[i].note;
    noteMoyenne = (somme / evaluations.length).toFixed(1).replace(".", ",");
  }

  const dataInscriptionsSemaine = [
    { label: "S1", value: Math.max(1, Math.floor(inscriptions.length * 0.1)) },
    { label: "S2", value: Math.max(2, Math.floor(inscriptions.length * 0.15)) },
    { label: "S3", value: Math.max(3, Math.floor(inscriptions.length * 0.2)) },
    { label: "S4", value: Math.max(4, Math.floor(inscriptions.length * 0.25)) },
    { label: "S5", value: Math.max(5, Math.floor(inscriptions.length * 0.3)) },
  ];

  const payes = inscriptions.filter((i) => i.statut === "confirmee").length;
  const attente = inscriptions.filter((i) => i.statut === "enattente").length;
  const refuses = inscriptions.filter((i) => i.statut === "refuse").length;
  const max = Math.max(payes, attente, refuses, 1);

  return (
    <div className="detail_stats">
      <KpiStrip
        items={[
          { label: "Taux de remplissage", value: tauxRemplissage + " %", hint: nbInscrits + " sur " + capaciteMax },
          { label: "Taux de présence", value: tauxPresence + " %", hint: nbPresents + " sur " + nbInscrits + " attendus" },
          { label: "Revenus", value: revenus + " MAD", hint: "encaissés" },
          { label: "Satisfaction", value: noteMoyenne + " / 5", hint: evaluations.length + " avis" },
        ]}
      />

      <div className="detail_stats_grid">
        <Card title="Inscriptions par semaine">
          <BarGraph data={dataInscriptionsSemaine} />
        </Card>

        <Card title="Paiements">
          <div className="detail_stats_line">
            <span>Payés</span><span>{payes}</span>
          </div>
          <ProgressBar value={Math.round((payes / max) * 100)} />
          <div className="detail_stats_line">
            <span>En attente</span><span>{attente}</span>
          </div>
          <ProgressBar value={Math.round((attente / max) * 100)} />
          <div className="detail_stats_line">
            <span>Refusés</span><span>{refuses}</span>
          </div>
          <ProgressBar value={Math.round((refuses / max) * 100)} />
        </Card>
      </div>
    </div>
  );
}

export default DetailStatistiques;