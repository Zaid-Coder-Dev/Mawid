import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { PrimaryButton, SecondaryButton } from "../../../../components/buttons";
import { TextInput } from "../../../../components/inputs";
import { Popup } from "../../../../components/popups";
import { verifierCode } from "../../../../store/public/public_ac";
import "./LienEnvoye.css";

export default function LienEnvoye() {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(true);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const utilisateurs = useSelector((state) => state.public.utilisateurs);
  const reinitialisation = useSelector((state) => state.public.reinitialisation);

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

  if (!reinitialisation) {
    return (
      <div className="envoye_page">
        <div className="envoye_form_side">
          <div className="envoye_box">
            <h1>Aucune demande</h1>
            <p className="envoye_sub">Faites d'abord une demande de réinitialisation.</p>
            <p className="envoye_footer"><Link to="/mot-de-passe-oublie">Mot de passe oublié ?</Link></p>
          </div>
        </div>
        <div className="envoye_art_side"></div>
      </div>
    );
  }

  const compteExiste = utilisateurs.some((u) => u.email === reinitialisation.email);

  return (
    <div className="envoye_page">
      <div className="envoye_form_side">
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
        </div>
      </div>
      <div className="envoye_art_side"></div>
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