import {
  TextInput,
  TextArea,
  Select,
  DateInput,
  TimeInput,
  FileInput,
} from "../../../components/inputs";
import { categories } from "../../../data/lists";

function EtapeInfos(props) {
  return (
    <div className="org_creer_form">
      <TextInput
        label="Titre *"
        placeholder="Ex. Atelier Design Thinking"
        value={props.formData.titre}
        onChange={(e) => props.onChange("titre", e.target.value)}
      />
      <div className="creer_row_2">
        <Select
          label="Catégorie *"
          value={props.formData.categorie}
          onChange={(e) => props.onChange("categorie", e.target.value)}
          options={categories.map((c) => ({
            value: c.value,
            label: c.label,
          }))}
        />
        <TextInput
          label="Lieu ou adresse *"
          placeholder="Ex. ISMO Tétouan, Salle 3"
          value={props.formData.lieu}
          onChange={(e) => props.onChange("lieu", e.target.value)}
        />
      </div>
      <TextInput
        label="Ville *"
        placeholder="Ex. Tétouan"
        value={props.formData.ville}
        onChange={(e) => props.onChange("ville", e.target.value)}
      />
      <TextArea
        label="Description"
        placeholder="Décrivez l'événement en quelques phrases"
        value={props.formData.description}
        onChange={(e) => props.onChange("description", e.target.value)}
      />
      <div className="creer_row_4">
        <DateInput
          label="Début *"
          value={props.formData.dateDebut}
          onChange={(e) => props.onChange("dateDebut", e.target.value)}
        />
        <TimeInput
          label="Heure"
          value={props.formData.heureDebut}
          onChange={(e) => props.onChange("heureDebut", e.target.value)}
        />
        <DateInput
          label="Fin *"
          value={props.formData.dateFin}
          onChange={(e) => props.onChange("dateFin", e.target.value)}
        />
        <TimeInput
          label="Heure"
          value={props.formData.heureFin}
          onChange={(e) => props.onChange("heureFin", e.target.value)}
        />
      </div>
      <FileInput
        label="Affiche ou image"
        onChange={(e) => props.onChange("image", e.target.files[0])}
      />
    </div>
  );
}

export default EtapeInfos;