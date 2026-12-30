import { Card } from "../../../components/cards";
import { SecondaryButton } from "../../../components/buttons";
import CarteApercuEvenement from "./CarteApercuEvenement";

const val = (v) => (v !== undefined && v !== "") ? v : "—";

const fmt = (d) =>
  d
    ? new Date(d)
        .toLocaleString("fr-FR", {
          day: "numeric", month: "long", year: "numeric",
          hour: "2-digit", minute: "2-digit",
        })
        .replace(",", " ·")
    : "—";

function Champ(props) {
  return (
    <div className={"detail_field" + (props.full ? " detail_field_full" : "")}>
      <dt>{props.label}</dt>
      <dd>{props.children}</dd>
    </div>
  );
}

function Bloc(props) {
  return (
    <Card>
      <div className="detail_block_head">
        <h3 className="detail_block_title">{props.title}</h3>
        {props.meta && <span className="detail_block_meta">{props.meta}</span>}
        {props.onEdit && <SecondaryButton text="Modifier" onClick={props.onEdit} />}
      </div>
      {props.children}
    </Card>
  );
}

function Carte(props) {
  if (!props.lat || !props.lng) return null;
  return (
    <div className="detail_map">
      <div className="detail_map_canvas"><span className="detail_map_pin" /></div>
      <div className="detail_map_footer">
        <span>Position : {props.lat} · {props.lng}</span>
        <a className="detail_map_link" href={`https://www.google.com/maps?q=${props.lat},${props.lng}`} target="_blank" rel="noreferrer">
          Itinéraire →
        </a>
      </div>
    </div>
  );
}

function ListeSessions(props) {
  if (props.sessions.length === 0) return <p className="detail_field_hint">Aucune session programmée.</p>;
  return (
    <ul className="detail_sessions">
      {props.sessions.map((s) => (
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

export default function OngletInfos(props) {
  const hasImg = Boolean(props.evenement.image);

  const duree = props.sessions.reduce((t, s) => {
    if (!s.debut || !s.fin) return t;
    const [dh, dm] = s.debut.split(":").map(Number);
    const [fh, fm] = s.fin.split(":").map(Number);
    return t + (fh * 60 + fm) - (dh * 60 + dm);
  }, 0);

  const meta = props.sessions.length
    ? `${props.sessions.length} sessions · ${Math.floor(duree / 60)} h ${String(duree % 60).padStart(2, "0")}`
    : "";

  return (
    <div className="detail_blocks">

      {props.user && (
        <Card title="Organisateur">
          <dl className="detail_fields detail_fields_inline">
            <Champ label="Nom">{val(props.user.nom || props.user.name)}</Champ>
            <Champ label="Email">{val(props.user.email)}</Champ>
            <Champ label="Rôle">{val(props.user.role)}</Champ>
          </dl>
        </Card>
      )}

      <Card>
        <div className="detail_preview_full">
          <CarteApercuEvenement event={props.evenement} />
          <div className="detail_image_meta">
            <span className="detail_image_file">
              {hasImg ? props.evenement.image.split("/").pop() + " · 1200 × 675 px" : "Aucune image"}
            </span>
            <SecondaryButton text="Changer l'image" onClick={props.onImage} />
          </div>
        </div>
      </Card>

      <div className="detail_infos_grid">
        <div className="detail_col">

          <Bloc title="Informations de base" onEdit={() => props.onEdit("base")}>
            <dl className="detail_fields">
              <Champ label="TITRE" full>{val(props.evenement.titre)}</Champ>
              <Champ label="CATÉGORIE">{val(props.evenement.categorie)}</Champ>
              <Champ label="STATUT">{val(props.evenement.statut === "publie" ? "Publié" : props.evenement.statut)}</Champ>
              <Champ label="DESCRIPTION" full>{val(props.evenement.description)}</Champ>
            </dl>
          </Bloc>

          <Bloc title="Date et lieu" onEdit={() => props.onEdit("date")}>
            <dl className="detail_fields detail_fields_inline">
              <Champ label="Début">{fmt(props.evenement.dateDebut)}</Champ>
              <Champ label="Fin">{fmt(props.evenement.dateFin)}</Champ>
              <Champ label="Lieu ou adresse">{val(props.evenement.adresse)}</Champ>
              <Champ label="Ville">{val(props.evenement.ville)}</Champ>
            </dl>
            <Carte lat={props.evenement.latitude} lng={props.evenement.longitude} />
          </Bloc>

        </div>

        <div className="detail_col">

          <Bloc title="Prix et capacité" onEdit={() => props.onEdit("prix")}>
            <dl className="detail_fields detail_fields_rows">
              <Champ label="Prix">{val(props.evenement.prix)} MAD par personne</Champ>
              <Champ label="Capacité">{val(props.evenement.capaciteMax)} places</Champ>
              <Champ label="Inscriptions">
                {props.evenement.validationManuelle ? "Validation manuelle" : "Validation automatique"}
              </Champ>
            </dl>
            {props.evenement.validationManuelle && (
              <p className="detail_field_hint">
                Vous acceptez ou refusez chaque demande avant qu'elle soit confirmée.
              </p>
            )}
          </Bloc>

          <Bloc title="Programme" meta={meta}>
            <ListeSessions sessions={props.sessions} />
            <button className="detail_link" onClick={props.onSessions}>
              Voir et modifier les sessions →
            </button>
          </Bloc>

        </div>
      </div>
    </div>
  );
}