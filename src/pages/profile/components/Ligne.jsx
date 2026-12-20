function Ligne(props) {
  return (
    <div className="profil_ligne">
      <span className="profil_label">{props.label}</span>
      <div className="profil_value">{props.children}</div>
    </div>
  );
}

export default Ligne;
