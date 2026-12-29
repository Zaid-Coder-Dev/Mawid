import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Card, KpiStrip } from "../../../../components/cards";
import { SearchInput } from "../../../../components/inputs";
import { FilterPills, Pagination } from "../../../../components/navigation";
import { Stars } from "../../../../components/tags";
import { SecondaryButton } from "../../../../components/buttons";
import { Popup } from "../../../../components/popups";
import { Toast } from "../../../../components/messages";
import { supprimerEvaluation } from "../../../../store/slices/evaluations_slice";
import "./GestionEvaluations.css";

function GestionEvaluations() {
  const dispatch = useDispatch();
  const evaluations = useSelector((state) => state.evaluations);
  const utilisateurs = useSelector((state) => state.auth.utilisateurs);
  const evenements = useSelector((state) => state.evenements);

  const [note, setNote] = useState("tous");
  const [recherche, setRecherche] = useState("");
  const [page, setPage] = useState(1);
  const [aSupprimer, setASupprimer] = useState(null);
  const [message, setMessage] = useState("");

  const cinq = evaluations.filter((item) => item.note === 5);
  const quatre = evaluations.filter((item) => item.note === 4);
  const troisEtMoins = evaluations.filter((item) => item.note <= 3);

  let total = 0;
  for (let i = 0; i < evaluations.length; i++) {
    total = total + evaluations[i].note;
  }
  const moyenne = evaluations.length > 0 ? (total / evaluations.length).toFixed(1).replace(".", ",") : "0";

  const kpis = [
    { label: "Note moyenne", value: moyenne + " / 5", hint: "sur " + evaluations.length + " avis" },
    { label: "5 étoiles", value: cinq.length, hint: "avis" },
    { label: "4 étoiles", value: quatre.length, hint: "avis" },
    { label: "3 étoiles et moins", value: troisEtMoins.length, hint: "à surveiller" },
  ];

  const filtres = [
    { value: "tous", label: "Tous " + evaluations.length },
    { value: "5", label: "5 étoiles" },
    { value: "4", label: "4 étoiles" },
    { value: "3", label: "3 étoiles et moins" },
  ];

  const cartes = [];
  for (let i = 0; i < evaluations.length; i++) {
    const evaluation = evaluations[i];
    const participant = utilisateurs.find((item) => item.id === evaluation.participantId);
    const evenement = evenements.find((item) => item.id === evaluation.evenementId);
    cartes.push({
      id: evaluation.id,
      nom: participant.prenom + " " + participant.nom,
      evenement: evenement.titre,
      note: evaluation.note,
      commentaire: evaluation.commentaire,
    });
  }

  const texte = recherche.toLowerCase();
  const resultats = cartes.filter(
    (item) =>
      (note === "tous" ||
        (note === "3" && item.note <= 3) ||
        (note !== "3" && item.note === Number(note))) &&
      item.evenement.toLowerCase().includes(texte)
  );
  const visibles = resultats.filter(
    (item, index) => index >= (page - 1) * 6 && index < page * 6
  );

  function changerNote(valeur) {
    setNote(valeur);
    setPage(1);
  }

  function changerRecherche(event) {
    setRecherche(event.target.value);
    setPage(1);
  }

  function confirmer() {
    dispatch(supprimerEvaluation(aSupprimer.id));
    setASupprimer(null);
    setMessage("Avis supprimé");
  }

  return (
    <div className="gestion_evaluations">
      <KpiStrip items={kpis} />

      <div className="gestion_evaluations_bar">
        <FilterPills items={filtres} value={note} onChange={changerNote} />
        <div className="gestion_evaluations_search">
          <SearchInput placeholder="Rechercher un événement…" value={recherche} onChange={changerRecherche} />
        </div>
      </div>

      <div className="gestion_evaluations_grid">
        {visibles.map((item) => (
          <Card key={item.id}>
            <Stars value={item.note} size={14} />
            <div className="gestion_evaluations_event">{item.evenement}</div>
            <div className="gestion_evaluations_author">{item.nom}</div>
            <div className="gestion_evaluations_comment">{item.commentaire}</div>
            <SecondaryButton text="Supprimer" onClick={() => setASupprimer(item)} />
          </Card>
        ))}
      </div>

      <Pagination total={resultats.length} perPage={6} page={page} onPageChange={setPage} />

      {aSupprimer && (
        <Popup
          title="Supprimer cet avis ?"
          body={"L’avis de " + aSupprimer.nom + " sur « " + aSupprimer.evenement + " » sera supprimé définitivement."}
          confirmLabel="Supprimer"
          tone="danger"
          onCancel={() => setASupprimer(null)}
          onConfirm={confirmer}
        />
      )}

      {message && <Toast message={message} onClose={() => setMessage("")} />}
    </div>
  );
}

export default GestionEvaluations;
