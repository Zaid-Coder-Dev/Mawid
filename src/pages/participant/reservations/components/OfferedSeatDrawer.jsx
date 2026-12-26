import { Drawer } from '../../../../components/popups';
import { PrimaryButton, SecondaryButton } from '../../../../components/buttons';

export default function OfferedSeatDrawer(props) {
  return (
    <Drawer title="Place proposée" onClose={props.onClose}>
      <h3>Une place s’est libérée</h3>
      <p>{props.evenement.titre} · {props.evenement.ville}</p>
      <p>{props.evenement.prix === 0 ? "Gratuit" : props.evenement.prix + " MAD à régler"}</p>
      <PrimaryButton text="Accepter la place" onClick={props.onAccept} />
      <SecondaryButton text="Refuser" onClick={props.onRefuse} />
    </Drawer>
  );
}
