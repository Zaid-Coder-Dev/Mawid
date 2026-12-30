import { Card } from "../../../../components/cards";
import { Avatar } from "../../../../components/tags";
import "./Intervenants.css";

function Intervenants(props) {
  return (
    <Card title="Intervenants">
      {props.personnes.map((item) => (
        <div key={item.id} className="intervenant">
          <Avatar initials={item.prenom[0] + (item.nom[0] || "")} />
          <div>
            <div className="intervenant_name">{item.prenom + " " + item.nom}</div>
            <div className="intervenant_role">{item.fonction}</div>
          </div>
        </div>
      ))}
    </Card>
  );
}

export default Intervenants;
