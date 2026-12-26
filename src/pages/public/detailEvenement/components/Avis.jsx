import { useState } from 'react';
import { Card } from '../../../../components/cards';
import { Drawer } from '../../../../components/popups';
import { TextArea } from '../../../../components/inputs';
import { PrimaryButton } from '../../../../components/buttons';
import './Avis.css';

const notes = [1, 2, 3, 4, 5];

function Avis() {
  const [ouvert, setOuvert] = useState(false);
  const [note, setNote] = useState(0);
  const [commentaire, setCommentaire] = useState('');
  const [envoye, setEnvoye] = useState(false);

  function envoyer() {
    setEnvoye(true);
    setOuvert(false);
  }

  return (
    <div className="avis">
      {envoye ? (
        <Card title="Votre avis">
          <p className="avis_etoiles">{note} / 5 ★</p>
          <p>{commentaire}</p>
        </Card>
      ) : (
        <PrimaryButton text="Donner mon avis" onClick={() => setOuvert(true)} />
      )}

      {ouvert ? (
        <Drawer title="Donner mon avis" onClose={() => setOuvert(false)}>
          <div className="avis_form">
            <div className="avis_notes">
              {notes.map((n) => (
                <button
                  key={n}
                  type="button"
                  className={n <= note ? 'avis_note avis_note_on' : 'avis_note'}
                  onClick={() => setNote(n)}
                >
                  ★
                </button>
              ))}
            </div>
            <TextArea label="Commentaire" value={commentaire} onChange={(e) => setCommentaire(e.target.value)} />
            {note > 0 ? <PrimaryButton text="Envoyer" onClick={envoyer} /> : <p>Choisissez une note.</p>}
          </div>
        </Drawer>
      ) : null}
    </div>
  );
}

export default Avis;
