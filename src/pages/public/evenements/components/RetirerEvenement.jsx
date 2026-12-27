import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { SecondaryButton } from "../../../../components/buttons";
import { Popup } from "../../../../components/popups";
import { Toast } from "../../../../components/messages";
import { annulerEvenement } from "../../../../store/slices/evenements_slice";
import { rembourserPaiement } from "../../../../store/slices/paiements_slice";

function RetirerEvenement(props) {
  const dispatch = useDispatch();
  const utilisateur = useSelector((state) => state.auth.utilisateur);
  const inscriptions = useSelector((state) => state.inscriptions);
  const [ouvert, setOuvert] = useState(false);
  const [message, setMessage] = useState("");

  function confirmer() {
    dispatch(annulerEvenement(props.event.id));
    for (let i = 0; i < inscriptions.length; i++) {
      if (inscriptions[i].evenementId === props.event.id) {
        dispatch(rembourserPaiement(inscriptions[i].id));
      }
    }
    setOuvert(false);
    setMessage("Événement retiré");
  }

  return (
    <>
      {utilisateur && utilisateur.role === "administrateur" && props.event.statut !== "annule" && (
        <SecondaryButton text="Retirer" onClick={() => setOuvert(true)} />
      )}

      {ouvert && (
        <Popup
          title="Retirer cet événement ?"
          body={"« " + props.event.titre + " » sera annulé et ses paiements seront remboursés."}
          confirmLabel="Retirer"
          tone="danger"
          onCancel={() => setOuvert(false)}
          onConfirm={confirmer}
        />
      )}

      {message && <Toast message={message} onClose={() => setMessage("")} />}
    </>
  );
}

export default RetirerEvenement;
