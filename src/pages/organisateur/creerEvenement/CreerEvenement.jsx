import { addSession } from "../../../store/slices/sessions_slice";
import { ajouterIntervenant } from "../../../store/slices/intervenants_slice";
import { versStore, prochainId } from "../conversionSessions";
import { useState } from "react";
import { Popup } from "../../../components/popups";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import PageTitle from "../../../components/titles";
import { Card } from "../../../components/cards";
import { PrimaryButton, SecondaryButton } from "../../../components/buttons";
import { createEvent } from "../../../store/slices/evenements_slice";
import BarreEtapes from "./BarreEtapes";
import EtapeInfos from "./EtapeInfos";
import EtapeSessions from "./EtapeSessions";
import EtapePrix from "./EtapePrix";
import EtapeApercu from "./EtapeApercu";
import CarteApercu from "./CarteApercu";
import { categories } from "../../../data/lists";
import "./CreerEvenement.css";

function CreerEvenement() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const utilisateur = useSelector((state) => state.auth.utilisateur);
  const evenements = useSelector((state) => state.evenements);
  const sessions = useSelector((state) => state.sessions);
  const intervenants = useSelector((state) => state.intervenants);

  const [step, setStep] = useState(1);
  const [message, setMessage] = useState("");
  const [formData, setFormData] = useState({
    titre: "",
    categorie: "Atelier",
    lieu: "",
    ville: "",
    description: "",
    dateDebut: "",
    heureDebut: "09:00",
    dateFin: "",
    heureFin: "17:00",
    image: null,
    imageUrl: null,
    sessions: [],
    prix: 100,
    capacite: 30,
    estGratuit: false,
    validationManuelle: false,
  });

  function handleChange(field, value) {
    if (field === "image") {
      if (formData.imageUrl) URL.revokeObjectURL(formData.imageUrl);

      const url = value ? URL.createObjectURL(value) : null;
      setFormData((prev) => (Object.assign({}, prev, {
        image: value,
        imageUrl: url
      })));
      return;
    }
    setFormData((prev) => (Object.assign({}, prev, {
      [field]: value
    })));
  }

  function infosCompletes() {
    return (
      formData.titre.trim() !== "" &&
      formData.lieu.trim() !== "" &&
      formData.ville.trim() !== "" &&
      formData.dateDebut !== "" &&
      formData.dateFin !== ""
    );
  }

  function quitter() {
    if (!infosCompletes()) {
      setMessage("Complétez le titre, le lieu, la ville et les dates pour enregistrer un brouillon.");
      return;
    }
    handleSubmit("brouillon");
  }

  function canGoNext() {
    if (step === 1) {
      return infosCompletes();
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
      setMessage("Aucun utilisateur connecté.");
      return;
    }

    const id = prochainId(evenements);
    dispatch(
      createEvent({
        id: id,
        titre: formData.titre,
        description: formData.description,
        categorie: formData.categorie,
        dateDebut: formData.dateDebut + "T" + formData.heureDebut,
        dateFin: formData.dateFin + "T" + formData.heureFin,
        adresse: formData.lieu,
        ville: formData.ville.trim(),
        capaciteMax: Number(formData.capacite),
        prix: formData.estGratuit ? 0 : Number(formData.prix),
        image: formData.imageUrl || categories.find((c) => c.value === formData.categorie).image,
        statut: statut,
        validationManuelle: formData.validationManuelle,
        organisateurId: utilisateur.id,
        inscrits: 0,
      })
    );

    let sessionId = prochainId(sessions);
    let intervenantId = prochainId(intervenants);
    for (let i = 0; i < formData.sessions.length; i++) {
      const session = Object.assign({}, formData.sessions[i], {
        evenementId: id
      });
      const nom = (session.intervenant || "").trim();
      const personne = intervenants.find((item) => item.prenom + " " + item.nom === nom);
      let choisi = personne ? personne.id : null;
      if (!personne && nom !== "") {
        choisi = intervenantId;
        intervenantId = intervenantId + 1;
        dispatch(ajouterIntervenant({ id: choisi, prenom: nom.split(" ")[0], nom: nom.split(" ").slice(1).join(" "), fonction: "", biographie: "" }));
      }
      dispatch(addSession(versStore(session, sessionId, formData.dateDebut, choisi)));
      sessionId = sessionId + 1;
    }
    navigate("/organisateur/evenements");
  }

  return (
    <div className="org_creer_page">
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
          onClick={quitter}
        />
      </div>

      <BarreEtapes etape={step} onChange={setStep} />

      <div className="creer_grid">
        <Card>
          {step === 1 && (
            <EtapeInfos formData={formData} onChange={handleChange} />
          )}
          {step === 2 && (
            <EtapeSessions formData={formData} onChange={handleChange} />
          )}
          {step === 3 && (
            <EtapePrix formData={formData} onChange={handleChange} />
          )}
          {step === 4 && (
            <EtapeApercu formData={formData} onChangeStep={setStep} />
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
                      setMessage(step === 2 ? "Ajoutez au moins une session." : "Veuillez compléter les champs obligatoires.");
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

        <CarteApercu formData={formData} />
      </div>
      {message !== "" && (
        <Popup
          title="Information"
          body={message}
          confirmLabel="OK"
          onConfirm={() => setMessage("")}
        />
      )}
    </div>
  );
}

export default CreerEvenement;