import { useState } from "react";
import { useSelector } from "react-redux";
import { EventCard } from "../../../../components/cards";
import { FilterPills } from "../../../../components/navigation";
import { categories } from "../../../../data/lists";
import "./ProchainsEvenements.css";

function ProchainsEvenements() {
  const [categorie, setCategorie] = useState("Tous");
  const evenements = useSelector((state) => state.evenements.evenements);

  const prochains = evenements.filter(
    (item) =>
      (item.statut === "publie" || item.statut === "complet") &&
      new Date(item.dateDebut) > new Date() &&
      (categorie === "Tous" || item.categorie === categorie)
  );
  prochains.sort((a, b) => new Date(a.dateDebut) - new Date(b.dateDebut));

  const trois = [];
  for (let i = 0; i < prochains.length && i < 3; i++) {
    trois.push(prochains[i]);
  }

  const pills = [{ value: "Tous", label: "Tous" }];
  for (let i = 0; i < categories.length; i++) {
    pills.push(categories[i]);
  }

  return (
    <section className="prochains">
      <div className="prochains_head">
        <h2 className="prochains_title">Prochains événements</h2>
        <FilterPills items={pills} value={categorie} onChange={setCategorie} />
      </div>
      {trois.length === 0 ? <p>Aucun événement à venir dans cette catégorie.</p> : null}
      <div className="prochains_grid">
        {trois.map((item) => (
          <EventCard key={item.id} event={item} />
        ))}
      </div>
    </section>
  );
}

export default ProchainsEvenements;
