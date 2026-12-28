import { Ticket, CalendarPlus } from "lucide-react";
import "./Definition.css";

function Definition() {
  return (
    <section className="definition">
      <div className="definition_head">
        <h2 className="apropos_title">C’est quoi Mawid ?</h2>
        <p className="apropos_lead">
          Un site pour trouver des événements et y réserver sa place : ateliers, conférences, concerts, formations et plus encore.
        </p>
      </div>
      <div className="definition_grid">
        <div className="definition_carte definition_participant">
          <Ticket size={40} />
          <h3 className="definition_titre">Vous participez</h3>
          <p className="apropos_lead">Cherchez un événement, inscrivez-vous et payez en ligne. Retrouvez ensuite toutes vos réservations.</p>
        </div>
        <div className="definition_carte definition_organisateur">
          <CalendarPlus size={40} />
          <h3 className="definition_titre">Vous organisez</h3>
          <p className="apropos_lead">Créez votre événement, acceptez ou refusez les inscriptions et suivez vos participants.</p>
        </div>
      </div>
    </section>
  );
}

export default Definition;
