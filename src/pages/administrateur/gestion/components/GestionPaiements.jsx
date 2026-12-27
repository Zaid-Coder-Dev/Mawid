import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { KpiStrip } from "../../../../components/cards";
import { SearchInput } from "../../../../components/inputs";
import { FilterPills, Pagination } from "../../../../components/navigation";
import { StatusTag } from "../../../../components/tags";
import { SecondaryButton } from "../../../../components/buttons";
import { Popup } from "../../../../components/popups";
import { Toast } from "../../../../components/messages";
import { rembourserPaiement } from "../../../../store/slices/paiements_slice";
import "./GestionPaiements.css";

function GestionPaiements() {
  const dispatch = useDispatch();
  const paiements = useSelector((state) => state.paiements);
  const inscriptions = useSelector((state) => state.inscriptions);
  const utilisateurs = useSelector((state) => state.auth.utilisateurs);
  const evenements = useSelector((state) => state.evenements);

  const [statut, setStatut] = useState("tous");
  const [recherche, setRecherche] = useState("");
  const [page, setPage] = useState(1);
  const [aRembourser, setARembourser] = useState(null);
  const [message, setMessage] = useState("");

  const acceptes = paiements.filter((item) => item.statut === "accepte");
  const enAttente = paiements.filter((item) => item.statut === "enattente");
  const refuses = paiements.filter((item) => item.statut === "refuse");
  const rembourses = paiements.filter((item) => item.statut === "rembourse");

  let encaisse = 0;
  for (let i = 0; i < acceptes.length; i++) {
    encaisse = encaisse + acceptes[i].montant;
  }

  const kpis = [
    { label: "Encaissé", value: encaisse.toLocaleString("fr-FR") + " MAD", hint: "paiements acceptés" },
    { label: "En attente", value: enAttente.length, hint: "à confirmer" },
    { label: "Refusés", value: refuses.length, hint: "à surveiller" },
    { label: "Remboursés", value: rembourses.length, hint: "paiements remboursés" },
  ];

  const filtres = [
    { value: "tous", label: "Tous " + paiements.length },
    { value: "accepte", label: "Accepté" },
    { value: "enattente", label: "En attente" },
    { value: "refuse", label: "Refusé" },
    { value: "rembourse", label: "Remboursé" },
  ];

  const lignes = [];
  for (let i = 0; i < paiements.length; i++) {
    const paiement = paiements[i];
    const inscription = inscriptions.find((item) => item.id === paiement.inscriptionId);
    const participant = utilisateurs.find((item) => item.id === inscription.participantId);
    const evenement = evenements.find((item) => item.id === inscription.evenementId);
    lignes.push({
      id: paiement.id,
      inscriptionId: inscription.id,
      nom: participant.prenom + " " + participant.nom,
      evenement: evenement.titre,
      numero: inscription.numeroReservation,
      mode: paiement.mode,
      date: paiement.date,
      montant: paiement.montant,
      statut: paiement.statut,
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
    dispatch(rembourserPaiement(aRembourser.inscriptionId));
    setARembourser(null);
    setMessage("Paiement remboursé");
  }

  return (
    <div className="gestion_paiements">
      <KpiStrip items={kpis} />

      <div className="gestion_paiements_bar">
        <FilterPills items={filtres} value={statut} onChange={changerStatut} />
        <div className="gestion_paiements_search">
          <SearchInput placeholder="Rechercher un paiement…" value={recherche} onChange={changerRecherche} />
        </div>
      </div>

      <div className="gestion_paiements_list">
        {visibles.map((item) => (
          <div key={item.id} className="gestion_paiements_row">
            <div className="gestion_paiements_info">
              <div className="gestion_paiements_name">{item.nom}</div>
              <div className="gestion_paiements_detail">{item.evenement + " · " + item.numero}</div>
            </div>
            <div className="gestion_paiements_mode">
              {item.mode + " · " + new Date(item.date).toLocaleDateString("fr-FR", { day: "2-digit", month: "short" })}
            </div>
            <div className="gestion_paiements_amount">{item.montant + " MAD"}</div>
            <div className="gestion_paiements_tag">
              <StatusTag status={item.statut} />
            </div>
            <div className="gestion_paiements_action">
              {item.statut === "accepte" ? (
                <SecondaryButton text="Rembourser" onClick={() => setARembourser(item)} />
              ) : null}
            </div>
          </div>
        ))}
      </div>

      <Pagination total={resultats.length} perPage={6} page={page} onPageChange={setPage} />

      {aRembourser && (
        <Popup
          title="Rembourser ce paiement ?"
          body={"Le paiement de " + aRembourser.montant + " MAD de " + aRembourser.nom + " pour « " + aRembourser.evenement + " » sera remboursé."}
          confirmLabel="Rembourser"
          onCancel={() => setARembourser(null)}
          onConfirm={confirmer}
        />
      )}

      {message && <Toast message={message} onClose={() => setMessage("")} />}
    </div>
  );
}

export default GestionPaiements;
