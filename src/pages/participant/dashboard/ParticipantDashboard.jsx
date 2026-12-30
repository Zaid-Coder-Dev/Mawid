import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import AppShell from '../../../layouts/AppShell';
import PageTitle from '../../../components/titles';
import DataTable from '../../../components/tables';
import { Card, KpiStrip } from '../../../components/cards';
import { ChevronRight } from 'lucide-react';
import { ListRow } from '../../../components/rows';
import { DateBadge, StatusTag } from '../../../components/tags';
import { SecondaryButton } from '../../../components/buttons';
import { Popup } from '../../../components/popups';
import { annulerInscription } from '../../../store/slices/inscriptions_slice';
import NextEvent from './components/NextEvent';
import './ParticipantDashboard.css';

export default function ParticipantDashboard() {
  const utilisateur = useSelector((state) => state.auth.utilisateur);
  const inscriptions = useSelector((state) => state.inscriptions);
  const evenements = useSelector((state) => state.evenements);
  const paiements = useSelector((state) => state.paiements);
  const evaluations = useSelector((state) => state.evaluations);
  const dispatch = useDispatch();
  const [aQuitter, setAQuitter] = useState(null);

  const avenir = [];
  const attente = [];
  const mesPaiements = [];
  let termines = 0;
  let aEvaluer = 0;
  let paye = 0;
  let rembourse = 0;

  for (let i = 0; i < inscriptions.length; i++) {
    const inscription = inscriptions[i];
    if (utilisateur && inscription.participantId === utilisateur.id) {
      const evenement = evenements.find((e) => e.id === inscription.evenementId);
      const ligne = { inscription: inscription, evenement: evenement };
      const paiement = paiements.find((p) => p.inscriptionId === inscription.id);
      if (paiement && (paiement.statut === "accepte" || paiement.statut === "rembourse")) {
        mesPaiements.push({ paiement: paiement, evenement: evenement });
        paye = paye + paiement.montant;
        if (paiement.statut === "rembourse") {
          rembourse = rembourse + paiement.montant;
        }
      }
      if (inscription.statut !== "annule" && inscription.statut !== "refuse" && evenement.statut !== "annule") {
        if (evenement.statut === "termine") {
          if (inscription.statut === "confirmee") {
            termines = termines + 1;
            if (inscription.presence === "present" && !evaluations.some((a) => a.participantId === utilisateur.id && a.evenementId === evenement.id)) {
              aEvaluer = aEvaluer + 1;
            }
          }
        } else if (inscription.statut === "listeattente" || inscription.statut === "placeproposee") {
          attente.push(ligne);
        } else {
          avenir.push(ligne);
        }
      }
    }
  }

  avenir.sort((a, b) => new Date(a.evenement.dateDebut) - new Date(b.evenement.dateDebut));
  const confirmes = avenir.filter((ligne) => ligne.inscription.statut === "confirmee").length;
  const enAttente = avenir.length - confirmes;
  const prochain = avenir.find((ligne) => ligne.inscription.statut === "confirmee");

  function jour(evenement) {
    return new Date(evenement.dateDebut).getDate();
  }

  function mois(evenement) {
    return new Date(evenement.dateDebut).toLocaleDateString("fr-FR", { month: "short" });
  }

  function position(inscription) {
    return inscriptions.filter((i) =>
      i.evenementId === inscription.evenementId && i.statut === "listeattente" && i.id <= inscription.id
    ).length;
  }

  function detail(ligne) {
    if (ligne.evenement.prix === 0) {
      return ligne.evenement.ville + " · Gratuit";
    }
    const paiement = paiements.find((p) => p.inscriptionId === ligne.inscription.id && p.statut === "accepte");
    if (!paiement) {
      return ligne.evenement.ville + " · " + ligne.evenement.prix + " MAD à payer";
    }
    const suite = ligne.inscription.statut === "enattente" ? " · attend l’organisateur" : "";
    return ligne.evenement.ville + " · " + paiement.montant + " MAD payés" + suite;
  }

  return (
    <AppShell>
      <div className="dashboard">
        <PageTitle title={"Bonjour " + (utilisateur ? utilisateur.prenom : "")} subtitle="Vos prochains événements en un coup d’œil." />
        <KpiStrip
          items={[
            { label: "À venir", value: confirmes, hint: prochain ? "prochain : " + jour(prochain.evenement) + " " + mois(prochain.evenement) : "", to: "/participant/reservations" },
            { label: "Terminés", value: termines, hint: aEvaluer + " à évaluer", to: "/participant/reservations?onglet=termines" },
            { label: "Liste d’attente", value: attente.length + enAttente, hint: attente.find((l) => l.inscription.statut === "listeattente") ? "position " + position(attente.find((l) => l.inscription.statut === "listeattente").inscription) : "", to: "/participant/reservations?onglet=attente" },
          ]}
        />
        {prochain && (
          <NextEvent
            evenement={prochain.evenement}
            inscription={prochain.inscription}
            detail={detail(prochain)}
            nom={utilisateur.prenom + " " + utilisateur.nom}
          />
        )}
        <div>
          <div className="dashboard_titre">
            <h2>Mes réservations</h2>
            <Link to="/participant/reservations">Voir tout →</Link>
          </div>
          <div className="dashboard_table">
            <DataTable
              columns={[" ", "Événement", "Réservation", "Statut", ""]}
              rows={avenir.map((ligne) => [
                <Link className="ligne_lien" to={"/evenements/" + ligne.evenement.id}><DateBadge day={jour(ligne.evenement)} month={mois(ligne.evenement)} /></Link>,
                <Link className="ligne_lien" to={"/evenements/" + ligne.evenement.id}><b>{ligne.evenement.titre}</b><div className="dashboard_detail">{detail(ligne)}</div></Link>,
                <Link className="ligne_lien" to={"/participant/reservations?onglet=" + (["enattente", "accepte"].includes(ligne.inscription.statut) ? "attente" : "avenir")}>{ligne.inscription.numeroReservation}</Link>,
                <Link className="ligne_lien" to={"/participant/reservations?onglet=" + (["enattente", "accepte"].includes(ligne.inscription.statut) ? "attente" : "avenir")}><StatusTag status={ligne.inscription.statut} /></Link>,
                <Link className="ligne_lien" to={"/participant/reservations?onglet=" + (["enattente", "accepte"].includes(ligne.inscription.statut) ? "attente" : "avenir")}><ChevronRight size={18} /></Link>,
              ])}
            />
          </div>
        </div>
        <div className="dashboard_bas">
        <Card title="Mes paiements">
          {mesPaiements.map((m) => (
            <ListRow key={m.paiement.id} title={m.evenement.titre} trailing={m.paiement.montant + " MAD"} />
          ))}
          <div className="dashboard_resume">
          <ListRow title="Payé" trailing={paye + " MAD"} />
          <ListRow title="Remboursé" trailing={"- " + rembourse + " MAD"} />
          </div>
          <div className="dashboard_total"><ListRow title="Total" trailing={paye - rembourse + " MAD"} /></div>
        </Card>
        <Card title="Liste d’attente">
          {attente.map((ligne) => (
            <ListRow
              key={ligne.inscription.id}
              title={ligne.evenement.titre}
              meta={ligne.evenement.ville + (ligne.inscription.statut === "listeattente" ? " · position " + position(ligne.inscription) : " · place proposée")}
              trailing={<SecondaryButton text="Quitter la liste" onClick={() => setAQuitter(ligne.inscription.id)} />}
            />
          ))}
        </Card>
        </div>
      </div>
      {aQuitter && (
        <Popup
          title="Quitter la liste d’attente ?"
          body="Vous perdrez votre position."
          confirmLabel="Quitter"
          tone="danger"
          onCancel={() => setAQuitter(null)}
          onConfirm={() => {
            dispatch(annulerInscription(aQuitter));
            setAQuitter(null);
          }}
        />
      )}
    </AppShell>
  );
}
