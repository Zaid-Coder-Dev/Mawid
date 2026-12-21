import { Link, useNavigate } from "react-router-dom";
import Background from "../components/Background";
import ThemeToggle from "../components/ThemeToggle";
import logoMark from "../assets/logo-mark.png";
import "./PublicLayout.css";

function PublicLayout(props) {
  const navigate = useNavigate();

  return (
    <div className="public_layout">
      <Background />
      <nav className="public_nav">
        <Link to="/" className="public_logo">
          <img src={logoMark} alt="Mawid" />
          Mawid
        </Link>
        <div className="public_links">
          <Link to="/">Accueil</Link>
          <Link to="/evenements">Événements</Link>
          <Link to="/test">Components test</Link>
          <ThemeToggle className="theme_toggle theme_toggle_round" />
          <div className="public_split">
            <button className="public_split_left" onClick={() => navigate("/connexion")}>
              Connexion
            </button>
            <button className="public_split_right" onClick={() => navigate("/creer-un-compte")}>
              Créer un compte
            </button>
          </div>
        </div>
      </nav>
      {props.children}
    </div>
  );
}

export default PublicLayout;