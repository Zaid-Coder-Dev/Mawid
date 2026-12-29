import { useState } from "react";
import { Chip, DateBadge, StatusTag } from "../../../components/tags";
import { ProgressBar } from "../../../components/Diagram";
import "./EventPreviewCard.css";

const categories = [
  { value: "concert",    label: "Concert",    couleur: "#f4a38f" },
  { value: "atelier",    label: "Atelier",    couleur: "#9fd3dd" },
  { value: "formation",  label: "Formation",  couleur: "#b8c4f0" },
  { value: "conference", label: "Conférence", couleur: "#c9b8f0" },
  { value: "sport",      label: "Sport",      couleur: "#a8e0c0" },
];

export default function EventPreviewCard(props) {
  const { event } = props;
  // On retient QUELLE image a échoué : une nouvelle image sera donc réessayée
  const [imageEnErreur, setImageEnErreur] = useState(null);

  const categorie = categories.find(
    (item) => item.value === event.categorie?.toLowerCase()
  );
  const date = new Date(event.dateDebut);
  const day = date.getDate();
  const month = date.toLocaleDateString("fr-FR", { month: "short" });

  const insc = event.inscrits || 0;
  const max = event.capaciteMax || 0;
  const percent = max ? (insc / max) * 100 : 0;
  const left = max - insc;

  const couleur = categorie?.couleur || "#9fd3dd";
  const hasImg = Boolean(event.image) && event.image !== imageEnErreur;

  /* ✅ Gère : URL absolue, data URI base64, ou chemin relatif public */
  const imageSrc = event.image
    ? event.image.startsWith("http") || event.image.startsWith("data:") || event.image.startsWith("blob:")
      ? event.image
      : process.env.PUBLIC_URL + event.image
    : "";

  const degrade = `
    radial-gradient(circle at 88% 18%, rgba(255,255,255,.30) 0, transparent 40%),
    radial-gradient(circle at 10% 85%, rgba(255,255,255,.15) 0, transparent 32%),
    linear-gradient(120deg, ${couleur} 0%, ${couleur}dd 60%, ${couleur}bb 100%)
  `;

  return (
    <article className="event_preview">
      <div
        className="event_cover"
        style={{ "--glass": couleur, backgroundImage: degrade }}
      >
        {hasImg && (
          <img
            className="event_cover_img"
            src={imageSrc}
            alt=""
            onError={() => setImageEnErreur(event.image)}
          />
        )}

        <div className="event_cover_content">
          <div className="event_cover_row">
            {event.categorie ? <Chip text={event.categorie} /> : null}
            <StatusTag status={event.statut} />
          </div>
          <DateBadge day={day} month={month} />
        </div>
      </div>

      <div className="event_preview_body">
        <h3 className="event_preview_title">{event.titre}</h3>
        <div className="event_preview_place">{event.ville}</div>

        <ProgressBar value={Math.min(percent, 100)} />
        <div className="event_preview_count">
          {insc} / {max} inscrits
        </div>

        <div className="event_preview_bottom">
          <span className="event_preview_price">
            {event.prix === 0 ? "Gratuit" : event.prix + " MAD"}
          </span>
          <span
            className={
              "event_preview_left" +
              (left <= 0 ? " event_preview_left_full" : "")
            }
          >
            {left <= 0 ? "Complet" : left + (left === 1 ? " place" : " places")}
          </span>
        </div>
      </div>

      {props.user && (
        <div className="event_preview_user">
          <span className="event_preview_user_name">
            {props.user.nom || props.user.name}
          </span>
          <span className="event_preview_user_email">{props.user.email}</span>
        </div>
      )}
    </article>
  );
}