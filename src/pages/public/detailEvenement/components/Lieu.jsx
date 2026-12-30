import { Card } from "../../../../components/cards";
import DescriptionList from "../../../../components/descriptions";
import EventMap from "./EventMap";
import "./Lieu.css";

function Lieu(props) {
  const { latitude, longitude } = props.event;
  const aCoordonnees = Boolean(latitude && longitude) && Number.isFinite(Number(latitude)) && Number.isFinite(Number(longitude));

  return (
    <Card>
      <div className="lieu">
        <DescriptionList items={[{ label: "Adresse", value: props.event.adresse }]} />
      </div>
      {aCoordonnees ? <EventMap latitude={latitude} longitude={longitude} /> : null}
      <a
        className="lieu_route"
        href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(props.event.adresse)}
        target="_blank"
        rel="noreferrer"
      >
        Itinéraire →
      </a>
    </Card>
  );
}

export default Lieu;
