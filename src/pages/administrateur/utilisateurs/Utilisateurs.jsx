import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";
import AppShell from "../../../layouts/AppShell";
import PageTitle from "../../../components/titles";
import DescriptionList from "../../../components/descriptions";
import { Card } from "../../../components/cards";
import { SearchInput } from "../../../components/inputs";
import { FilterPills, Pagination } from "../../../components/navigation";
import { Avatar, Chip, StatusTag } from "../../../components/tags";
import { SecondaryButton } from "../../../components/buttons";
import { Popup } from "../../../components/popups";
import { Toast } from "../../../components/messages";
import { suspendreUtilisateur, reactiverUtilisateur } from "../../../store/slices/auth_slice";
import "./Utilisateurs.css";

const roles = {
  participant: "Participant",
  organisateur: "Organisateur",
  administrateur: "Administrateur",
};

function Utilisateurs() {
  const dispatch = useDispatch();
  const utilisateurs = useSelector((state) => state.auth.utilisateurs);
  const evenements = useSelector((state) => state.evenements);
  const inscriptions = useSelector((state) => state.inscriptions);
  const paiements = useSelector((state) => state.paiements);
  const evaluations = useSelector((state) => state.evaluations);

  const [params] = useSearchParams();
  const roleInitial = params.get("role") || "tous";
  const initiaux = utilisateurs.filter((item) => roleInitial === "tous" || item.role === roleInitial);
  const demande = utilisateurs.find((item) => item.id === Number(params.get("utilisateur")));
  const premier = demande || initiaux[0];
  let position = 0;
  for (let i = 0; i < initiaux.length; i++) {
    if (initiaux[i].id === premier.id) {
      position = i;
    }
  }

  const [role, setRole] = useState(roleInitial);
  const [recherche, setRecherche] = useState("");
  const [page, setPage] = useState((position - (position % 7)) / 7 + 1);
  const [choisi, setChoisi] = useState(premier.id);
  const [ouvert, setOuvert] = useState(false);
  const [message, setMessage] = useState("");

  const participants = utilisateurs.filter((item) => item.role === "participant");
  const organisateurs = utilisateurs.filter((item) => item.role === "organisateur");
  const administrateurs = utilisateurs.filter((item) => item.role === "administrateur");

  const filtres = [
    { value: "tous", label: "Tous " + utilisateurs.length },
    { value: "participant", label: "Participants " + participants.length },
    { value: "organisateur", label: "Organisateurs " + organisateurs.length },
    { value: "administrateur", label: "Administrateurs " + administrateurs.length },
  ];

  const texte = recherche.toLowerCase();
  const resultats = utilisateurs.filter(
    (item) =>
      (role === "tous" || item.role === role) &&
      (item.prenom + " " + item.nom).toLowerCase().includes(texte)
  );
  const visibles = resultats.filter(
    (item, index) => index >= (page - 1) * 7 && index < page * 7
  );

  const utilisateur = utilisateurs.find((item) => item.id === choisi);
  const inscriptionsUtilisateur = inscriptions.filter((item) => item.participantId === utilisateur.id);
  const evaluationsUtilisateur = evaluations.filter((item) => item.participantId === utilisateur.id);

  let montant = 0;
  const activites = [];
  for (let i = 0; i < inscriptionsUtilisateur.length; i++) {
    const inscription = inscriptionsUtilisateur[i];
    const evenement = evenements.find((item) => item.id === inscription.evenementId);
    activites.push({
      key: "inscription" + inscription.id,
      texte: "Inscription à " + evenement.titre,
      date: inscription.dateInscription,
    });
    const paiement = paiements.find((item) => item.inscriptionId === inscription.id);
    if (paiement && paiement.statut === "accepte") {
      montant = montant + paiement.montant;
      activites.push({
        key: "paiement" + paiement.id,
        texte: "Paiement de " + paiement.montant + " MAD accepté",
        date: paiement.date,
      });
    }
  }
  activites.sort((a, b) => (a.date < b.date ? 1 : -1));
  for (let i = 0; i < evaluationsUtilisateur.length; i++) {
    const evaluation = evaluationsUtilisateur[i];
    const evenement = evenements.find((item) => item.id === evaluation.evenementId);
    activites.push({
      key: "evaluation" + evaluation.id,
      texte: "Évaluation " + evaluation.note + " / 5 : " + evenement.titre,
      date: "",
    });
  }
  const recentes = activites.filter((item, index) => index < 3);

  const infos = [
    {
      label: "Inscrit le",
      value: new Date(utilisateur.dateInscription).toLocaleDateString("fr-FR", { day: "numeric", month: "short" }),
    },
    { label: "Inscriptions", value: inscriptionsUtilisateur.length },
    { label: "Paiements", value: montant + " MAD" },
    { label: "Évaluations", value: evaluationsUtilisateur.length },
  ];

  function changerRole(valeur) {
    setRole(valeur);
    setPage(1);
  }

  function changerRecherche(event) {
    setRecherche(event.target.value);
    setPage(1);
  }

  function suspendre() {
    dispatch(suspendreUtilisateur(utilisateur.id));
    setOuvert(false);
    setMessage("Compte suspendu");
  }

  function reactiver() {
    dispatch(reactiverUtilisateur(utilisateur.id));
    setMessage("Compte réactivé");
  }

  return (
    <AppShell>
      <div className="utilisateurs">
        <div className="utilisateurs_head">
          <PageTitle title="Utilisateurs" subtitle={utilisateurs.length + " comptes sur la plateforme"} />
          <div className="utilisateurs_search">
            <SearchInput placeholder="Rechercher un utilisateur…" value={recherche} onChange={changerRecherche} />
          </div>
        </div>

        <FilterPills items={filtres} value={role} onChange={changerRole} />

        <div className="utilisateurs_grid">
          <Card>
            {visibles.map((item) => (
              <div
                key={item.id}
                className={item.id === choisi ? "utilisateurs_row utilisateurs_row_on" : "utilisateurs_row"}
                onClick={() => setChoisi(item.id)}
              >
                <Avatar initials={item.prenom[0] + item.nom[0]} />
                <div className="utilisateurs_row_info">
                  <div className="utilisateurs_row_name">{item.prenom + " " + item.nom}</div>
                  <div className="utilisateurs_row_role">{roles[item.role]}</div>
                </div>
                <StatusTag status={item.statut} />
              </div>
            ))}
            <Pagination total={resultats.length} perPage={7} page={page} onPageChange={setPage} />
          </Card>

          <Card>
            <div className="utilisateurs_detail_head">
              <Avatar initials={utilisateur.prenom[0] + utilisateur.nom[0]} size={72} />
              <div className="utilisateurs_detail_info">
                <h2 className="utilisateurs_detail_name">{utilisateur.prenom + " " + utilisateur.nom}</h2>
                <div className="utilisateurs_detail_email">{utilisateur.email}</div>
                <div className="utilisateurs_detail_tags">
                  <Chip text={roles[utilisateur.role]} />
                  <StatusTag status={utilisateur.statut} />
                </div>
              </div>
              {utilisateur.statut === "actif" ? (
                <SecondaryButton text="Suspendre" onClick={() => setOuvert(true)} />
              ) : (
                <SecondaryButton text="Réactiver" onClick={reactiver} />
              )}
            </div>

            <DescriptionList items={infos} />

            <h3 className="utilisateurs_activite_title">Activité récente</h3>
            {recentes.map((item) => (
              <div key={item.key} className="utilisateurs_activite">
                <div className="utilisateurs_activite_text">{item.texte}</div>
                {item.date ? (
                  <div className="utilisateurs_activite_date">
                    {new Date(item.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long" })}
                  </div>
                ) : null}
              </div>
            ))}
          </Card>
        </div>
      </div>

      {ouvert && (
        <Popup
          title={"Suspendre " + utilisateur.prenom + " " + utilisateur.nom + " ?"}
          body="Cet utilisateur ne pourra plus se connecter tant que son compte est suspendu. Vous pourrez le réactiver à tout moment."
          confirmLabel="Suspendre"
          tone="danger"
          onCancel={() => setOuvert(false)}
          onConfirm={suspendre}
        />
      )}

      {message && <Toast message={message} onClose={() => setMessage("")} />}
    </AppShell>
  );
}

export default Utilisateurs;
