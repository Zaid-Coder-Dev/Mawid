import "./Equipe.css";

const membres = [
  { nom: "Zaid", role: "Pages publiques" },
  { nom: "Saad", role: "Organisateur" },
  { nom: "Omar", role: "Participant" },
  { nom: "Amina", role: "Administrateur" },
];

function Equipe() {
  return (
    <section className="equipe">
      <h2 className="apropos_title">L’équipe</h2>
      <div className="equipe_grid">
        {membres.map((item) => (
          <div key={item.nom} className="equipe_carte">
            <div className="equipe_rond">{item.nom[0]}</div>
            <div className="equipe_nom">{item.nom}</div>
            <div className="equipe_role">{item.role}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Equipe;
