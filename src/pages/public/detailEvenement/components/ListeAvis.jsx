import { useSelector } from "react-redux";
import { Card } from "../../../../components/cards";
import { Stars } from "../../../../components/tags";

function ListeAvis(props) {
  const evaluations = useSelector((state) => state.evaluations);
  const utilisateurs = useSelector((state) => state.auth.utilisateurs);
  const avis = evaluations.filter((item) => item.evenementId === props.eventId);

  if (avis.length === 0) {
    return null;
  }

  return (
    <Card title={"Avis des participants (" + avis.length + ")"}>
      {avis.map((item) => {
        const auteur = utilisateurs.find((u) => u.id === item.participantId);
        return (
          <div key={item.id}>
            <strong>{auteur ? auteur.prenom + " " + auteur.nom : "Participant"}</strong>{" "}
            <Stars value={item.note} size={16} />
            <p className="detail_text">{item.commentaire}</p>
          </div>
        );
      })}
    </Card>
  );
}

export default ListeAvis;
