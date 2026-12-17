import { Card } from "../../../components/cards";
import { SecondaryButton } from "../../../components/buttons";
import EventPreviewCard from "./EventPreviewCard";

const val = (v) => ((v ?? "") !== "" ? v : "—");

const fmt = (d) =>
  d
    ? new Date(d)
        .toLocaleString("fr-FR", {
          day: "numeric", month: "long", year: "numeric",
          hour: "2-digit", minute: "2-digit",
        })
        .replace(",", " ·")
    : "—";

/* Champ clé/valeur réutilisable */
function Champ({ label, children, full }) {
  return (
    <div className={"detail_field" + (full ? " detail_field_full" : "")}>
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

/* Bloc Card + titre + bouton Modifier */
function Bloc({ title, onEdit, meta, children }) {
  return (
    <Card>
      <div className="detail_block_head">
        <h3 className="detail_block_title">{title}</h3>
        {meta && <span className="detail_block_meta">{meta}</span>}
        {onEdit && <SecondaryButton text="Modifier" onClick={onEdit} />}
      </div>
      {children}
    </Card>
  );
}

/* Carte statique lat/lng */
function Carte({ lat, lng }) {
  if (!lat || !lng) return null;
  return (
    <div className="detail_map">
      <div className="detail_map_canvas"><span className="detail_map_pin" /></div>
      <div className="detail_map_footer">
        <span>Position : {lat} · {lng}</span>
        <a className="detail_map_link" href={`https://www.google.com/maps?q=${lat},${lng}`} target="_blank" rel="noreferrer">
          Itinéraire →
        </a>
      </div>
    </div>
  );
}

/* Liste de sessions réutilisable */
function ListeSessions({ sessions }) {
  if (sessions.length === 0) return <p className="detail_field_hint">Aucune session programmée.</p>;
  return (
    <ul className="detail_sessions">
      {sessions.map((s) => (
        <li key={s.id} className="detail_session">
          <span className="detail_session_time">{val(s.debut)} – {val(s.fin)}</span>
          <span className="detail_session_body">
            <span className="detail_session_title">{val(s.titre)}</span>
            {s.intervenant && <span className="detail_session_speaker">{s.intervenant}</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function InfosTab(props) {
  const { evenement: e, sessions, onEdit, onImage, onSessions } = props;

  const hasImg = Boolean(e.image);

  const duree = sessions.reduce((t, s) => {
    if (!s.debut || !s.fin) return t;
    const [dh, dm] = s.debut.split(":").map(Number);
    const [fh, fm] = s.fin.split(":").map(Number);
    return t + (fh * 60 + fm) - (dh * 60 + dm);
  }, 0);

  const meta = sessions.length
    ? `${sessions.length} sessions · ${Math.floor(duree / 60)} h ${String(duree % 60).padStart(2, "0")}`
    : "";

  return (
    <div className="detail_blocks">

      {/* ✅ Bandeau organisateur avec props.user directement */}
      {props.user && (
        <Card title="Organisateur">
          <dl className="detail_fields detail_fields_inline">
            <Champ label="Nom">{val(props.user.nom || props.user.name)}</Champ>
            <Champ label="Email">{val(props.user.email)}</Champ>
            <Champ label="Rôle">{val(props.user.role)}</Champ>
          </dl>
        </Card>
      )}

      {/* Carte événement pleine largeur */}
      <Card>
        <div className="detail_preview_full">
          <EventPreviewCard event={e} />
          <div className="detail_image_meta">
            <span className="detail_image_file">
              {hasImg ? e.image.split("/").pop() + " · 1200 × 675 px" : "Aucune image"}
            </span>
            <SecondaryButton text="Changer l'image" onClick={onImage} />
          </div>
        </div>
      </Card>

      <div className="detail_infos_grid">
        <div className="detail_col">

          <Bloc title="Informations de base" onEdit={() => onEdit("base")}>
            <dl className="detail_fields">
              <Champ label="TITRE" full>{val(e.titre)}</Champ>
              <Champ label="CATÉGORIE">{val(e.categorie)}</Champ>
              <Champ label="STATUT">{val(e.statut === "publie" ? "Publié" : e.statut)}</Champ>
              <Champ label="DESCRIPTION" full>{val(e.description)}</Champ>
            </dl>
          </Bloc>

          <Bloc title="Date et lieu" onEdit={() => onEdit("date")}>
            <dl className="detail_fields detail_fields_inline">
              <Champ label="Début">{fmt(e.dateDebut)}</Champ>
              <Champ label="Fin">{fmt(e.dateFin)}</Champ>
              <Champ label="Lieu ou adresse">{val(e.adresse)}</Champ>
              <Champ label="Ville">{val(e.ville)}</Champ>
            </dl>
            <Carte lat={e.latitude} lng={e.longitude} />
          </Bloc>

        </div>

        <div className="detail_col">

          <Bloc title="Prix et capacité" onEdit={() => onEdit("prix")}>
            <dl className="detail_fields detail_fields_rows">
              <Champ label="Prix">{val(e.prix)} MAD par personne</Champ>
              <Champ label="Capacité">{val(e.capaciteMax)} places</Champ>
              <Champ label="Inscriptions">
                {e.validationManuelle ? "Validation manuelle" : "Validation automatique"}
              </Champ>
            </dl>
            {e.validationManuelle && (
              <p className="detail_field_hint">
                Vous acceptez ou refusez chaque demande avant qu'elle soit confirmée.
              </p>
            )}
          </Bloc>

          <Bloc title="Programme" meta={meta}>
            <ListeSessions sessions={sessions} />
            <button className="detail_link" onClick={onSessions}>
              Voir et modifier les sessions →
            </button>
          </Bloc>

        </div>
      </div>
    </div>
  );
}