import "./Hero.css";
import HeroPanneaux from "./HeroPanneaux";

function Hero() {
  return (
    <section className="hero">
      <div className="hero_haut">
        <h1 className="hero_title">Trouvez l’événement qui vous ressemble.</h1>
      </div>
      <HeroPanneaux />
    </section>
  );
}

export default Hero;
