import { Card } from "../../../components/cards";
import {
  TextInput,
  NumberInput,
  TextArea,
  Select,
  DateInput,
  TimeInput,
} from "../../../components/inputs";
import { categories } from "../../../data/lists";

function ModifierForm(props) {
  const f = props.formData;

  return (
    <div className="modifier_main">
      <Card title="Informations générales">
        <div className="modifier_form">
          <TextInput
            label="Titre de l'événement *"
            value={f.titre}
            onChange={(e) => props.onChange("titre", e.target.value)}
          />
          <div className="modifier_row_2">
            <Select
              label="Catégorie *"
              value={f.categorie}
              onChange={(e) => props.onChange("categorie", e.target.value)}
              options={categories.map((c) => ({ value: c.value, label: c.label }))}
            />
            <TextInput
              label="Lieu ou adresse *"
              value={f.lieu}
              onChange={(e) => props.onChange("lieu", e.target.value)}
            />
          </div>
          <TextArea
            label="Description détaillée"
            value={f.description}
            onChange={(e) => props.onChange("description", e.target.value)}
          />
        </div>
      </Card>

      <Card title="Dates et tarification">
        <div className="modifier_form">
          <div className="modifier_row_4">
            <DateInput label="Début *" value={f.dateDebut} onChange={(e) => props.onChange("dateDebut", e.target.value)} />
            <TimeInput label="Heure" value={f.heureDebut} onChange={(e) => props.onChange("heureDebut", e.target.value)} />
            <DateInput label="Fin *" value={f.dateFin} onChange={(e) => props.onChange("dateFin", e.target.value)} />
            <TimeInput label="Heure" value={f.heureFin} onChange={(e) => props.onChange("heureFin", e.target.value)} />
          </div>
          <div className="modifier_row_2">
            <NumberInput label="Prix par personne (MAD)" value={f.prix} onChange={(e) => props.onChange("prix", e.target.value)} />
            <NumberInput label="Capacité maximale" value={f.capaciteMax} onChange={(e) => props.onChange("capaciteMax", e.target.value)} />
          </div>
        </div>
      </Card>
    </div>
  );
}

export default ModifierForm;