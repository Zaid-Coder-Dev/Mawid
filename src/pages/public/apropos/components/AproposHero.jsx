import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { EventCard } from "../../../../components/cards";
import { Chip } from "../../../../components/tags";
import { PrimaryButton, SecondaryButton } from "../../../../components/buttons";
import "./AproposHero.css";

function AproposHero() {
  const evenements = useSelector((state) => state.evenements);
  const user = useSelector((state) => state.auth.utilisateur);
  const navigate = useNavigate();

  const publies = evenements.filter((item) => item.statut === "publie");
  const deux = [];
  for (let i = 0; i < publies.length && i < 2; i++) {
    deux.push(publies[i]);
  }

  return (
    <section className="apropos_hero">
      <div className="apropos_hero_text">
        <Chip text="À propos de Mawid" />
        <h1 className="apropos_hero_title">
          Tous vos événements, <span>au même endroit.</span>
        </h1>
        <p className="apropos_hero_sub">
          Mawid veut dire « rendez-vous ». C’est une plateforme qui réunit ceux qui organisent des événements et ceux qui veulent y participer : ateliers, conférences, concerts, formations et plus encore.
        </p>
        <div className="apropos_hero_buttons">
          <PrimaryButton text="Voir les événements" onClick={() => navigate("/evenements")} />
          {user ? null : <SecondaryButton text="Créer un compte" onClick={() => navigate("/creer-un-compte")} />}
        </div>
      </div>

      <div className="apropos_hero_stage">
        <div className="apropos_hero_orbit"></div>
        {deux.map((item, index) => (
          <div key={item.id} className={"apropos_hero_float apropos_hero_float_" + (index + 1)}>
            <EventCard event={item} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default AproposHero;
