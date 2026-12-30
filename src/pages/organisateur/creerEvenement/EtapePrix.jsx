import { NumberInput, Switch } from "../../../components/inputs";

function EtapePrix(props) {
  return (
    <div className="org_creer_form">
      <div className="creer_row_2">
        <NumberInput
          label="Prix par personne (MAD)"
          value={props.formData.prix}
          onChange={(e) => props.onChange("prix", e.target.value)}
        />
        <NumberInput
          label="Capacité (places) *"
          value={props.formData.capacite}
          onChange={(e) => props.onChange("capacite", e.target.value)}
        />
      </div>

      <div className="creer_switch">
        <div>
          <div className="creer_switch_titre">Événement gratuit</div>
          <div className="creer_switch_texte">
            Aucun paiement demandé à l'inscription
          </div>
        </div>
        <Switch
          checked={props.formData.estGratuit}
          onChange={(e) => props.onChange("estGratuit", e.target.checked)}
        />
      </div>

      <div className="creer_switch">
        <div>
          <div className="creer_switch_titre">
            Valider chaque inscription
          </div>
          <div className="creer_switch_texte">
            Vous acceptez ou refusez chaque demande avant qu'elle soit
            confirmée
          </div>
        </div>
        <Switch
          checked={props.formData.validationManuelle}
          onChange={(e) =>
            props.onChange("validationManuelle", e.target.checked)
          }
        />
      </div>
    </div>
  );
}

export default EtapePrix;