import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { PrimaryButton } from "../../../../components/buttons";
import { EmailInput } from "../../../../components/inputs";
import { demanderReinitialisation } from "../../../../store/slices/auth_slice";
import "./MotDePasseOublie.css";
import Background from "../../../../components/Background";
import AuthPanel from "../components/AuthPanel";
import AuthBrand from "../components/AuthBrand";
import OublieArt from "./components/OublieArt";

export default function MotDePasseOublie() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleform(e) {
    e.preventDefault();

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const emailClean = email.trim().toLowerCase();

    if (!regexEmail.test(emailClean)) {
      setError("E-mail invalide.");
      return;
    }

    const code = String(Math.floor(100000 + Math.random() * 900000));
    dispatch(demanderReinitialisation({ email: emailClean, code: code }));
    navigate("/lien-envoye");
  }

  return (
    <div className="oublie_page">
      <Background />
      <div className="oublie_form_side">
        <AuthBrand />
        <div className="oublie_box">
          <h1>Mot de passe oublié ?</h1>
          <p className="oublie_sub">Entrez votre e-mail, nous vous envoyons un code pour changer votre mot de passe.</p>
          <form className="oublie_form" onSubmit={handleform} noValidate>
            <div>
              <EmailInput value={email} label="E-mail" placeholder="nom@exemple.com" onChange={(e) => setEmail(e.target.value)} />
              {error && <p className="oublie_field_error">{error}</p>}
            </div>
            <PrimaryButton text="Envoyer le code" />
          </form>
          <p className="oublie_footer"><Link to="/connexion">Retour à la connexion</Link></p>
        </div>
      </div>
      <AuthPanel titre="Pas de panique, on s'en occupe.">
        <OublieArt />
      </AuthPanel>
    </div>
  );
}