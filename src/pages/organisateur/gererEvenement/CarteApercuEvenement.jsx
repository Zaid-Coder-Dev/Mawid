import { useState } from "react";
import { Chip, DateBadge, StatusTag } from "../../../components/tags";
import { ProgressBar } from "../../../components/Diagram";
import { categories } from "../../../data/lists";
import "./CarteApercuEvenement.css";

export default function CarteApercuEvenement(props) {
  const [imageEnErreur, setImageEnErreur] = useState(null);

  const categorie = categories.find(
    (item) => item.value === props.event.categorie
  );
  const date = new Date(props.event.dateDebut);
  const day = date.getDate();
  const month = date.toLocaleDateString("fr-FR", { month: "short" });

  const insc = props.event.inscrits || 0;
  const max = props.event.capaciteMax || 0;
  const percent = max ? (insc / max) * 100 : 0;
  const left = max - insc;

  const couleur = categorie.couleur;
  const hasImg = Boolean(props.event.image) && props.event.image !== imageEnErreur;

  const imageSrc = props.event.image
    ? props.event.image.startsWith("http") || props.event.image.startsWith("data:") || props.event.image.startsWith("blob:")
      ? props.event.image
      : process.env.PUBLIC_URL + props.event.image
    : "";

  const degrade = `
    radial-gradient(circle at 88% 18%, rgba(255,255,255,.30) 0, transparent 40%),
    radial-gradient(circle at 10% 85%, rgba(255,255,255,.15) 0, transparent 32%),
    linear-gradient(120deg, ${couleur} 0%, color-mix(in srgb, ${couleur} 87%, transparent) 60%, color-mix(in srgb, ${couleur} 73%, transparent) 100%)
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
            onError={() => setImageEnErreur(props.event.image)}
          />
        )}

        <div className="event_cover_content">
          <div className="event_cover_row">
            {props.event.categorie ? <Chip text={props.event.categorie} /> : null}
            <StatusTag status={props.event.statut} />
          </div>
          <DateBadge day={day} month={month} />
        </div>
      </div>

      <div className="event_preview_body">
        <h3 className="event_preview_title">{props.event.titre}</h3>
        <div className="event_preview_place">{props.event.ville}</div>

        <ProgressBar value={Math.min(percent, 100)} />
        <div className="event_preview_count">
          {insc} / {max} inscrits
        </div>

        <div className="event_preview_bottom">
          <span className="event_preview_price">
            {props.event.prix === 0 ? "Gratuit" : props.event.prix + " MAD"}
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