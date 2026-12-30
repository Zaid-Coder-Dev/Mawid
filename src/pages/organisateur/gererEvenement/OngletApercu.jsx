import { Card, KpiStrip } from "../../../components/cards";
import { ProgressBar, DonutGraph } from "../../../components/Diagram";
import { StatusTag } from "../../../components/tags";
import { PrimaryButton, SecondaryButton } from "../../../components/buttons";
import { categories } from "../../../data/lists";

const val = (v) => (v !== undefined && v !== "") ? v : "—";
const fmt = (d) =>
  d
    ? new Date(d)
        .toLocaleString("fr-FR", {
          day: "numeric",
          month: "long",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })
        .replace(",", " ·")
    : "—";

export default function OngletApercu(props) {
  const user = props.user;

  const mesInscriptions = props.inscriptions.filter(
    (i) => Number(i.evenementId) === Number(props.evenement.id)
  );
  // un paiement est lié à une inscription, pas directement à l'événement
  const mesPaiements = props.paiements.filter((p) =>
    mesInscriptions.some((i) => Number(i.id) === Number(p.inscriptionId))
  );
  const mesEvaluations = props.evaluations.filter(
    (ev) => Number(ev.evenementId) === Number(props.evenement.id)
  );

  const insc = props.evenement.inscrits || 0;
  const max = props.evenement.capaciteMax || 0;
  const pct = max ? (insc / max) * 100 : 0;
  const left = max - insc;

  const revenus = mesPaiements
    .filter((p) => p.statut === "accepte")
    .reduce((total, p) => total + Number(p.montant || 0), 0);

  const noteMoyenne = mesEvaluations.length
    ? (
        mesEvaluations.reduce((t, ev) => t + Number(ev.note || 0), 0) /
        mesEvaluations.length
      ).toFixed(1)
    : "—";

  const parStatut = [
    { label: "Confirmées", value: mesInscriptions.filter((i) => i.statut === "confirmee").length },
    { label: "En attente", value: mesInscriptions.filter((i) => i.statut === "enattente").length },
    { label: "Acceptées", value: mesInscriptions.filter((i) => i.statut === "accepte").length },
    { label: "Refusées", value: mesInscriptions.filter((i) => i.statut === "refuse").length },
  ];

  const couleur = categories.find((c) => c.value === props.evenement.categorie).couleur;

  return (
    <div className="detail_blocks">

      {user && (
        <Card title="Organisateur">
          <div className="detail_fields detail_fields_inline">
            <div className="detail_field">
              <dt>Nom</dt>
              <dd>{val(user.nom || user.name)}</dd>
            </div>
            <div className="detail_field">
              <dt>Email</dt>
              <dd>{val(user.email)}</dd>
            </div>
            <div className="detail_field">
              <dt>Rôle</dt>
              <dd>{val(user.role)}</dd>
            </div>
          </div>
        </Card>
      )}

      {props.evenement.statut !== "brouillon" && (
        <>
        <KpiStrip
          items={[
            {
              label: "Inscrits",
              value: insc + " / " + max,
              hint: left > 0 ? left + " places libres" : "Complet",
            },
            {
              label: "Revenus",
              value: revenus + " MAD",
              hint: mesPaiements.length + " paiements",
            },
            {
              label: "Note moyenne",
              value: noteMoyenne === "—" ? "—" : noteMoyenne + " / 5",
              hint: mesEvaluations.length + " avis",
            },
            {
              label: "Sessions",
              value: props.sessions.length,
              hint: "programmées",
            },
          ]}
        />

        <div className="detail_stats_grid">
          <Card title="Remplissage">
            <ProgressBar value={Math.min(pct, 100)} />
            <p className="detail_field_hint">
              {insc} places sur {max} occupées ({Math.round(pct)} %)
            </p>
            <PrimaryButton
              text="Voir les inscriptions"
              onClick={() => props.onOuvrirOnglet("inscriptions")}
            />
          </Card>

          <Card title="Répartition des inscriptions">
            {mesInscriptions.length === 0 ? (
              <p className="detail_field_hint">Aucune inscription pour le moment.</p>
            ) : (
              <DonutGraph data={parStatut.filter((s) => s.value > 0)} />
            )}
          </Card>
        </div>
        </>
      )}

      <Card title={`Programme (${props.sessions.length} sessions)`}>
        {props.sessions.length === 0 ? (
          <p className="detail_field_hint">Aucune session programmée.</p>
        ) : (
          <ul className="detail_sessions">
            {props.sessions.slice(0, 4).map((s) => (
              <li key={s.id} className="detail_session">
                <span className="detail_session_time">
                  {val(s.debut)} – {val(s.fin)}
                </span>
                <span className="detail_session_body">
                  <span className="detail_session_title">{val(s.titre)}</span>
                  {s.intervenant && (
                    <span className="detail_session_speaker">{s.intervenant}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        )}
        <SecondaryButton
          text="Voir toutes les sessions"
          onClick={() => props.onOuvrirOnglet("sessions")}
        />
      </Card>

      <Card title="Statut de l'événement">
        <div className="detail_fields detail_fields_inline">
          <div className="detail_field">
            <dt>Statut</dt>
            <dd><StatusTag status={props.evenement.statut} /></dd>
          </div>
          <div className="detail_field">
            <dt>Catégorie</dt>
            <dd>{val(props.evenement.categorie)}</dd>
          </div>
          <div className="detail_field">
            <dt>Prix</dt>
            <dd>{val(props.evenement.prix)} MAD</dd>
          </div>
          <div className="detail_field">
            <dt>Validation</dt>
            <dd>{props.evenement.validationManuelle ? "Manuelle" : "Automatique"}</dd>
          </div>
          <div className="detail_field">
            <dt>Début</dt>
            <dd>{fmt(props.evenement.dateDebut)}</dd>
          </div>
          <div className="detail_field">
            <dt>Fin</dt>
            <dd>{fmt(props.evenement.dateFin)}</dd>
          </div>
        </div>
      </Card>

    </div>
  );
}