import { useState } from "react";
import { changerInscrits } from "../../../../store/slices/evenements_slice";
import { useSelector, useDispatch } from "react-redux";
import { KpiStrip } from "../../../../components/cards";
import { SearchInput } from "../../../../components/inputs";
import { FilterPills, Pagination } from "../../../../components/navigation";
import { StatusTag } from "../../../../components/tags";
import { SecondaryButton } from "../../../../components/buttons";
import { Popup } from "../../../../components/popups";
import { Toast } from "../../../../components/messages";
import { annulerInscription } from "../../../../store/slices/inscriptions_slice";
import "./GestionInscriptions.css";

function GestionInscriptions() {
  const dispatch = useDispatch();
  const inscriptions = useSelector((state) => state.inscriptions);
  const utilisateurs = useSelector((state) => state.auth.utilisateurs);
  const evenements = useSelector((state) => state.evenements);

  const [statut, setStatut] = useState("tous");
  const [recherche, setRecherche] = useState("");
  const [page, setPage] = useState(1);
  const [aAnnuler, setAAnnuler] = useState(null);
  const [message, setMessage] = useState("");

  const confirmees = inscriptions.filter((item) => item.statut === "confirmee");
  const enAttente = inscriptions.filter((item) => item.statut === "enattente");
  const listeAttente = inscriptions.filter((item) => item.statut === "listeattente");
  const annulees = inscriptions.filter((item) => item.statut === "annule");

  const kpis = [
    { label: "Confirmées", value: confirmees.length, hint: "inscriptions" },
    { label: "En attente", value: enAttente.length, hint: "paiement à régler" },
    { label: "Liste d’attente", value: listeAttente.length, hint: "personnes" },
    { label: "Annulées", value: annulees.length, hint: "inscriptions" },
  ];

  const filtres = [
    { value: "tous", label: "Tous " + inscriptions.length },
    { value: "confirmee", label: "Confirmée" },
    { value: "enattente", label: "En attente" },
    { value: "listeattente", label: "Liste d’attente" },
    { value: "refuse", label: "Refusée" },
    { value: "annule", label: "Annulée" },
  ];

  const lignes = [];
  for (let i = 0; i < inscriptions.length; i++) {
    const inscription = inscriptions[i];
    const participant = utilisateurs.find((item) => item.id === inscription.participantId);
    const evenement = evenements.find((item) => item.id === inscription.evenementId);
    lignes.push({
      id: inscription.id,
      nom: participant.prenom + " " + participant.nom,
      evenement: evenement.titre,
      numero: inscription.numeroReservation,
      date: inscription.dateInscription,
      statut: inscription.statut,
    });
  }

  const texte = recherche.toLowerCase();
  const resultats = lignes.filter(
    (item) =>
      (statut === "tous" || item.statut === statut) &&
      (item.nom.toLowerCase().includes(texte) ||
        item.evenement.toLowerCase().includes(texte) ||
        item.numero.toLowerCase().includes(texte))
  );
  const visibles = resultats.filter(
    (item, index) => index >= (page - 1) * 6 && index < page * 6
  );

  function changerStatut(valeur) {
    setStatut(valeur);
    setPage(1);
  }

  function changerRecherche(event) {
    setRecherche(event.target.value);
    setPage(1);
  }

  function confirmer() {
    dispatch(annulerInscription(aAnnuler.id));
    if (aAnnuler.statut === "confirmee") {
      const inscription = inscriptions.find((item) => item.id === aAnnuler.id);
      dispatch(changerInscrits({ id: inscription.evenementId, nombre: -1 }));
    }
    setAAnnuler(null);
    setMessage("Inscription annulée");
  }

  return (
    <div className="gestion_inscriptions">
      <KpiStrip items={kpis} />

      <div className="gestion_inscriptions_bar">
        <FilterPills items={filtres} value={statut} onChange={changerStatut} />
        <div className="gestion_inscriptions_search">
          <SearchInput placeholder="Rechercher une réservation…" value={recherche} onChange={changerRecherche} />
        </div>
      </div>

      <div className="gestion_inscriptions_list">
        {visibles.map((item) => (
          <div key={item.id} className="gestion_inscriptions_row">
            <div className="gestion_inscriptions_info">
              <div className="gestion_inscriptions_name">{item.nom}</div>
              <div className="gestion_inscriptions_detail">{item.evenement + " · " + item.numero}</div>
            </div>
            <div className="gestion_inscriptions_date">
              {"Inscrit le " + new Date(item.date).toLocaleDateString("fr-FR", { day: "2-digit", month: "short" })}
            </div>
            <div className="gestion_inscriptions_tag">
              <StatusTag status={item.statut} />
            </div>
            <div className="gestion_inscriptions_action">
              {item.statut === "confirmee" ? (
                <SecondaryButton text="Annuler" onClick={() => setAAnnuler(item)} />
              ) : null}
            </div>
          </div>
        ))}
      </div>

      <Pagination total={resultats.length} perPage={6} page={page} onPageChange={setPage} />

      {aAnnuler && (
        <Popup
          title={"Annuler l’inscription de " + aAnnuler.nom + " ?"}
          body={"Son inscription à « " + aAnnuler.evenement + " » (" + aAnnuler.numero + ") sera annulée."}
          confirmLabel="Annuler l’inscription"
          tone="danger"
          onCancel={() => setAAnnuler(null)}
          onConfirm={confirmer}
        />
      )}

      {message && <Toast message={message} onClose={() => setMessage("")} />}
    </div>
  );
}

export default GestionInscriptions;
