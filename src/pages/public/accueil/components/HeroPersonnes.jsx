import { useEffect, useState } from "react";
import "./HeroPersonnes.css";

const personnes = [
  { nom: "Sport", image: "sport", couleur: "var(--cat-sport)" },
  { nom: "Concert", image: "concert", couleur: "var(--coral)" },
  { nom: "Atelier", image: "atelier", couleur: "var(--cat-atelier)" },
  { nom: "Conférence", image: "conference", couleur: "var(--indigo)" },
  { nom: "Formation", image: "formation", couleur: "var(--cat-formation)" },
  { nom: "Salon", image: "salon", couleur: "var(--cat-salon)" },
];

function HeroPersonnes() {
  const [numero, setNumero] = useState(0);

  useEffect(() => {
    const minuteur = setTimeout(() => setNumero((numero + 1) % personnes.length), 4000);
    return () => clearTimeout(minuteur);
  }, [numero]);

  return (
    <div className="personnes">
      {personnes.map((item, index) => (
        <div
          key={item.image}
          className={index === numero ? "personne personne_visible" : "personne"}
          style={{ "--teinte": item.couleur }}
        >
          <div className="personne_fond"></div>
          <div className="personne_nom">{item.nom}</div>
          <img
            className={"personne_image personne_" + item.image}
            src={process.env.PUBLIC_URL + "/images/hero/" + item.image + ".webp"}
            alt=""
          />
        </div>
      ))}
    </div>
  );
}

export default HeroPersonnes;
