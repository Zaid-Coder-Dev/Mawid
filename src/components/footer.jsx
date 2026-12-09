import { Link } from "react-router-dom";
import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <p>&copy; 2026 Mawid · Chaque événement mérite sa place</p>
      <nav className="footer_links">
        <Link to="/">Accueil</Link>
        <Link to="/evenements">Événements</Link>
      </nav>
    </footer>
  );
}