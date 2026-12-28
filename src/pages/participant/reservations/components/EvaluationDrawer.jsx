import { useState } from 'react';
import { Stars } from '../../../../components/tags';
import { Drawer } from '../../../../components/popups';
import { TextArea } from '../../../../components/inputs';
import { PrimaryButton, SecondaryButton } from '../../../../components/buttons';
import ResumeEvenement from './ResumeEvenement';
import './EvaluationDrawer.css';

export default function EvaluationDrawer(props) {
  const [note, setNote] = useState(0);
  const [commentaire, setCommentaire] = useState("");

  return (
    <Drawer title="Évaluer l’événement" onClose={props.onClose}>
      <ResumeEvenement evenement={props.evenement} />
      <small>VOTRE NOTE</small>
      <div className="etoiles">
        <Stars value={note} size={30} />
        <div className="etoiles_boutons">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} title={n + " sur 5"} onClick={() => setNote(n)} />
          ))}
        </div>
      </div>
      <TextArea label="Commentaire (facultatif)" placeholder="Qu’avez-vous pensé de l’événement ?" value={commentaire} onChange={(e) => setCommentaire(e.target.value)} />
      <small>Vous pouvez évaluer un événement auquel vous avez participé.</small>
      <div className="drawer_bas">
        <PrimaryButton text="Envoyer mon avis" onClick={() => note > 0 && props.onSend({ note: note, commentaire: commentaire })} />
        <SecondaryButton text="Plus tard" onClick={props.onClose} />
      </div>
    </Drawer>
  );
}
