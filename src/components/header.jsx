import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { SearchInput } from "../components/inputs";
import { rechercher, filtrerEvenements } from "../store/slices/filtres_slice";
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
  const utilisateur = useSelector((state) => state.auth.utilisateur);
  const filtres = useSelector((state) => state.filtres);
  const evenements = useSelector((state) => state.evenements);
  const resultats = filtrerEvenements(evenements, { recherche: filtres.recherche, categorie: "Tous", ville: "", gratuits: false });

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
            value={filtres.recherche}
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