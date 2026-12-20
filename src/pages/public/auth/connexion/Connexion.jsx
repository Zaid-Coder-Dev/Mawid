import "./Connexion.css";
import Background from "../../../../components/Background";
import AuthPanel from "../components/AuthPanel";
import AuthBrand from "../components/AuthBrand";
import ConnexionArt from "./components/ConnexionArt";

import { Link } from "react-router-dom";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { connecter } from "../../../../store/slices/auth_slice";

import { PrimaryButton } from "../../../../components/buttons";
import { EmailInput, PasswordInput } from "../../../../components/inputs";
import { Banner } from "../../../../components/messages";


export default function Connexion() {
  const dispatch = useDispatch();
  const utilisateurs = useSelector((state) => state.auth.utilisateurs);
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [error, setError] = useState("");  
  const navigate= useNavigate();


  function handleform(e) {
    e.preventDefault();
    setEmailError("");
    setPasswordError("");
    setError("");

    let valid = true;

    if (email === "") {
      setEmailError("Entrez votre e-mail.");
      valid = false;
    }
    if (password === "") {
      setPasswordError("Entrez votre mot de passe.");
      valid = false;
    }
    if (!valid) return;

    const user = utilisateurs.find((u) => u.email === email && u.motDePasse === password);
    if (!user) {
      setError("E-mail ou mot de passe incorrect.");
      return;
    }
    if (user.statut === "suspendu") {
      setError("Votre compte est suspendu.");
      return;
    }


    dispatch(connecter(user));
    navigate(`/${user.role}/dashboard`, { replace: true });
  }




  return (
    <div className="connexion_page">
      <Background />
      <div className="connexion_form_side">
        <AuthBrand />
        <div className="connexion_box">
          <h1>Bon retour</h1>
          <p className="connexion_sub">Connectez-vous pour retrouver vos événements.</p>

          <form className="connexion_form" onSubmit={handleform} noValidate>
            {error && <Banner tone="error" text={error} />}
            <div>
              <EmailInput value={email} label="E-mail" placeholder="nom@exemple.com" onChange={(e) => setEmail(e.target.value)} />
              {emailError && <p className="connexion_field_error">{emailError}</p>}
            </div>
            <div>
              <PasswordInput value={password} label="Mot de passe" placeholder="••••••••" onChange={(e) => setPassword(e.target.value)} />
              {passwordError && <p className="connexion_field_error">{passwordError}</p>}
            </div>
            <Link to="/mot-de-passe-oublie" className="connexion_forgot">Mot de passe oublié ?</Link>
            <PrimaryButton text="Se connecter" />
          </form>

          <p className="connexion_footer">Pas encore de compte ? <Link to="/creer-un-compte">Créer un compte</Link></p>
        </div>
      </div>
      <AuthPanel titre="Vos événements vous attendent.">
        <ConnexionArt />
      </AuthPanel>
    </div>
  );
}