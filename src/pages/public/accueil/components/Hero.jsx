import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { EventCard } from "../../../../components/cards";
import { categories, getVilles } from "../../../../data/lists";
import { filtrer } from "../../../../store/slices/filtres_slice";
import "./Hero.css";

function Hero() {
  const [categorie, setCategorie] = useState("Tous");
  const [ville, setVille] = useState("");
  const evenements = useSelector((state) => state.evenements);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const vedette = evenements.find((item) => item.statut === "publie");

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
          <select className="hero_select" value={categorie} onChange={(e) => setCategorie(e.target.value)}>
            <option value="Tous">Catégorie</option>
            {categories.map((item) => (
              <option key={item.value} value={item.value}>{item.label}</option>
            ))}
          </select>
          <select className="hero_select" value={ville} onChange={(e) => setVille(e.target.value)}>
            <option value="">Ville</option>
            {getVilles(evenements).map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
          <button className="hero_search_button" onClick={chercher}>→</button>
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
