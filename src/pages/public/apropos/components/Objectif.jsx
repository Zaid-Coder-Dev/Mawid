import "./Objectif.css";

function Objectif() {
  return (
    <section className="objectif">
      <img
        className="objectif_image"
        src={process.env.PUBLIC_URL + "/images/evenements/atelier-design-thinking.jpg"}
        alt=""
      />
      <div className="objectif_text">
        <h2 className="apropos_title">Notre objectif</h2>
        <p className="apropos_lead">
          Réunir au même endroit la recherche, l’inscription et le paiement, et simplifier le travail des organisateurs.
        </p>
      </div>
    </section>
  );
}

export default Objectif;
