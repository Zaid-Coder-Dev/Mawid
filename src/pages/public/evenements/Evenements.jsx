import { useState } from "react";
import { useSelector } from "react-redux";
import AppShell from "../../../layouts/AppShell";
import PublicLayout from "../../../layouts/PublicLayout";
import { EventCard } from "../../../components/cards";
import { Pagination } from "../../../components/navigation";
import "./Evenements.css";

function Evenements() {
  const user = useSelector(state => state.public.utilisateur);
  const resultats = useSelector(state => state.public.resultats);
  const [page, setPage] = useState(1);

  const perPage = 9;
  const start = (page - 1) * perPage;
  const shown = resultats.slice(start, start + perPage);
  const staff = user && (user.role === "organisateur" || user.role === "administrateur");

  const content = (
    <div className={user ? "evenements" : "evenements evenements_public"}>
      <div>
        <h1 className="evenements_title">Tous les événements</h1>
        <p className="evenements_subtitle">
          Conférences, ateliers, concerts, salons : trouvez celui qui vous ressemble.
        </p>
      </div>

      <div className="evenements_count">
        {resultats.length} {resultats.length === 1 ? "événement" : "événements"}
      </div>

      <div className="evenements_grid">
        {shown.map(item => (
          <EventCard key={item.id} event={item} showStatus={staff} />
        ))}
      </div>

      {resultats.length > 0 ? (
        <Pagination page={page} perPage={perPage} total={resultats.length} onPageChange={setPage} />
      ) : null}
    </div>
  );

  if (user) {
    return <AppShell>{content}</AppShell>;
  }
  return <PublicLayout>{content}</PublicLayout>;
}

export default Evenements;