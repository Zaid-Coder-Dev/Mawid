import { useState } from 'react';
import { Star } from 'lucide-react';
import { Drawer } from '../../../../components/popups';
import { TextArea } from '../../../../components/inputs';
import { PrimaryButton } from '../../../../components/buttons';
import './EvaluationDrawer.css';

export default function EvaluationDrawer(props) {
  const [note, setNote] = useState(0);
  const [commentaire, setCommentaire] = useState("");

  return (
    <Drawer title="Évaluer" onClose={props.onClose}>
      <h3>{props.evenement.titre}</h3>
      <div className="etoiles">
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} className={n <= note ? "etoile etoile_pleine" : "etoile"} onClick={() => setNote(n)}>
            <Star size={30} fill="currentColor" />
          </button>
        ))}
      </div>
      <TextArea label="Commentaire (facultatif)" value={commentaire} onChange={(e) => setCommentaire(e.target.value)} />
      <div className="etoiles_action">
        <PrimaryButton text="Envoyer mon avis" onClick={() => note > 0 && props.onSend({ note: note, commentaire: commentaire })} />
      </div>
    </Drawer>
  );
}
