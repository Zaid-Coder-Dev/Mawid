import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import AppShell from "../../../layouts/AppShell";
import PublicLayout from "../../../layouts/PublicLayout";
import { PrimaryButton, SecondaryButton } from "../../../components/buttons";
import "./NotFound.css";

function NotFound() {
  const user = useSelector((state) => state.auth.utilisateur);
  const navigate = useNavigate();

  const content = (
    <div className="notfound">
      <div className="notfound_number">
        <span>4</span>
        <span className="notfound_ring"></span>
        <span>4</span>
      </div>
      <h1 className="notfound_title">Cette page s’est perdue en route.</h1>
      <p className="notfound_text">L’adresse n’existe pas ou a été déplacée. Revenez à l’accueil, ou découvrez les prochains événements.</p>
      <div className="notfound_buttons">
        <PrimaryButton text="Retour à l’accueil" onClick={() => navigate("/")} />
        <SecondaryButton text="Voir les événements" onClick={() => navigate("/evenements")} />
      </div>
    </div>
  );

  if (user) {
    return <AppShell>{content}</AppShell>;
  }
  return <PublicLayout>{content}</PublicLayout>;
}

export default NotFound;
