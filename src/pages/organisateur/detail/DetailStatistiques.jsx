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

  const event = evenements.find(
    (e) => Number(e.id) === Number(props.eventId)
  );
  const inscriptions = allInscriptions.filter(
    (i) => Number(i.evenementId) === Number(props.eventId)
  );
  const evaluations = allEvaluations.filter(
    (e) => Number(e.evenementId) === Number(props.eventId)
  );

  const capaciteMax = event ? event.capaciteMax : 30;
  const nbInscrits = inscriptions.filter(
    (i) => i.statut === "confirmee"
  ).length;
  const tauxRemplissage =
    capaciteMax > 0 ? Math.round((nbInscrits / capaciteMax) * 100) : 0;

  const nbPresents = inscriptions.filter(
    (i) => i.presence === "present"
  ).length;
  const tauxPresence =
    nbInscrits > 0 ? Math.round((nbPresents / nbInscrits) * 100) : 0;

  const revenus = nbInscrits * (event ? event.prix : 0);

  let noteMoyenne = "0,0";
  if (evaluations.length > 0) {
    let somme = 0;
    let count = 0;
    for (let i = 0; i < evaluations.length; i++) {
      const n = Number(evaluations[i].note);
      if (!isNaN(n)) {
        somme += n;
        count++;
      }
    }
    if (count > 0) {
      noteMoyenne = (somme / count).toFixed(1).replace(".", ",");
    }
  }

  // ✅ Diagramme : une barre par semaine réelle, 0 si semaine vide
  const dataInscriptionsSemaine = groupByWeek(inscriptions);

  const payes = inscriptions.filter(
    (i) => i.statut === "confirmee"
  ).length;
  const attente = inscriptions.filter(
    (i) => i.statut === "enattente"
  ).length;
  const refuses = inscriptions.filter(
    (i) => i.statut === "refuse"
  ).length;
  const max = Math.max(payes, attente, refuses, 1);

  return (
    <div className="detail_stats">
      <KpiStrip
        items={[
          {
            label: "Taux de remplissage",
            value: tauxRemplissage + " %",
            hint: nbInscrits + " sur " + capaciteMax,
          },
          {
            label: "Taux de présence",
            value: tauxPresence + " %",
            hint: nbPresents + " sur " + nbInscrits + " attendus",
          },
          {
            label: "Revenus",
            value: revenus + " MAD",
            hint: "encaissés",
          },
          {
            label: "Satisfaction",
            value: noteMoyenne + " / 5",
            hint: evaluations.length + " avis",
          },
        ]}
      />

      <div className="detail_stats_grid">
        <Card title="Inscriptions par semaine">
          {dataInscriptionsSemaine.length === 0 ? (
            <div className="detail_stats_vide">Aucune inscription.</div>
          ) : (
            <BarGraph data={dataInscriptionsSemaine} />
          )}
        </Card>

        <Card title="Paiements">
          <div className="detail_stats_line">
            <span>Payés</span>
            <span>{payes}</span>
          </div>
          <ProgressBar value={Math.round((payes / max) * 100)} />

          <div className="detail_stats_line">
            <span>En attente</span>
            <span>{attente}</span>
          </div>
          <ProgressBar value={Math.round((attente / max) * 100)} />

          <div className="detail_stats_line">
            <span>Refusés</span>
            <span>{refuses}</span>
          </div>
          <ProgressBar value={Math.round((refuses / max) * 100)} />
        </Card>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   Groupe les inscriptions par semaine réelle.
   - Une entrée par semaine entre la première et la dernière
     semaine avec inscription.
   - Les semaines sans inscription ont value: 0.
   --------------------------------------------------------- */
function groupByWeek(inscriptions) {
  if (!inscriptions || inscriptions.length === 0) return [];

  const dates = [];
  inscriptions.forEach((i) => {
    if (!i.dateInscription) return;
    const d = new Date(i.dateInscription);
    if (isNaN(d.getTime())) return;
    dates.push(d);
  });

  if (dates.length === 0) return [];

  const lundiMin = lundiDe(dates[0]);
  let lundiMax = lundiDe(dates[0]);
  dates.forEach((d) => {
    const l = lundiDe(d);
    if (l < lundiMin) lundiMin.setTime(l.getTime());
    if (l > lundiMax) lundiMax.setTime(l.getTime());
  });

  const compteur = {};
  dates.forEach((d) => {
    const cle = isoJour(lundiDe(d));
    compteur[cle] = (compteur[cle] || 0) + 1;
  });

  const resultat = [];
  const courant = new Date(lundiMin);
  while (courant <= lundiMax) {
    const cle = isoJour(courant);
    resultat.push({
      label: labelSemaine(courant),
      value: compteur[cle] || 0,
    });
    courant.setDate(courant.getDate() + 7);
  }

  return resultat;
}

function lundiDe(date) {
  const d = new Date(date);
  const jour = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - jour);
  d.setHours(0, 0, 0, 0);
  return d;
}

function isoJour(date) {
  return date.toISOString().slice(0, 10);
}

function labelSemaine(lundi) {
  return lundi.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "short",
  });
}

export default DetailStatistiques;