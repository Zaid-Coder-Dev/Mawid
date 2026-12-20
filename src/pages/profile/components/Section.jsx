function Section(props) {
  return (
    <section className="profil_section">
      <h2>{props.titre}</h2>
      <div>{props.children}</div>
    </section>
  );
}

export default Section;
