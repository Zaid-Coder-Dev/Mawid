import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import PageTitle from "../../../components/titles";
import { Card } from "../../../components/cards";
import { PrimaryButton, SecondaryButton } from "../../../components/buttons";
import {
  createEvent,
  selectCurrentUser,
} from "../../../store/slices/evenements_slice";
import Stepper from "./Stepper";
import StepInfos from "./StepInfos";
import StepSessions from "./StepSessions";
import StepPrix from "./StepPrix";
import StepApercu from "./StepApercu";
import PreviewCard from "./PreviewCard";
import "./CreerEvenement.css";

function CreerEvenement() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const utilisateur = useSelector(selectCurrentUser);

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    titre: "",
    categorie: "Atelier",
    lieu: "",
    description: "",
    dateDebut: "",
    heureDebut: "09:00",
    dateFin: "",
    heureFin: "17:00",
    image: null,        // File (pour l'upload réel)
    imageUrl: null,     // ✅ URL objet pour l'aperçu
    sessions: [],
    prix: 100,
    capacite: 30,
    estGratuit: false,
    validationManuelle: false,
  });

  // ✅ Libère l'URL objet quand elle change ou au démontage
  useEffect(() => {
    return () => {
      if (formData.imageUrl) URL.revokeObjectURL(formData.imageUrl);
    };
  }, [formData.imageUrl]);

  function handleChange(field, value) {
    // ✅ Cas spécial : quand on change l'image, on crée une URL objet
    if (field === "image") {
      // Révoque l'ancienne URL
      if (formData.imageUrl) URL.revokeObjectURL(formData.imageUrl);

      const url = value ? URL.createObjectURL(value) : null;
      setFormData((prev) => ({ ...prev, image: value, imageUrl: url }));
      return;
    }
    setFormData((prev) => ({ ...prev, [field]: value }));
  }

  function canGoNext() {
    if (step === 1) {
      return (
        formData.titre.trim() !== "" &&
        formData.lieu.trim() !== "" &&
        formData.dateDebut !== "" &&
        formData.dateFin !== ""
      );
    }
    if (step === 2) {
      return formData.sessions.length > 0;
    }
    if (step === 3) {
      return Number(formData.capacite) > 0;
    }
    return true;
  }

  function handleSubmit(statut) {
    if (!utilisateur) {
      alert("Aucun utilisateur connecté.");
      return;
    }

    dispatch(
      createEvent({
        ...formData,
        // ✅ On ne stocke pas l'URL objet (temporaire) dans le store
        imageUrl: undefined,
        image:
          formData.imageUrl ||
          "/images/evenements/" +
            formData.categorie.toLowerCase() +
            ".svg",
        capacite: Number(formData.capacite),
        prix: formData.estGratuit ? 0 : Number(formData.prix),
        organisateurId: utilisateur.id,
        inscrits: 0,
        capaciteMax: Number(formData.capacite),
        statut: statut,
        ville: formData.lieu.split(",")[0]?.trim() || "Ville",
      })
    );
    navigate("/organisateur/evenements");
  }

  return (
    <div className="creer_page">
      <div className="creer_header">
        <PageTitle
          title="Créer un événement"
          subtitle={
            "Étape " +
            step +
            " sur 4 : " +
            (step === 1
              ? "les informations de base"
              : step === 2
              ? "les sessions du programme"
              : step === 3
              ? "le prix et la capacité"
              : "vérifiez et publiez")
          }
          backTo={{
            text: "Mes événements",
            to: "/organisateur/evenements",
          }}
        />
        <SecondaryButton
          text="Enregistrer et quitter"
          onClick={() => navigate("/organisateur/evenements")}
        />
      </div>

      <Stepper etape={step} onChange={setStep} />

      <div className="creer_grid">
        <Card>
          {step === 1 && (
            <StepInfos formData={formData} onChange={handleChange} />
          )}
          {step === 2 && (
            <StepSessions formData={formData} onChange={handleChange} />
          )}
          {step === 3 && (
            <StepPrix formData={formData} onChange={handleChange} />
          )}
          {step === 4 && (
            <StepApercu formData={formData} onChangeStep={setStep} />
          )}

          <div className="creer_actions">
            {step > 1 ? (
              <SecondaryButton
                text="← Retour"
                onClick={() => setStep(step - 1)}
              />
            ) : (
              <SecondaryButton
                text="Annuler"
                onClick={() => navigate("/organisateur/evenements")}
              />
            )}

            <div className="creer_actions_right">
              {step === 4 && (
                <SecondaryButton
                  text="Enregistrer comme brouillon"
                  onClick={() => handleSubmit("brouillon")}
                />
              )}
              {step < 4 ? (
                <PrimaryButton
                  text={
                    "Continuer : " +
                    (step === 1
                      ? "Sessions"
                      : step === 2
                      ? "Prix et capacité"
                      : "Aperçu") +
                    " →"
                  }
                  onClick={() => {
                    if (!canGoNext()) {
                      alert("Veuillez compléter les champs obligatoires.");
                      return;
                    }
                    setStep(step + 1);
                  }}
                />
              ) : (
                <PrimaryButton
                  text="Publier l'événement"
                  onClick={() => handleSubmit("publie")}
                />
              )}
            </div>
          </div>
        </Card>

        <PreviewCard formData={formData} />
      </div>
    </div>
  );
}

export default CreerEvenement;