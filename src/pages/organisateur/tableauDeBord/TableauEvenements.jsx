import { useNavigate, Link } from "react-router-dom";
import DataTable from "../../../components/tables";
import { StatusTag, DateBadge } from "../../../components/tags";
import { ProgressBar } from "../../../components/Diagram";
import "./TableauEvenements.css";

function TableauEvenements(props) {
  const navigate = useNavigate();

  const lignes = props.evenements.map((e) => {
    const date = new Date(e.dateDebut);
    const nb = props.inscriptions.filter(
      (i) => Number(i.evenementId) === Number(e.id) && i.statut === "confirmee"
    ).length;

    return [
      <div
        className="mes_event_cell"
        key={e.id}
        onClick={() => navigate("/organisateur/evenements/" + e.id)}
      >
        <DateBadge
          day={date.getDate()}
          month={date.toLocaleDateString("fr-FR", { month: "short" })}
          size={48}
        />
        <div>
          <div className="mes_event_titre">{e.titre}</div>
          <div className="mes_event_adresse">{e.adresse}</div>
        </div>
      </div>,

      <div key={"ins-" + e.id}>
        <ProgressBar
          value={e.capaciteMax > 0 ? Math.round((nb / e.capaciteMax) * 100) : 0}
        />
        <span className="mes_event_count">
          {nb} / {e.capaciteMax} inscrits
        </span>
      </div>,

      e.prix === 0 ? (
        <StatusTag status="gratuit" key={"prix-" + e.id} />
      ) : (
        e.prix + " MAD"
      ),

      <StatusTag status={e.statut} key={"statut-" + e.id} />,
    ];
  });

  return (
    <div className="mes_events">
      <div className="mes_events_header">
        <h2 className="mes_events_title">Mes événements</h2>
        <Link to="/organisateur/evenements" className="mes_events_link">
          Voir tout →
        </Link>
      </div>

      <DataTable
        columns={["ÉVÉNEMENT", "INSCRIPTIONS", "PRIX", "STATUT"]}
        rows={lignes}
      />
    </div>
  );
}

export default TableauEvenements;