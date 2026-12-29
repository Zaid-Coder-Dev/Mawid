import { Drawer } from '../../../../components/popups';
import { PrimaryButton, SecondaryButton } from '../../../../components/buttons';

import ResumeEvenement from './ResumeEvenement';

export default function OfferedSeatDrawer(props) {
  return (
    <Drawer title="Place proposée" onClose={props.onClose}>
      <h3>Une place s’est libérée</h3>
      <p>Elle vous est proposée.</p>
      <ResumeEvenement evenement={props.evenement} detail={"1 place · " + (props.evenement.prix === 0 ? "Gratuit" : props.evenement.prix + " MAD à régler")} />
      <p>Si vous refusez, la place est proposée au participant suivant.</p>
      <div className="drawer_bas">
      <PrimaryButton text="Accepter la place" onClick={props.onAccept} />
      <SecondaryButton text="Refuser" onClick={props.onRefuse} />
      </div>
    </Drawer>
  );
}
