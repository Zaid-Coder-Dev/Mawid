import { MapContainer, TileLayer, CircleMarker } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "./EventMap.css";

function EventMap(props) {
  return (
    <MapContainer className="event_map" center={[props.latitude, props.longitude]} zoom={15} scrollWheelZoom={false}>
      <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="© OpenStreetMap" />
      <CircleMarker className="event_map_pin" center={[props.latitude, props.longitude]} radius={10} />
    </MapContainer>
  );
}

export default EventMap;
