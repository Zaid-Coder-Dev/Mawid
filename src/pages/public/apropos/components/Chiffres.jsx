import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { categories, getVilles } from "../../../../data/lists";
import "./Chiffres.css";

function Compteur(props) {
  const [valeur, setValeur] = useState(0);

  useEffect(() => {
    let n = 0;
    const id = setInterval(() => {
      n = n + 1;
      setValeur(n);
      if (n >= props.total) {
        clearInterval(id);
      }
    }, 140);
    return () => clearInterval(id);
  }, [props.total]);

  return (
    <div className="chiffres_item">
      <div className="chiffres_value">{valeur}</div>
      <div className="chiffres_label">{props.label}</div>
    </div>
  );
}

function Chiffres() {
  const evenements = useSelector((state) => state.evenements);
  const intervenants = useSelector((state) => state.intervenants);

  return (
    <section className="chiffres apropos_reveal">
      <Compteur total={evenements.length} label="événements" />
      <Compteur total={getVilles(evenements).length} label="villes" />
      <Compteur total={categories.length} label="catégories" />
      <Compteur total={intervenants.length} label="intervenants" />
    </section>
  );
}

export default Chiffres;
