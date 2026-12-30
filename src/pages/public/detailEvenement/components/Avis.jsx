import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Card } from '../../../../components/cards';
import { Stars } from '../../../../components/tags';
import { PrimaryButton } from '../../../../components/buttons';
import EvaluationDrawer from '../../../participant/reservations/components/EvaluationDrawer';
import { ajouterEvaluation } from '../../../../store/slices/evaluations_slice';
import './Avis.css';

function Avis(props) {
  const user = useSelector((state) => state.auth.utilisateur);
  const inscriptions = useSelector((state) => state.inscriptions);
  const evaluations = useSelector((state) => state.evaluations);
  const dispatch = useDispatch();
  const [ouvert, setOuvert] = useState(false);

  const present = inscriptions.find((i) => i.participantId === user.id && i.evenementId === props.event.id && i.presence === 'present');
  const avis = evaluations.find((e) => e.participantId === user.id && e.evenementId === props.event.id);

  function envoyer(valeur) {
    dispatch(ajouterEvaluation({ id: Math.max(0, ...evaluations.map((e) => e.id)) + 1, participantId: user.id, evenementId: props.event.id, note: valeur.note, commentaire: valeur.commentaire }));
    setOuvert(false);
  }

  if (!present) {
    return null;
  }

  return (
    <div className="avis">
      {avis ? (
        <Card title="Votre avis">
          <Stars value={avis.note} size={20} />
          <p>{avis.commentaire}</p>
        </Card>
      ) : (
        <PrimaryButton text="Donner mon avis" onClick={() => setOuvert(true)} />
      )}
      {ouvert && <EvaluationDrawer evenement={props.event} onClose={() => setOuvert(false)} onSend={envoyer} />}
    </div>
  );
}

export default Avis;
