import { useState } from "react";
import { useSelector } from "react-redux";
import { ProgressBar } from "../../../../components/Diagram";
import { StatusTag, DateBadge } from "../../../../components/tags";
import { SecondaryButton } from "../../../../components/buttons";
import "./Essayer.css";

function Essayer() {
  const evenements = useSelector((state) => state.evenements);
  const evenement = evenements.filter((item) => item.statut === "publie")[0];

  const [valeur, setValeur] = useState(0);
  const [inscrit, setInscrit] = useState(false);
  const [inscrits, setInscrits] = useState(evenement.inscrits);

  const pourcentage = Math.round((inscrits / evenement.capaciteMax) * 100);

  function glisser(e) {
    const nouvelle = Number(e.target.value);
    setValeur(nouvelle);
    if (nouvelle === 100) {
      setInscrit(true);
      setInscrits(evenement.inscrits + 1);
    }
  }

  function relacher() {
    if (!inscrit) {
      setValeur(0);
    }
  }

  function recommencer() {
    setValeur(0);
    setInscrit(false);
    setInscrits(evenement.inscrits);
  }

  return (
    <section>
      <div className="apropos_head apropos_reveal">
        <h2 className="apropos_title">Essayez, c’est plus clair</h2>
        <p className="apropos_lead">Réservez une place sur cet événement. Glissez la languette jusqu’au bout.</p>
      </div>

      <div className="essayer apropos_reveal">
        <div className="essayer_event">
          <div className="essayer_event_top">
            <DateBadge day={12} month="déc." />
            <div>
              <div className="essayer_event_title">{evenement.titre}</div>
              <div className="essayer_event_sub">{evenement.ville}</div>
            </div>
          </div>

          <ProgressBar value={pourcentage} />
          <div className="essayer_event_count">{inscrits + " / " + evenement.capaciteMax + " inscrits"}</div>

          <div className="essayer_pull" style={{ "--fill": valeur + "%" }}>
            <span className="essayer_pull_label" style={{ opacity: 1 - valeur / 60 }}>
              {inscrit ? "" : "Glissez pour vous inscrire"}
            </span>
            <input
              className="essayer_pull_input"
              type="range"
              min="0"
              max="100"
              value={valeur}
              onChange={glisser}
              onMouseUp={relacher}
              onTouchEnd={relacher}
            />
          </div>
        </div>

        <div className="essayer_slot">
          <span className="essayer_slot_text">Votre réservation apparaîtra ici</span>
          <div className={inscrit ? "essayer_ticket essayer_ticket_open" : "essayer_ticket"}>
            <div className="essayer_ticket_card">
              <div className="essayer_ticket_top">
                <span className="essayer_ticket_number">{"RES-" + (410 + inscrits)}</span>
                <StatusTag status="confirmee" />
              </div>
              <div className="essayer_ticket_title">Place réservée !</div>
              <div className="essayer_ticket_text">Votre réservation a un numéro unique. Vous la retrouvez dans Mes réservations.</div>
              <SecondaryButton text="Recommencer" onClick={recommencer} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Essayer;
