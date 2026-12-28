import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { PrimaryButton, IconButton } from "../../../../components/buttons";
import { filtrer } from "../../../../store/slices/filtres_slice";
import "./HeroCartes.css";

const cartes = [
  { nom: "Sport", image: "sport", texte: "Entrez sur le terrain.", couleur: "var(--cat-sport)" },
  { nom: "Concert", image: "concert", texte: "Vivez la musique en direct.", couleur: "var(--coral)" },
  { nom: "Atelier", image: "atelier", texte: "Créez de vos mains.", couleur: "var(--cat-atelier)" },
  { nom: "Formation", image: "formation", texte: "Apprenez et avancez.", couleur: "var(--cat-formation)" },
  { nom: "Conférence", image: "conference", texte: "Écoutez et échangez.", couleur: "var(--indigo)" },
  { nom: "Salon", image: "salon", texte: "Venez découvrir.", couleur: "var(--cat-salon)" },
];

function HeroCartes() {
  const [numero, setNumero] = useState(2);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function voir(nom) {
    dispatch(filtrer({ recherche: "", categorie: nom, ville: "", gratuits: false }));
    navigate("/evenements");
  }

  return (
    <div className="cartes">
      <div className="cartes_rangee">
        {cartes.map((item, index) => (
          <div
            key={item.nom}
            className={index === numero ? "carte carte_active" : "carte"}
            style={{
              backgroundColor: item.couleur,
              backgroundImage: "url(" + process.env.PUBLIC_URL + "/images/hero/" + item.image + ".jpg)",
            }}
            onClick={() => setNumero(index)}
          >
            <div className="carte_bas">
              <h2 className="carte_nom">{item.nom}</h2>
              {index === numero ? (
                <div className="carte_details">
                  <p>{item.texte}</p>
                  <PrimaryButton text="Voir les événements" onClick={() => voir(item.nom)} />
                </div>
              ) : null}
            </div>
          </div>
        ))}
      </div>
      <div className="cartes_controles">
        <IconButton label="Précédent" icon="←" onClick={() => setNumero((numero + cartes.length - 1) % cartes.length)} />
        <span>0{numero + 1} / 0{cartes.length}</span>
        <IconButton label="Suivant" icon="→" onClick={() => setNumero((numero + 1) % cartes.length)} />
      </div>
    </div>
  );
}

export default HeroCartes;
