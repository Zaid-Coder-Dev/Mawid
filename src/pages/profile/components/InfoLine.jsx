function InfoLine(props) {
  return (
    <div className="profil_line">
      <span className="profil_icon">
        <props.Icon size={18} />
      </span>
      <div>
        <span className="profil_label">{props.label}</span>
        <span className="profil_value">{props.value}</span>
      </div>
    </div>
  );
}

export default InfoLine;
