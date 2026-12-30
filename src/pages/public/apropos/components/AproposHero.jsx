import "./AproposHero.css";

function AproposHero() {
  return (
    <section className="apropos_hero">
      <div className="apropos_hero_text">
        <h1 className="apropos_hero_title">
          À propos de Mawid <span>موعد</span>
        </h1>
        <p className="apropos_lead">
          Mawid veut dire « rendez-vous ». C’est une plateforme pour découvrir et organiser des événements.
        </p>
        <p className="apropos_hero_motto">Chaque événement mérite sa place.</p>
      </div>
      <div className="apropos_hero_video">
        <video
          src={process.env.PUBLIC_URL + "/videos/mawid-demo.mp4"}
          controls
          preload="metadata"
          playsInline
        />
      </div>
    </section>
  );
}

export default AproposHero;