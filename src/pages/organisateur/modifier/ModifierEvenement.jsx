import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import PageTitle from "../../../components/titles";
import { SecondaryButton } from "../../../components/buttons";
import {
  selectEvenements,
  updateEvent,
} from "../../../store/slices/evenements_slice";
import ModifierForm from "./ModifierForm";
import ModifierApercu from "./ModifierApercu";
import "./modifier.css";

function ModifierEvenement() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const evenements = useSelector(selectEvenements);

  const eventToEdit = evenements.find((e) => Number(e.id) === Number(id));

  const [formData, setFormData] = useState({
    titre: eventToEdit ? eventToEdit.titre : "",
    categorie: eventToEdit ? eventToEdit.categorie : "Atelier",
    lieu: eventToEdit ? eventToEdit.adresse : "",
    description: eventToEdit ? eventToEdit.description : "",
    dateDebut: eventToEdit ? eventToEdit.dateDebut : "",
    heureDebut: eventToEdit ? eventToEdit.heureDebut || "09:00" : "09:00",
    dateFin: eventToEdit ? eventToEdit.dateFin : "",
    heureFin: eventToEdit ? eventToEdit.heureFin || "17:00" : "17:00",
    prix: eventToEdit ? eventToEdit.prix : 0,
    capaciteMax: eventToEdit ? eventToEdit.capaciteMax : 30,
  });

  if (!eventToEdit) {
    return (
      <>
        <PageTitle
          title="Événement introuvable"
          backTo={{ text: "Mes événements", to: "/organisateur/evenements" }}
        />
        <SecondaryButton
          text="Retour à la liste"
          onClick={() => navigate("/organisateur/evenements")}
        />
      </>
    );
  }

  function handleChange(field, value) {
    setFormData({ ...formData, [field]: value });
  }

  function handleSubmit() {
    dispatch(
      updateEvent({
        eventId: eventToEdit.id,
        updates: {
          ...formData,
          capaciteMax: Number(formData.capaciteMax),
          prix: Number(formData.prix),
        },
      })
    );
    navigate("/organisateur/evenements/" + eventToEdit.id);
  }

  return (
    <div className="modifier_page">
      <PageTitle
        title="Modifier l'événement"
        subtitle={formData.titre || "Sans titre"}
        backTo={{
          text: "Retour à l'événement",
          to: "/organisateur/evenements/" + eventToEdit.id,
        }}
      />

      <div className="modifier_grid">
        <ModifierForm formData={formData} onChange={handleChange} />
        <ModifierApercu
          formData={formData}
          onSave={handleSubmit}
          onCancel={() => navigate("/organisateur/evenements/" + eventToEdit.id)}
        />
      </div>
    </div>
  );
}

export default ModifierEvenement;