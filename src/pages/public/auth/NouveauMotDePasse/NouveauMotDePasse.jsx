import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { PrimaryButton } from "../../../../components/buttons";
import { PasswordInput } from "../../../../components/inputs";
import { changerMotDePasse , connecter } from "../../../../store/slices/auth_slice";
import "./NouveauMotDePasse.css";
import Background from "../../../../components/Background";
import AuthPanel from "../components/AuthPanel";
import AuthBrand from "../components/AuthBrand";
import NouveauArt from "./components/NouveauArt";

export default function NouveauMotDePasse() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState({});
  const utilisateurs = useSelector((state) => state.auth.utilisateurs);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const reinitialisation = useSelector((state) => state.auth.reinitialisation);

  function handleform(e) {
    e.preventDefault();

    const newErrors = {};
    if (password.length < 8) newErrors.password = "Au moins 8 caractères.";
    if (confirm !== password) newErrors.confirm = "Les mots de passe ne sont pas identiques.";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    dispatch(changerMotDePasse({ email: reinitialisation.email, motDePasse: password }));

    const user = utilisateurs.find((u) => u.email === reinitialisation.email);

    if (!user || user.statut === "suspendu") {
      navigate("/connexion", { replace: true });
      return;
    }

    dispatch(connecter(Object.assign({}, user, {
      motDePasse: password
    })));
    navigate(`/${user.role}/dashboard`, { replace: true });
  }

  let content;

  if (!reinitialisation || !reinitialisation.verifie) {
    content = (
      <div className="nouveau_box">
        <h1>Lien invalide</h1>
        <p className="nouveau_sub">Faites d'abord une demande de réinitialisation.</p>
        <p className="nouveau_footer"><Link to="/mot-de-passe-oublie">Mot de passe oublié ?</Link></p>
      </div>
    );
  } else {
    content = (
      <div className="nouveau_box">
        <h1>Nouveau mot de passe</h1>
        <p className="nouveau_sub">Choisissez un nouveau mot de passe pour votre compte.</p>
        <form className="nouveau_form" onSubmit={handleform} noValidate>
          <div>
            <PasswordInput value={password} label="Nouveau mot de passe" placeholder="••••••••" onChange={(e) => setPassword(e.target.value)} />
            {errors.password && <p className="nouveau_field_error">{errors.password}</p>}
          </div>
          <div>
            <PasswordInput value={confirm} label="Confirmer le mot de passe" placeholder="••••••••" onChange={(e) => setConfirm(e.target.value)} />
            {errors.confirm && <p className="nouveau_field_error">{errors.confirm}</p>}
          </div>
          <PrimaryButton text="Enregistrer" />
        </form>
        <p className="nouveau_footer"><Link to="/connexion">Retour à la connexion</Link></p>
      </div>
    );
  }

  return (
    <div className="nouveau_page">
      <Background />
      <div className="nouveau_form_side">
        <AuthBrand />
        {content}
      </div>
      <AuthPanel titre="Un nouveau départ.">
        <NouveauArt password={password} confirm={confirm} />
      </AuthPanel>
    </div>
  );
}
