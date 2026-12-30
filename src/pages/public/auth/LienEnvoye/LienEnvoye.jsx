import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { PrimaryButton, SecondaryButton } from "../../../../components/buttons";
import { TextInput } from "../../../../components/inputs";
import { Popup } from "../../../../components/popups";
import { verifierCode } from "../../../../store/slices/auth_slice";
import "./LienEnvoye.css";
import Background from "../../../../components/Background";
import AuthPanel from "../components/AuthPanel";
import AuthBrand from "../components/AuthBrand";
import EnvoyeArt from "./components/EnvoyeArt";

export default function LienEnvoye() {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(true);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const utilisateurs = useSelector((state) => state.auth.utilisateurs);
  const reinitialisation = useSelector((state) => state.auth.reinitialisation);

  function handleform(e) {
    e.preventDefault();

    if (code.trim() === "") {
      setError("Entrez le code.");
      return;
    }
    if (code.trim() !== reinitialisation.code) {
      setError("Code incorrect.");
      return;
    }

    dispatch(verifierCode());
    navigate("/nouveau-mot-de-passe", { replace: true });
  }

  let content;

  if (!reinitialisation) {
    content = (
      <div className="envoye_box">
        <h1>Aucune demande</h1>
        <p className="envoye_sub">Faites d'abord une demande de réinitialisation.</p>
        <p className="envoye_footer"><Link to="/mot-de-passe-oublie">Mot de passe oublié ?</Link></p>
      </div>
    );
  } else {
    const compteExiste = utilisateurs.some((u) => u.email === reinitialisation.email);

    content = (
      <div className="envoye_box">
        <h1>Entrez le code</h1>
        <p className="envoye_sub">
          Si un compte existe pour {reinitialisation.email}, un code à 6 chiffres vient d'être envoyé.
        </p>
        <form className="envoye_form" onSubmit={handleform} noValidate>
          <div>
            <TextInput value={code} label="Code" placeholder="6 chiffres" onChange={(e) => setCode(e.target.value)} />
            {error && <p className="envoye_field_error">{error}</p>}
          </div>
          <PrimaryButton text="Valider le code" />
        </form>
        <div className="envoye_again">
          <SecondaryButton text="Ouvrir la boîte mail (simulation)" onClick={() => setModalOpen(true)} />
        </div>
        <p className="envoye_footer"><Link to="/connexion">Retour à la connexion</Link></p>
        {modalOpen && (
          <Popup
            title="Boîte mail (simulation)"
            body={compteExiste ? "Votre code est " + reinitialisation.code : "Aucun message reçu."}
            confirmLabel="Fermer"
            onConfirm={() => setModalOpen(false)}
          />
        )}
      </div>
    );
  }

  return (
    <div className="envoye_page">
      <Background />
      <div className="envoye_form_side">
        <AuthBrand />
        {content}
      </div>
      <AuthPanel titre="Votre code arrive.">
        <EnvoyeArt code={code} />
      </AuthPanel>
    </div>
  );
}
