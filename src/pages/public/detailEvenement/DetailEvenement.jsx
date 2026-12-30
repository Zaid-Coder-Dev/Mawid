import { useSelector } from "react-redux";
import { useParams, Link, useNavigate } from "react-router-dom";
import AppShell from "../../../layouts/AppShell";
import PublicLayout from "../../../layouts/PublicLayout";
import PageTitle from "../../../components/titles";
import { EmptyState } from "../../../components/messages";
import { Card } from "../../../components/cards";
import { SecondaryButton } from "../../../components/buttons";
import { categories } from "../../../data/lists";
import Cover from "./components/Cover";
import Programme from "./components/Programme";
import Intervenants from "./components/Intervenants";
import Reservation from "./components/Reservation";
import Lieu from "./components/Lieu";
import Avis from "./components/Avis";
import ListeAvis from "./components/ListeAvis";
import "./DetailEvenement.css";

function DetailEvenement() {
  const params = useParams();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.utilisateur);
  const evenements = useSelector((state) => state.evenements);
  const sessions = useSelector((state) => state.sessions);
  const intervenants = useSelector((state) => state.intervenants);

  const event = evenements.find((item) => item.id === Number(params.id));

  let content = (
    <div className="detail">
      <PageTitle title="Événement introuvable" backTo={{ text: "Événements", to: "/evenements" }} />
      <EmptyState title="Cet événement n’existe pas" text="Il a peut-être été supprimé." />
    </div>
  );

  if (event) {
    const programme = sessions.filter((item) => item.evenementId === event.id);
    programme.sort((a, b) => (a.date + a.heureDebut > b.date + b.heureDebut ? 1 : -1));

    const equipe = [];
    for (let i = 0; i < programme.length; i++) {
      const personne = intervenants.find((item) => item.id === programme[i].intervenantId);
      if (personne && !equipe.includes(personne)) {
        equipe.push(personne);
      }
    }

    const categorie = categories.find((item) => item.value === event.categorie);

    content = (
      <div className="detail" style={{ "--tint": categorie.couleur }}>
        <div className="detail_tint"></div>
        <Link className="page_title_back" to="/evenements">← Événements</Link>
        <Cover event={event} />
        <PageTitle title={event.titre} subtitle={event.ville} />
        <Reservation event={event} />
        {user && user.role === "organisateur" && event.organisateurId === user.id ? (
          <SecondaryButton text="Gérer" onClick={() => navigate("/organisateur/evenements/" + event.id)} />
        ) : null}
        {user && user.role === "participant" && event.statut === "termine" ? <Avis event={event} /> : null}

        <div className="detail_layout">
          <div className="detail_main">
            <Card title="Description">
              <p className="detail_text">{event.description}</p>
            </Card>
            {programme.length > 0 ? <Programme sessions={programme} /> : null}
            {equipe.length > 0 ? <Intervenants personnes={equipe} /> : null}
            <ListeAvis eventId={event.id} />
          </div>

          <div className="detail_side">
            <Lieu event={event} />
          </div>
        </div>
      </div>
    );
  }

  if (user) {
    return <AppShell>{content}</AppShell>;
  }
  return <PublicLayout>{content}</PublicLayout>;
}

export default DetailEvenement;