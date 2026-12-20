import { Card } from "../../../../components/cards";
import DescriptionList from "../../../../components/descriptions";
import { ProgressBar } from "../../../../components/Diagram";
import "./Infos.css";

function Infos(props) {
  const debut = new Date(props.event.dateDebut);
  const fin = new Date(props.event.dateFin);
  const jour = { day: "numeric", month: "short", year: "numeric" };
  const heure = { hour: "2-digit", minute: "2-digit" };

  let dateTexte = debut.toLocaleDateString("fr-FR", jour) + " – " + fin.toLocaleDateString("fr-FR", jour);
  if (debut.toDateString() === fin.toDateString()) {
    dateTexte = debut.toLocaleDateString("fr-FR", jour) + " · " + debut.toLocaleTimeString("fr-FR", heure) + " – " + fin.toLocaleTimeString("fr-FR", heure);
  }

  const infos = [
    { label: "Date", value: dateTexte },
    { label: "Lieu", value: props.event.adresse },
    { label: "Places", value: props.event.inscrits + " / " + props.event.capaciteMax + " places prises" },
  ];

  return (
    <Card>
      <DescriptionList items={infos} />
      <div className="infos_bar">
        <ProgressBar value={(props.event.inscrits / props.event.capaciteMax) * 100} />
      </div>
    </Card>
  );
}

export default Infos;
