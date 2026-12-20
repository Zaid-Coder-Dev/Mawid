import { Card } from "../../../../components/cards";
import "./Programme.css";

function Programme(props) {
  return (
    <Card title="Programme">
      {props.sessions.map((item) => (
        <div key={item.id} className="programme_row">
          <div className="programme_time">
            {new Date(item.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long" }) + " · " + item.heureDebut + " – " + item.heureFin}
          </div>
          <div className="programme_title">{item.titre}</div>
          <div className="programme_room">{item.salle}</div>
        </div>
      ))}
    </Card>
  );
}

export default Programme;
