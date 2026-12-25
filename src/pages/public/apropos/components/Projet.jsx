import { Avatar } from "../../../../components/tags";
import "./Projet.css";

const technologies = [
  { nom: "React", texte: "Construit l’interface avec des composants réutilisables." },
  { nom: "React Router", texte: "Gère les pages et la navigation sans recharger le site." },
  { nom: "Redux Toolkit", texte: "Garde en un seul endroit les événements, les filtres et l’utilisateur connecté." },
  { nom: "db.json", texte: "Une base de données simulée qui contient les utilisateurs, les événements et les réservations." },
];

const equipe = [
  { prenom: "Zaid", nom: "El Khamlichi", role: "Intégration et design front-end", initiales: "ZE" },
];

function Projet() {
  return (
    <section>
      <div className="apropos_head apropos_reveal">
        <h2 className="apropos_title">Sous le capot</h2>
        <p className="apropos_lead">Mawid est un projet d’équipe réalisé à l’OFPPT, dans le module M201 de gestion des événements. Voici ce qui le fait tourner.</p>
      </div>

      <div className="projet_tech">
        {technologies.map((item) => (
          <div key={item.nom} className="projet_tech_card apropos_reveal">
            <div className="projet_tech_name">{item.nom}</div>
            <div className="projet_tech_text">{item.texte}</div>
          </div>
        ))}
      </div>

      <div className="projet_equipe apropos_reveal">
        <h3 className="projet_equipe_title">L’équipe</h3>
        <div className="projet_equipe_list">
          {equipe.map((membre) => (
            <div key={membre.nom} className="projet_membre">
              <Avatar initials={membre.initiales} size={48} />
              <div>
                <div className="projet_membre_name">{membre.prenom + " " + membre.nom}</div>
                <div className="projet_membre_role">{membre.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projet;
