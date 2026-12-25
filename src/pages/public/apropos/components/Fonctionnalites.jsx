import { Search, Mic, Ticket, CreditCard, Star, Moon } from "lucide-react";
import "./Fonctionnalites.css";

const fonctionnalites = [
  { Icon: Search, titre: "Recherche et filtres", texte: "Par catégorie, par ville, ou seulement les événements gratuits." },
  { Icon: Mic, titre: "Programme et intervenants", texte: "Des sessions avec horaires et salles, et les intervenants présentés." },
  { Icon: Ticket, titre: "Réservation simple", texte: "Un numéro de réservation unique et un statut clair, confirmée ou en liste d’attente." },
  { Icon: CreditCard, titre: "Paiement suivi", texte: "Le mode de paiement et son statut sont enregistrés pour chaque réservation." },
  { Icon: Star, titre: "Avis des participants", texte: "Une note et un commentaire pour améliorer les prochains événements." },
  { Icon: Moon, titre: "Jour et nuit", texte: "Un bouton pour passer en mode nuit, partout dans l’application." },
];

function Fonctionnalites() {
  return (
    <section>
      <div className="apropos_head apropos_reveal">
        <h2 className="apropos_title">Tout ce qu’il faut, rien de plus</h2>
        <p className="apropos_lead">Les outils pensés pour que chaque événement se passe bien, de la recherche à l’avis final.</p>
      </div>

      <div className="fonctionnalites">
        {fonctionnalites.map((item) => (
          <div key={item.titre} className="fonctionnalites_card apropos_reveal">
            <span className="fonctionnalites_icon">
              <item.Icon size={24} strokeWidth={1.7} />
            </span>
            <h3 className="fonctionnalites_title">{item.titre}</h3>
            <p className="fonctionnalites_text">{item.texte}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Fonctionnalites;
