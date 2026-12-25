import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { PrimaryButton, SecondaryButton } from "../../../../components/buttons";
import "./AproposFin.css";

function AproposFin() {
  const user = useSelector((state) => state.auth.utilisateur);
  const navigate = useNavigate();

  return (
    <section className="fin apropos_reveal">
      <div className="fin_ring"></div>
      <div className="fin_dot"></div>
      <h2 className="fin_title">Prêt à vous retrouver ?</h2>
      <p className="fin_text">Découvrez les prochains événements, ou créez le vôtre.</p>
      <div className="fin_buttons">
        <PrimaryButton text="Voir les événements" onClick={() => navigate("/evenements")} />
        {user ? null : <SecondaryButton text="Créer un compte" onClick={() => navigate("/creer-un-compte")} />}
      </div>
    </section>
  );
}

export default AproposFin;
