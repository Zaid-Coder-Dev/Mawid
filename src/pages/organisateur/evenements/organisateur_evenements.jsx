import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import PageTitle from "../../../components/titles";
import { EventCard } from "../../../components/cards";
import { PrimaryButton } from "../../../components/buttons";
import { Segmented, SearchInput } from "../../../components/inputs";
import { FilterPills } from "../../../components/navigation";
import { EmptyState } from "../../../components/messages";
import {
  selectCurrentUser,
  selectEvenements,
} from "../../../store/slices/evenements_slice";
import CalendarGrid from "./CalendarGrid";
import "./Evenements.css";

function OrganisateurEvenements() {
  const navigate = useNavigate();
  const utilisateur = useSelector(selectCurrentUser);
  const evenements = useSelector(selectEvenements);

  const [vue, setVue] = useState("cartes");
  const [sousVueCal, setSousVueCal] = useState("mois");
  const [filtreStatut, setFiltreStatut] = useState("tous");
  const [recherche, setRecherche] = useState("");

  const mesEvenements = utilisateur
    ? evenements.filter(
        (e) => Number(e.organisateurId) === Number(utilisateur.id)
      )
    : [];

  const statuts = [
    { value: "tous", label: "Tous" },
    { value: "brouillon", label: "Brouillon" },
    { value: "publie", label: "Publié" },
    { value: "complet", label: "Complet" },
    { value: "encours", label: "En cours" },
    { value: "termine", label: "Terminé" },
    { value: "annule", label: "Annulé" },
  ];

  const normaliser = (str) =>
    (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

  const evenementsFiltres = mesEvenements.filter((e) => {
    const okStatut = filtreStatut === "tous" || e.statut === filtreStatut;
    const okRecherche =
      recherche === "" ||
      normaliser(e.titre).includes(normaliser(recherche));
    return okStatut && okRecherche;
  });

  return (
    <div className="evenements_page">
      <div className="evenements_header">
        <PageTitle
          title="Mes événements"
          subtitle={mesEvenements.length + " événements"}
        />
        <div className="evenements_header_actions">
          <Segmented
            options={[
              { value: "cartes", label: "Cartes" },
              { value: "calendrier", label: "Calendrier" },
            ]}
            value={vue}
            onChange={setVue}
          />
          <PrimaryButton
            text="+ Créer un événement"
            onClick={() => navigate("/organisateur/evenements/nouveau")}
          />
        </div>
      </div>

      <div className="evenements_filtres">
        <FilterPills
          items={statuts}
          value={filtreStatut}
          onChange={setFiltreStatut}
        />
        <SearchInput
          placeholder="Rechercher..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
      </div>

      {vue === "cartes" && (
        <div className="evenements_grid">
          {evenementsFiltres.map((evt) => (
            <div
              key={evt.id}
              className="evenements_grid_item"
              onClick={() => navigate("/organisateur/evenements/" + evt.id)}
            >
              <EventCard event={evt} showStatus={true} />
            </div>
          ))}

          <div
            className="evenements_creer_case"
            onClick={() => navigate("/organisateur/evenements/nouveau")}
          >
            <div className="evenements_creer_plus">+</div>
            <div className="evenements_creer_texte">Créer un événement</div>
          </div>

          {evenementsFiltres.length === 0 && (
            <EmptyState
              title="Aucun événement"
              text="Aucun événement ne correspond à ce filtre."
            />
          )}
        </div>
      )}

      {vue === "calendrier" && (
        <CalendarGrid
          events={evenementsFiltres}
          sousVue={sousVueCal}
          onChangeSousVue={setSousVueCal}
          onNavigate={(id) => navigate("/organisateur/evenements/" + id)}
        />
      )}
    </div>
  );
}

export default OrganisateurEvenements;