import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { EventCard } from "../../../../components/cards";
import { Select } from "../../../../components/inputs";
import { IconButton } from "../../../../components/buttons";
import { categories, getVilles } from "../../../../data/lists";
import { filtrer } from "../../../../store/slices/filtres_slice";
import "./Hero.css";

function Hero() {

  const [categorie, setCategorie] = useState("Tous");
  const [ville, setVille] = useState("");
  const evenements = useSelector((state) => state.evenements.evenements);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const vedette = evenements.find((item) => item.statut === "publie");

  const optionsCategorie = [{ value: "Tous", label: "Catégorie" }];
  for (let i = 0; i < categories.length; i++) {
    optionsCategorie.push(categories[i]);
  }

  const villes = getVilles(evenements);
  const optionsVille = [{ value: "", label: "Ville" }];
  for (let i = 0; i < villes.length; i++) {
    optionsVille.push({ value: villes[i], label: villes[i] });
  }

  function chercher() {
    dispatch(filtrer({ recherche: "", categorie: categorie, ville: ville, gratuits: false }));
    navigate("/evenements");
  }

  return (
    <section className="hero">
      <div className="hero_left">
        <h1 className="hero_title">Trouvez l’événement qui vous ressemble.</h1>
        <p className="hero_text">Découvrez, réservez et suivez vos événements au même endroit, gratuits ou payants.</p>
        <div className="hero_search">
          <Select options={optionsCategorie} value={categorie} onChange={(e) => setCategorie(e.target.value)} />
          <Select options={optionsVille} value={ville} onChange={(e) => setVille(e.target.value)} />
          <IconButton label="Rechercher" icon="→" onClick={chercher} />
        </div>
      </div>
      <div className="hero_right">
        <div className="hero_circle" />
        <div className="hero_ring" />
      </div>
      {vedette ? (
        <div className="hero_card">
          <EventCard event={vedette} />
        </div>
      ) : null}
    </section>
  );
}

export default Hero;