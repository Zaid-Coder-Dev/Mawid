import { useEffect, useState } from "react";
import { EventCard } from "../../../../components/cards";
import { Pagination } from "../../../../components/navigation";
import RetirerEvenement from "./RetirerEvenement";
import "./ListeEvenements.css";

function ListeEvenements(props) {
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [props.filtres]);

  const perPage = 9;
  const total = props.evenements.length;
  const start = (page - 1) * perPage;
  const shown = props.evenements.slice(start, start + perPage);

  return (
    <div className="liste">
      <div className="liste_count">
        {total} {total === 1 ? "événement" : "événements"}
      </div>

      {total === 0 ? (
        <p className="liste_empty">Aucun événement ne correspond à votre recherche.</p>
      ) : (
        <div className="liste_grid">
          {shown.map(item => (
            <div key={item.id} className="liste_item">
              <EventCard event={item} showStatus={props.showStatus} />
              <RetirerEvenement event={item} />
            </div>
          ))}
        </div>
      )}

      {total > 0 ? (
        <Pagination page={page} perPage={perPage} total={total} onPageChange={setPage} />
      ) : null}
    </div>
  );
}

export default ListeEvenements;