import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { PrimaryButton } from "../../../../components/buttons";
import { TextInput, EmailInput, PasswordInput, Radio } from "../../../../components/inputs";
import { ajouterUtilisateur, connecter } from "../../../../store/slices/auth_slice";
import "./CreerCompte.css";
import Background from "../../../../components/Background";
import AuthPanel from "../components/AuthPanel";
import AuthBrand from "../components/AuthBrand";
import CreerArt from "./components/CreerArt";

export default function CreerCompte() {
  const [prenom, setPrenom] = useState("");
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [role, setRole] = useState("participant");

  const [errors, setErrors] = useState({});

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const utilisateurs = useSelector((state) => state.auth.utilisateurs);

  function handleform(e) {
    e.preventDefault();

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const emailClean = email.trim().toLowerCase();
    const newErrors = {};

    if (prenom.trim() === "") newErrors.prenom = "Entrez votre prénom.";
    if (nom.trim() === "") newErrors.nom = "Entrez votre nom.";

    if (!regexEmail.test(emailClean)) {
      newErrors.email = "E-mail invalide.";
    } else if (utilisateurs.some((u) => u.email.toLowerCase() === emailClean)) {
      newErrors.email = "Cet e-mail est déjà utilisé.";
    }

    if (password.length < 8) {
      newErrors.password = "Au moins 8 caractères.";
    }
    if (confirm !== password) {
      newErrors.confirm = "Les mots de passe ne sont pas identiques.";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const user = {
      id: utilisateurs.at(-1).id + 1,
      prenom: prenom.trim(),
      nom: nom.trim(),
      email: emailClean,
      motDePasse: password,
      telephone: "",
      ville: "",
      photo: "",
      role: role,
      statut: "actif",
      dateInscription: new Date().toISOString().slice(0, 10),
    };

    dispatch(ajouterUtilisateur(user));
    dispatch(connecter(user));
    navigate(`/${user.role}/dashboard`, { replace: true });
  }

  return (
    <div className="creer_page">
      <Background />
      <div className="creer_form_side">
        <AuthBrand />
        <div className="creer_box">
          <h1>Créer un compte</h1>
          <p className="creer_sub">Rejoignez la communauté Mawid.</p>
          <form className="creer_form" onSubmit={handleform} noValidate>
            <div className="creer_row">
              <div>
                <TextInput value={prenom} label="Prénom" placeholder="Ex. Nadia" onChange={(e) => setPrenom(e.target.value)} />
                {errors.prenom && <p className="creer_field_error">{errors.prenom}</p>}
              </div>
              <div>
                <TextInput value={nom} label="Nom" placeholder="Ex. Benali" onChange={(e) => setNom(e.target.value)} />
                {errors.nom && <p className="creer_field_error">{errors.nom}</p>}
              </div>
            </div>
            <div>
              <EmailInput value={email} label="E-mail" placeholder="nom@exemple.com" onChange={(e) => setEmail(e.target.value)} />
              {errors.email && <p className="creer_field_error">{errors.email}</p>}
            </div>
            <div className="creer_row">
              <div>
                <PasswordInput value={password} label="Mot de passe" placeholder="••••••••" onChange={(e) => setPassword(e.target.value)} />
                {errors.password && <p className="creer_field_error">{errors.password}</p>}
              </div>
              <div>
                <PasswordInput value={confirm} label="Confirmer" placeholder="••••••••" onChange={(e) => setConfirm(e.target.value)} />
                {errors.confirm && <p className="creer_field_error">{errors.confirm}</p>}
              </div>
            </div>
            <div className="creer_role">
              <span>Je veux</span>
              <div className="creer_cards">
                <div
                  className={role === "participant" ? "creer_card creer_card_on" : "creer_card"}
                  onClick={() => setRole("participant")}
                >
                  <Radio name="role" value="participant" label="Participer" checked={role === "participant"} onChange={(e) => setRole(e.target.value)} />
                  <p>Découvrir des événements et m'y inscrire</p>
                </div>
                <div
                  className={role === "organisateur" ? "creer_card creer_card_on" : "creer_card"}
                  onClick={() => setRole("organisateur")}
                >
                  <Radio name="role" value="organisateur" label="Organiser" checked={role === "organisateur"} onChange={(e) => setRole(e.target.value)} />
                  <p>Créer et gérer mes événements</p>
                </div>
              </div>
            </div>
            <PrimaryButton text="Créer mon compte" />
          </form>
          <p className="creer_footer">Déjà un compte ? <Link to="/connexion">Se connecter</Link></p>
        </div>
      </div>
      <AuthPanel titre="Rejoignez la communauté Mawid.">
        <CreerArt />
      </AuthPanel>
    </div>
  );
}