import { Search, Ticket, CalendarCheck } from "lucide-react";
import "./Etapes.css";

const etapes = [
  {
    Icon: Search,
    titre: "Découvrez",
    texte: "Filtrez par catégorie, par ville ou gardez seulement les événements gratuits. Chaque événement a sa page avec le programme et les intervenants.",
  },
  {
    Icon: Ticket,
    titre: "Réservez",
    texte: "Choisissez votre place en un clic. Vous recevez un numéro de réservation, et le paiement se fait en ligne pour les événements payants.",
  },
  {
    Icon: CalendarCheck,
    titre: "Participez",
    texte: "Retrouvez vos réservations au même endroit, venez à l’événement, puis donnez votre avis pour aider les organisateurs.",
  },
];

function Etapes() {
  return (
    <section>
      <div className="apropos_head apropos_reveal">
        <h2 className="apropos_title">Comment ça marche</h2>
        <p className="apropos_lead">Trois étapes, du premier regard jusqu’à l’événement.</p>
      </div>

      <div className="etapes">
        <div className="etapes_line"></div>
        {etapes.map((etape, index) => (
          <div key={etape.titre} className="etapes_item apropos_reveal">
            <div className="etapes_icon">
              <etape.Icon size={28} strokeWidth={1.7} />
              <span className="etapes_number">{index + 1}</span>
            </div>
            <h3 className="etapes_title">{etape.titre}</h3>
            <p className="etapes_text">{etape.texte}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Etapes;
