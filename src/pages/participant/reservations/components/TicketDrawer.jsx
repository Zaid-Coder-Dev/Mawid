import { Drawer } from '../../../../components/popups';
import { StatusTag } from '../../../../components/tags';
import { PrimaryButton, DangerButton } from '../../../../components/buttons';
import { TicketCard } from '../../../../components/inscription';
import './drawers.css';
import './TicketDrawer.css';

export default function TicketDrawer(props) {
  return (
    <Drawer title="Billet électronique" onClose={props.onClose}>
      <TicketCard
        state={props.inscription.statut}
        ticket={{
          categorie: props.evenement.categorie,
          titre: props.evenement.titre,
          date: new Date(props.evenement.dateDebut).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }),
          lieu: props.evenement.adresse,
          participant: props.nom,
          numero: props.inscription.numeroReservation,
        }}
      />
      <div className="ticket_ligne">
        <span>Inscription</span>
        <StatusTag status={props.inscription.statut} />
      </div>
      {props.paiement && (
        <div className="ticket_ligne">
          <span>Paiement</span>
          <StatusTag status={props.paiement.statut} />
        </div>
      )}
      <div className="ticket_ligne">
        <span>Montant</span>
        <b>{props.evenement.prix === 0 ? "Gratuit" : props.evenement.prix + " MAD"}</b>
      </div>
      <div className="drawer_bas">
        <PrimaryButton text="Imprimer le billet" onClick={() => window.print()} />
        {props.onCancel && <DangerButton text="Annuler mon inscription" onClick={props.onCancel} />}
        <small>Un événement payant annulé avant son début est remboursé.</small>
      </div>
    </Drawer>
  );
}
