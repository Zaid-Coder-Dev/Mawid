import { useState } from "react";
import { useSelector } from "react-redux";
import { Card, KpiStrip } from "../../../components/cards";
import { Avatar } from "../../../components/tags";
import { FilterPills } from "../../../components/navigation";
import { ProgressBar } from "../../../components/Diagram";
import { EmptyState } from "../../../components/messages";
import {
  selectEvaluations,
  selectUtilisateurs,
} from "../../../store/slices/evenements_slice";
import "./Organisateur.css";

function DetailEvaluations(props) {
  const allEvaluations = useSelector(selectEvaluations);
  const allUtilisateurs = useSelector(selectUtilisateurs);
  const [filtre, setFiltre] = useState("tous");

  const evaluations = allEvaluations
    .filter((e) => Number(e.evenementId) === Number(props.eventId))
    .map((e) => {
      const u = allUtilisateurs.find((x) => Number(x.id) === Number(e.participantId));
      return { ...e, prenom: u ? u.prenom : "Inconnu", nom: u ? u.nom : "" };
    });

  const total = evaluations.length;
  let somme = 0;
  for (let i = 0; i < evaluations.length; i++) somme += evaluations[i].note;
  const moyenne = total > 0 ? (somme / total).toFixed(1).replace(".", ",") : "0,0";

  const filtres = [
    { value: "tous", label: "Tous" },
    { value: "5", label: "5 étoiles" },
    { value: "4moins", label: "4 et moins" },
  ];

  let affichees = evaluations;
  if (filtre === "5") affichees = evaluations.filter((e) => e.note === 5);
  if (filtre === "4moins") affichees = evaluations.filter((e) => e.note <= 4);

  const repartition = [5, 4, 3, 2, 1].map((n) => ({
    etoiles: n,
    count: evaluations.filter((e) => e.note === n).length,
  }));

  return (
    <div className="detail_eval">
      <KpiStrip
        items={[
          { label: "Note moyenne", value: moyenne + " / 5", hint: "sur " + total + " avis" },
          { label: "Taux de réponse", value: total > 0 ? Math.round((total / 30) * 100) + " %" : "0 %", hint: total + " sur 30 présents" },
          { label: "Recommandent", value: total > 0 ? Math.round((evaluations.filter((e) => e.note >= 4).length / total) * 100) + " %" : "0 %", hint: "4 étoiles et plus" },
        ]}
      />

      <div className="detail_eval_grid">
        <Card title="Répartition des notes">
          {repartition.map((r) => (
            <div className="detail_eval_row" key={r.etoiles}>
              <span>{r.etoiles} étoiles</span>
              <ProgressBar value={total > 0 ? Math.round((r.count / total) * 100) : 0} />
              <span>{r.count}</span>
            </div>
          ))}
        </Card>

        <Card title="Commentaires">
          <FilterPills items={filtres} value={filtre} onChange={setFiltre} />
          {affichees.length === 0 ? (
            <EmptyState title="Aucun avis" text="Aucun avis pour le moment." />
          ) : (
            affichees.map((e) => (
              <div className="detail_eval_item" key={e.id}>
                <Avatar initials={e.prenom[0] + e.nom[0]} size={36} />
                <div>
                  <div>{e.prenom + " " + e.nom}</div>
                  <div>{"★".repeat(e.note) + "☆".repeat(5 - e.note)}</div>
                  <p>{e.commentaire || "Aucun commentaire laissé."}</p>
                </div>
              </div>
            ))
          )}
        </Card>
      </div>
    </div>
  );
}

export default DetailEvaluations;