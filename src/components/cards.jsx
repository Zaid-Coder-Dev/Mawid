import { Link } from "react-router-dom";
import { Chip, DateBadge, StatusTag } from "./tags";
import { ProgressBar } from "./Diagram";
import "./cards.css";

const images = {
  "Conférence": "conference",
  "Concert": "concert",
  "Atelier": "atelier",
  "Formation": "formation",
  "Salon": "salon",
  "Sport": "sport",
};

// white card that exists in the background , a white div that you fill it with content
export function Card(props) {
  return (
    <section className="card">
      {props.title ? <h2 className="card_title">{props.title}</h2> : null}
      {props.children}
    </section>
  );
}

export function EventCard(props) {
  const file = images[props.event.categorie];
  const date = new Date(props.event.dateDebut);
  const day = date.getDate();
  const month = date.toLocaleDateString("fr-FR", { month: "short" });
  const percent = (props.event.inscrits / props.event.capaciteMax) * 100;
  const left = props.event.capaciteMax - props.event.inscrits;

  return (
    <Link to={"/evenements/" + props.event.id} className="card event_card">
      <div
        className={"event_card_top event_card_" + file}
        style={{ backgroundImage: "url(" + process.env.PUBLIC_URL + "/images/covers/" + file + ".svg)" }}
      >
        <div className="event_card_row">
          <Chip text={props.event.categorie} />
          {props.showStatus ? <StatusTag status={props.event.statut} /> : null}
        </div>
        <DateBadge day={day} month={month} />
      </div>
      <div className="event_card_body">
        <div>
          <div className="event_card_title">{props.event.titre}</div>
          <div className="event_card_place">{props.event.ville}</div>
        </div>
        <div>
          <ProgressBar value={percent} />
          <div className="event_card_count">
            {props.event.inscrits} / {props.event.capaciteMax} inscrits
          </div>
        </div>
        <div className="event_card_bottom">
          <div className="event_card_price">
            {props.event.prix === 0 ? <StatusTag status="gratuit" /> : props.event.prix + " MAD"}
          </div>
          <div className="event_card_left">
            {left > 0 ? left + (left === 1 ? " place restante" : " places restantes") : "Complet"}
          </div>
        </div>
      </div>
    </Link>
  );
}