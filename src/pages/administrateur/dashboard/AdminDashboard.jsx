import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import AppShell from "../../../layouts/AppShell";
import PageTitle from "../../../components/titles";
import { Card, KpiStrip } from "../../../components/cards";
import { Avatar, Chip, StatusTag } from "../../../components/tags";
import { LineGraph, DonutGraph, RankingGraph, BarGraph } from "../../../components/Diagram";
import "./AdminDashboard.css";

const roles = {
  participant: "Participant",
  organisateur: "Organisateur",
  administrateur: "Administrateur",
};

function AdminDashboard() {
  const utilisateurs = useSelector((state) => state.auth.utilisateurs);
  const evenements = useSelector((state) => state.evenements);
  const inscriptions = useSelector((state) => state.inscriptions);
  const paiements = useSelector((state) => state.paiements);
  const evaluations = useSelector((state) => state.evaluations);

  const participants = utilisateurs.filter((item) => item.role === "participant");
  const organisateurs = utilisateurs.filter((item) => item.role === "organisateur");
  const administrateurs = utilisateurs.filter((item) => item.role === "administrateur");
  const organisateursActifs = organisateurs.filter((item) => item.statut === "actif");
  const evenementsAVenir = evenements.filter((item) => item.statut === "publie" || item.statut === "complet");
  const paiementsAcceptes = paiements.filter((item) => item.statut === "accepte");

  let montantTotal = 0;
  for (let i = 0; i < paiementsAcceptes.length; i++) {
    montantTotal = montantTotal + paiementsAcceptes[i].montant;
  }

  const mois = [];
  const aujourdhui = new Date();
  for (let i = 5; i >= 0; i--) {
    const date = new Date(aujourdhui.getFullYear(), aujourdhui.getMonth() - i, 1);
    const numero = date.getMonth() + 1;
    mois.push({
      cle: date.getFullYear() + "-" + (numero < 10 ? "0" + numero : numero),
      label: date.toLocaleDateString("fr-FR", { month: "short" }),
    });
  }

  const courbeInscriptions = [];
  const barresPaiements = [];
  for (let i = 0; i < mois.length; i++) {
    const inscriptionsDuMois = inscriptions.filter((item) => item.dateInscription.includes(mois[i].cle));
    let montantDuMois = 0;
    for (let j = 0; j < paiementsAcceptes.length; j++) {
      if (paiementsAcceptes[j].date.includes(mois[i].cle)) {
        montantDuMois = montantDuMois + paiementsAcceptes[j].montant;
      }
    }
    courbeInscriptions.push({ label: mois[i].label, value: inscriptionsDuMois.length });
    barresPaiements.push({ label: mois[i].label, value: montantDuMois });
  }

  const repartition = [
    { label: "Participants " + participants.length, value: participants.length },
    { label: "Organisateurs " + organisateurs.length, value: organisateurs.length },
    { label: "Administrateurs " + administrateurs.length, value: administrateurs.length },
  ];

  const classement = [];
  for (let i = 0; i < evenements.length; i++) {
    classement.push(evenements[i]);
  }
  classement.sort((a, b) => b.inscrits - a.inscrits);
  const populaires = classement
    .filter((item, index) => index < 3)
    .map((item) => ({ label: item.titre, value: item.inscrits }));

  const tous = [];
  for (let i = 0; i < utilisateurs.length; i++) {
    tous.push(utilisateurs[i]);
  }
  tous.sort((a, b) => (a.dateInscription < b.dateInscription ? 1 : -1));
  const recents = tous.filter((item, index) => index < 3);

  const kpis = [
    { label: "Utilisateurs", value: utilisateurs.length, hint: participants.length + " participants", to: "/administrateur/utilisateurs" },
    { label: "Événements", value: evenements.length, hint: evenementsAVenir.length + " à venir", to: "/evenements" },
    { label: "Inscriptions", value: inscriptions.length, hint: "au total", to: "/administrateur/gestion/inscriptions" },
    { label: "Paiements", value: montantTotal.toLocaleString("fr-FR") + " MAD", hint: "montant total", to: "/administrateur/gestion/paiements" },
    { label: "Organisateurs", value: organisateurs.length, hint: organisateursActifs.length + " comptes actifs", to: "/administrateur/utilisateurs?role=organisateur" },
    { label: "Évaluations", value: evaluations.length, hint: "notes reçues", to: "/administrateur/gestion/evaluations" },
  ];

  return (
    <AppShell>
      <div className="admin_dashboard">
        <PageTitle title="Vue d’ensemble" subtitle="Toute la plateforme en un coup d’œil." />

        <KpiStrip items={kpis} />

        <div className="admin_dashboard_grid">
          <div className="admin_dashboard_large">
            <Card title="Évolution des inscriptions">
              <div className="admin_dashboard_hint">Inscriptions par mois</div>
              <LineGraph data={courbeInscriptions} />
            </Card>
          </div>

          <div className="admin_dashboard_small">
            <Card title="Utilisateurs par rôle">
              <div className="admin_dashboard_hint">Répartition des comptes</div>
              <DonutGraph data={repartition} />
            </Card>
          </div>

          <div className="admin_dashboard_half">
            <Card title="Événements les plus populaires">
              <div className="admin_dashboard_hint">Nombre d’inscrits</div>
              <RankingGraph data={populaires} />
            </Card>
          </div>

          <div className="admin_dashboard_half">
            <Card title="Paiements par mois">
              <div className="admin_dashboard_total">{montantTotal.toLocaleString("fr-FR")} MAD</div>
              <BarGraph data={barresPaiements} />
            </Card>
          </div>
        </div>

        <div className="admin_dashboard_head">
          <h2 className="admin_dashboard_head_title">Utilisateurs récents</h2>
          <Link className="admin_dashboard_head_link" to="/administrateur/utilisateurs">
            Voir tous →
          </Link>
        </div>

        <Card>
          {recents.map((user) => (
            <Link key={user.id} className="admin_dashboard_row" to={"/administrateur/utilisateurs?utilisateur=" + user.id}>
              <Avatar initials={user.prenom[0] + user.nom[0]} />
              <div className="admin_dashboard_row_info">
                <div className="admin_dashboard_row_name">{user.prenom + " " + user.nom}</div>
                <div className="admin_dashboard_row_email">{user.email}</div>
              </div>
              <Chip text={roles[user.role]} />
              <StatusTag status={user.statut} />
            </Link>
          ))}
        </Card>
      </div>
    </AppShell>
  );
}

export default AdminDashboard;
