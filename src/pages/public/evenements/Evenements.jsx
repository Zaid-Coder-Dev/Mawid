import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import AppShell from "../../../layouts/AppShell";
import PublicLayout from "../../../layouts/PublicLayout";
import SearchCard from "./components/SearchCard";
import ListeEvenements from "./components/ListeEvenements";
import { filtrerEvenements, reinitialiserRecherche } from "../../../store/slices/filtres_slice";
import PageTitle from "../../../components/titles";
import "./Evenements.css";

function Evenements() {
  const user = useSelector(state => state.auth.utilisateur);
  const evenements = useSelector(state => state.evenements);
  const dispatch = useDispatch();
  const filtres = useSelector(state => state.filtres);

  const staff = user && (user.role === "organisateur" || user.role === "administrateur");
  useEffect(() => {
    return () => {
      dispatch(reinitialiserRecherche());
    };
  }, [dispatch]);

  const resultats = filtrerEvenements(evenements, filtres);
  const visibles = resultats.filter(item => item.statut !== "annule" || staff);

  const content = (
    <div className={user ? "evenements" : "evenements evenements_public"}>
      <PageTitle
        title="Tous les événements"
        subtitle="Conférences, ateliers, concerts, salons : trouvez celui qui vous ressemble."
      />

      <SearchCard />

      <ListeEvenements evenements={visibles} filtres={filtres} showStatus={staff} />
    </div>
  );

  if (user) {
    return <AppShell>{content}</AppShell>;
  }
  return <PublicLayout>{content}</PublicLayout>;
}

export default Evenements;