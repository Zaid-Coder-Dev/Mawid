import { Drawer } from '../../../../components/popups';
import { PrimaryButton, SecondaryButton } from '../../../../components/buttons';

import './RegistrationDrawer.css';

export default function OfferedSeatDrawer(props) {
  return (
    <Drawer title="Place proposée" onClose={props.onClose}>
      <h3>Une place s’est libérée</h3>
      <p>Elle vous est proposée.</p>
      <div className="resume">
        <b>{props.evenement.titre}</b>
        <span>{props.evenement.ville}</span>
        <span>1 place · {props.evenement.prix === 0 ? "Gratuit" : props.evenement.prix + " MAD à régler"}</span>
      </div>
      <p>Si vous refusez, la place est proposée au participant suivant.</p>
      <PrimaryButton text="Accepter la place" onClick={props.onAccept} />
      <SecondaryButton text="Refuser" onClick={props.onRefuse} />
    </Drawer>
  );
}
