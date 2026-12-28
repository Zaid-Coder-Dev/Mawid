import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { filtrer } from "../../../../store/slices/filtres_slice";
import "./HeroPanneaux.css";

const panneaux = [
  { nom: "Sport", image: "sport", position: "42%", texte: "Matchs, tournois et courses : venez jouer ou encourager votre équipe." },
  { nom: "Concert", image: "concert", position: "42%", texte: "De la scène locale aux grandes soirées : vivez la musique en direct." },
  { nom: "Atelier", image: "atelier", position: "60%", texte: "Peinture, cuisine ou code : apprenez en faisant, en petit groupe." },
  { nom: "Formation", image: "formation", position: "45%", texte: "Développez de nouvelles compétences avec des formateurs." },
  { nom: "Conférence", image: "conference", position: "46%", texte: "Écoutez des intervenants, posez vos questions et rencontrez du monde." },
  { nom: "Salon", image: "salon", position: "55%", texte: "Parcourez les stands et découvrez des métiers, des produits et des idées." },
];

function HeroPanneaux() {
  const [numero, setNumero] = useState(0);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function voir(nom) {
    dispatch(filtrer({ recherche: "", categorie: nom, ville: "", gratuits: false }));
    navigate("/evenements");
  }

  function activer(index, nom) {
    if (index === numero) {
      voir(nom);
    } else {
      setNumero(index);
    }
  }

  return (
    <div className="panneaux">
      {panneaux.map((item, index) => (
        <div
          key={item.nom}
          className={index === numero ? "panneau panneau_ouvert" : "panneau"}
          style={{
            backgroundImage: "url(" + process.env.PUBLIC_URL + "/images/hero/" + item.image + ".jpg)",
            backgroundPosition: item.position,
          }}
          role="button"
          tabIndex={0}
          aria-label={index === numero ? "Voir les événements : " + item.nom : "Afficher la catégorie " + item.nom}
          onMouseEnter={() => setNumero(index)}
          onClick={() => activer(index, item.nom)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              activer(index, item.nom);
            }
          }}
        >
          <div className="panneau_titre">{item.nom}</div>
          {index === numero ? (
            <div className="panneau_details">
              <h2>{item.nom}</h2>
              <p>{item.texte}</p>
              <div className="panneau_indication">
                Explorer cette catégorie
                <span aria-hidden="true">→</span>
              </div>
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}

export default HeroPanneaux;
