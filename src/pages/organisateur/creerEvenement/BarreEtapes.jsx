import "./BarreEtapes.css";

function BarreEtapes(props) {
  const etapes = [
    { num: 1, label: "Infos" },
    { num: 2, label: "Sessions" },
    { num: 3, label: "Prix et capacité" },
    { num: 4, label: "Aperçu" },
  ];

  return (
    <div className="stepper">
      {etapes.map((s, index) => (
        <div className="stepper_step" key={s.num}>
          <button
            className={
              "stepper_item" +
              (s.num === props.etape ? " stepper_item_actif" : "") +
              (s.num < props.etape ? " stepper_item_passe" : "")
            }
            onClick={() => props.onChange(s.num)}
          >
            <span className="stepper_numero">{s.num}</span>
            <span className="stepper_label">{s.label}</span>
          </button>
          {index < etapes.length - 1 && <span className="stepper_line" />}
        </div>
      ))}
    </div>
  );
}

export default BarreEtapes;