import "./Equipe.css";

const membres = [
  { prenom: "Saad", nom: "ENNALI", couleur: "#525c3c", fond: "#e9ecdf" },
  { prenom: "Omar", nom: "EL GAZI", couleur: "#2f5041", fond: "#dcece4" },
  { prenom: "Amina", nom: "ELOUAHABI", couleur: "#5b3f66", fond: "#eee2f3" },
  { prenom: "Zaid", nom: "EL KHAMLICHI", couleur: "#9b2f3d", fond: "#f8e0e3" },
];

function Equipe() {
  return (
    <section className="equipe">
      <h2 className="apropos_title">L’équipe</h2>
      <div className="equipe_photo">
        <img
          src={process.env.PUBLIC_URL + "/images/equipe.png"}
          alt="L’équipe Mawid, de gauche à droite : Saad, Omar, Amina et Zaid"
        />
        <ul className="equipe_noms">
          {membres.map((item) => (
            <li key={item.prenom} style={{ "--couleur": item.couleur, "--fond": item.fond }}>
              <span className="equipe_nom">{item.prenom} {item.nom}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Equipe;