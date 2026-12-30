import { SecondaryButton } from "../../../components/buttons";

function EtapeApercu(props) {
  const f = props.formData;
  const sessions = f.sessions || [];

  const items = [
    {
      label: "INFOS",
      value: f.titre + " · " + f.categorie + " · " + f.lieu,
      step: 1,
    },
    {
      label: "DATES",
      value:
        (f.dateDebut || "Non défini") +
        " · " +
        f.heureDebut +
        " – " +
        f.heureFin,
      step: 1,
    },
    {
      label: "SESSIONS",
      value: sessions.length + " sessions au programme",
      step: 2,
    },
    {
      label: "PRIX",
      value: f.estGratuit
        ? "Gratuit"
        : f.prix + " MAD par personne",
      step: 3,
    },
    {
      label: "CAPACITÉ",
      value:
        f.capacite +
        " places · " +
        (f.validationManuelle
          ? "validation manuelle"
          : "validation automatique"),
      step: 3,
    },
  ];

  return (
    <div className="org_creer_form">
      <h3>Récapitulatif</h3>
      {items.map((item, idx) => (
        <div key={idx}>
          <div className="creer_recap_row">
            <div className="creer_recap_label">{item.label}</div>
            <div className="creer_recap_value">{item.value}</div>
            <SecondaryButton
              text="Modifier"
              onClick={() => props.onChangeStep(item.step)}
            />
          </div>
          {idx < items.length - 1 && <div className="creer_recap_line" />}
        </div>
      ))}
    </div>
  );
}

export default EtapeApercu;