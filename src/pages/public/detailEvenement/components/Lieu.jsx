import { Card } from "../../../../components/cards";
import DescriptionList from "../../../../components/descriptions";
import EventMap from "./EventMap";
import "./Lieu.css";

function Lieu(props) {
  return (
    <Card>
      <div className="lieu">
        <DescriptionList items={[{ label: "Adresse", value: props.event.adresse }]} />
      </div>
      {props.event.latitude && props.event.longitude ? (
        <EventMap latitude={props.event.latitude} longitude={props.event.longitude} />
      ) : null}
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
