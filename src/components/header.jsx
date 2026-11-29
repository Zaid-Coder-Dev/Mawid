import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { SearchInput } from "../components/inputs";
import { rechercher } from "../store/public/public_ac";
import "./header.css";

const pagesAvecRecherche = [
  "/",
  "/evenements",
  "/organisateur/evenements",
  "/administrateur/evenements",
  "/administrateur/utilisateurs",
];

export default function Header() {
  const dispatch = useDispatch();
  const location = useLocation();
  const utilisateur = useSelector((state) => state.public.utilisateur);
  const recherche = useSelector((state) => state.public.recherche);
  const resultats = useSelector((state) => state.public.resultats);

  const masquer = pagesAvecRecherche.includes(location.pathname);

  useEffect(() => {
    if (location.pathname !== "/evenements") {
      dispatch(rechercher(""));
    }
  }, [location.pathname, dispatch]);

  return (
    <header className="header">
      {!masquer && (
        <div className="header_search_box">
          <SearchInput
            placeholder="Rechercher un événement…"
            value={recherche}
            onChange={(e) => dispatch(rechercher(e.target.value))}
            emptyText="Aucun événement trouvé"
            options={resultats.slice(0, 5).map((ev) => ({
              id: ev.id,
              title: ev.titre,
              detail: ev.ville,
              to: `/evenements/${ev.id}`,
            }))}
          />
        </div>
      )}

      {utilisateur && (
        <div className="header_user">
          <span className="header_avatar">{utilisateur.prenom[0] + utilisateur.nom[0]}</span>
          {utilisateur.prenom + " " + utilisateur.nom}
        </div>
      )}
    </header>
  );
}