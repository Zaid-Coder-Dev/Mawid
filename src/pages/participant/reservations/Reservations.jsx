import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { changerInscrits } from "../../../store/slices/evenements_slice";
import { useSelector, useDispatch } from 'react-redux';
import { useSearchParams, Link } from 'react-router-dom';
import AppShell from '../../../layouts/AppShell';
import PageTitle from '../../../components/titles';
import { Tabs } from '../../../components/navigation';
import { Card } from '../../../components/cards';
import { ListRow } from '../../../components/rows';
import { DateBadge, StatusTag } from '../../../components/tags';
import { PrimaryButton, SecondaryButton } from '../../../components/buttons';
import { EmptyState } from '../../../components/messages';
import { Popup } from '../../../components/popups';
import { annulerInscription } from '../../../store/slices/inscriptions_slice';
import { rembourserPaiement } from '../../../store/slices/paiements_slice';
import TicketDrawer from './components/TicketDrawer';
import { changerStatut } from '../../../store/slices/inscriptions_slice';
import { ajouterEvaluation } from '../../../store/slices/evaluations_slice';
import EvaluationDrawer from './components/EvaluationDrawer';
import OfferedSeatDrawer from './components/OfferedSeatDrawer';
import RegistrationDrawer from './components/RegistrationDrawer';
import { categories } from '../../../data/lists';
import './Reservations.css';

export default function Reservations() {
  const navigate = useNavigate();
  const utilisateur = useSelector((state) => state.auth.utilisateur);
  const inscriptions = useSelector((state) => state.inscriptions);
  const evenements = useSelector((state) => state.evenements);
  const paiements = useSelector((state) => state.paiements);
  const dispatch = useDispatch();
  const evaluations = useSelector((state) => state.evaluations);
  const [billet, setBillet] = useState(null);
  const [aEvaluer, setAEvaluer] = useState(null);
  const [place, setPlace] = useState(null);
  const [aPayer, setAPayer] = useState(null);
  const [aRefuser, setARefuser] = useState(null);
  const [aAnnuler, setAAnnuler] = useState(null);
  const [params, setParams] = useSearchParams();
  const onglet = params.get("onglet") || "avenir";
  const [aQuitter, setAQuitter] = useState(null);

  function setOnglet(valeur) {
    setParams({ onglet: valeur });
  }

  const listes = { avenir: [], termines: [], attente: [], annulees: [] };

  for (let i = 0; i < inscriptions.length; i++) {
    const inscription = inscriptions[i];
    if (utilisateur && inscription.participantId === utilisateur.id) {
      const evenement = evenements.find((e) => e.id === inscription.evenementId);
      const ligne = { inscription: inscription, evenement: evenement };
      if (inscription.statut === "annule" || inscription.statut === "refuse" || evenement.statut === "annule") {
        listes.annulees.push(ligne);
      } else if (evenement.statut === "termine") {
        if (inscription.statut === "confirmee") {
          listes.termines.push(ligne);
        }
      } else if (inscription.statut === "listeattente" || inscription.statut === "placeproposee" || inscription.statut === "enattente" || inscription.statut === "accepte") {
        listes.attente.push(ligne);
      } else {
        listes.avenir.push(ligne);
      }
    }
  }

  function position(inscription) {
    return inscriptions.filter((i) =>
      i.evenementId === inscription.evenementId && i.statut === "listeattente" && i.id <= inscription.id
    ).length;
  }

  function action(ligne) {
    const statut = ligne.inscription.statut;
    const dejaNote = evaluations.some((e) => e.participantId === utilisateur.id && e.evenementId === ligne.evenement.id);
    if (onglet === "termines" && ligne.inscription.presence === "present") {
      if (dejaNote) {
        return <SecondaryButton text="Voir mon avis" onClick={() => navigate("/evenements/" + ligne.evenement.id)} />;
      }
      return <PrimaryButton text="Évaluer" onClick={() => setAEvaluer(ligne)} />;
    }
    if (onglet === "attente" && statut === "placeproposee") {
      return <PrimaryButton text="Accepter la place" onClick={() => setPlace(ligne)} />;
    }
    if (onglet === "attente" && (statut === "enattente" || statut === "accepte")) {
      const annuler = <SecondaryButton text="Annuler" onClick={() => setAAnnuler(ligne)} />;
      if (ligne.evenement.prix > 0 && !paiements.find((p) => p.inscriptionId === ligne.inscription.id)) {
        return (
          <div className="reservations_actions">
            <PrimaryButton text={"Payer " + ligne.evenement.prix + " MAD"} onClick={() => setAPayer(ligne)} />
            {annuler}
          </div>
        );
      }
      return annuler;
    } else if (onglet === "attente") {
      return <SecondaryButton text="Quitter la liste" onClick={() => setAQuitter(ligne.inscription.id)} />;
    }
    if (onglet === "avenir" && statut === "confirmee") {
      return <SecondaryButton text="Voir le billet" onClick={() => setBillet(ligne)} />;
    }
    if (onglet === "avenir" && ligne.evenement.prix > 0 && !paiements.find((p) => p.inscriptionId === ligne.inscription.id)) {
      return <PrimaryButton text={"Payer " + ligne.evenement.prix + " MAD"} onClick={() => setAPayer(ligne)} />;
    }
  }

  function meta(ligne) {
    let texte = ligne.evenement.ville + " · " + ligne.inscription.numeroReservation;
    if (ligne.inscription.statut === "listeattente") {
      texte = texte + " · position " + position(ligne.inscription);
    }
    return texte + " · " + (ligne.evenement.prix === 0 ? "Gratuit" : ligne.evenement.prix + " MAD");
  }

  function lignes(liste) {
    return liste.map((ligne) => (
          <Card key={ligne.inscription.id}>
            <ListRow
              leading={
                <DateBadge
                  day={new Date(ligne.evenement.dateDebut).getDate()}
                  month={new Date(ligne.evenement.dateDebut).toLocaleDateString("fr-FR", { month: "short" })}
                />
              }
              title={<Link className="reservations_lien" to={"/evenements/" + ligne.evenement.id}>{ligne.evenement.titre}</Link>}
              meta={meta(ligne)}
              trailing={
                <>
                  <StatusTag status={ligne.evenement.statut === "annule" ? "annule" : ligne.inscription.statut} />
                  {action(ligne)}
                </>
              }
            />
          </Card>
        ));
  }

  function groupe(titre, liste) {
    if (liste.length > 0) {
      return (
        <>
          <h2 className="reservations_titre">{titre} · {liste.length}</h2>
          {lignes(liste)}
        </>
      );
    }
  }

  return (
    <AppShell>
      <PageTitle title="Mes réservations" />
      <Tabs
        items={[
          { value: "avenir", label: "À venir", count: listes.avenir.length },
          { value: "termines", label: "Terminés", count: listes.termines.length },
          { value: "attente", label: "Non confirmées", count: listes.attente.length },
          { value: "annulees", label: "Annulées", count: listes.annulees.length },
        ]}
        value={onglet}
        onChange={setOnglet}
      />
      <div className={"reservations_liste reservations_" + onglet}>
        {listes[onglet].length === 0 && (
          <EmptyState title="Aucune réservation" text="Rien à afficher dans cet onglet." />
        )}
        {onglet === "attente" ? (
          <>
            {groupe("Place proposée", listes.attente.filter((l) => l.inscription.statut === "placeproposee"))}
            {groupe("À payer", listes.attente.filter((l) => l.inscription.statut === "accepte"))}
            {groupe("En attente", listes.attente.filter((l) => l.inscription.statut === "enattente"))}
            {groupe("Liste d’attente", listes.attente.filter((l) => l.inscription.statut === "listeattente"))}
          </>
        ) : onglet === "avenir" ? (
          <>
            {listes.avenir.length > 0 && <h2 className="reservations_titre">Confirmées · {listes.avenir.length}</h2>}
            <div className="reservations_tickets">
              {listes.avenir.map((ligne) => (
                <div className="billet_carte" key={ligne.inscription.id} style={{ "--cat": categories.find((c) => c.value === ligne.evenement.categorie).couleur }}>
                  <div className="billet_date">
                    <b>{new Date(ligne.evenement.dateDebut).getDate()}</b>
                    <span>{new Date(ligne.evenement.dateDebut).toLocaleDateString("fr-FR", { month: "short" })}</span>
                  </div>
                  <div className="billet_infos">
                    <StatusTag status={ligne.inscription.statut} />
                    <b><Link className="reservations_lien" to={"/evenements/" + ligne.evenement.id}>{ligne.evenement.titre}</Link></b>
                    <span>{meta(ligne)}</span>
                  </div>
                  <div className="billet_action">{action(ligne)}</div>
                </div>
              ))}
            </div>
          </>
        ) : (
          lignes(listes[onglet])
        )}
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
      {aEvaluer && (
        <EvaluationDrawer
          evenement={aEvaluer.evenement}
          onClose={() => setAEvaluer(null)}
          onSend={(avis) => {
            dispatch(ajouterEvaluation({ id: Math.max(0, ...evaluations.map((e) => e.id)) + 1, participantId: utilisateur.id, evenementId: aEvaluer.evenement.id, note: avis.note, commentaire: avis.commentaire }));
            setAEvaluer(null);
          }}
        />
      )}
      {place && (
        <OfferedSeatDrawer
          evenement={place.evenement}
          onClose={() => setPlace(null)}
          onAccept={() => {
            if (place.evenement.prix === 0) {
              dispatch(changerStatut({ id: place.inscription.id, statut: "confirmee" }));
              dispatch(changerInscrits({ id: place.evenement.id, nombre: 1 }));
            } else {
              setAPayer(place);
            }
            setPlace(null);
          }}
          onRefuse={() => {
            setARefuser(place);
            setPlace(null);
          }}
        />
      )}
      {aPayer && <RegistrationDrawer evenement={aPayer.evenement} inscription={aPayer.inscription} onClose={() => {
        if (inscriptions.find((i) => i.id === aPayer.inscription.id).statut === "confirmee") {
          setOnglet("avenir");
        }
        setAPayer(null);
      }} />}
      {aRefuser && (
        <Popup
          title="Refuser cette place ?"
          body={"Vous quitterez la liste d’attente de « " + aRefuser.evenement.titre + " »."}
          confirmLabel="Oui, refuser"
          tone="danger"
          onCancel={() => {
            setPlace(aRefuser);
            setARefuser(null);
          }}
          onConfirm={() => {
            dispatch(annulerInscription(aRefuser.inscription.id));
            setARefuser(null);
          }}
        />
      )}
      {billet && (
        <TicketDrawer
          evenement={billet.evenement}
          inscription={billet.inscription}
          paiement={paiements.find((p) => p.inscriptionId === billet.inscription.id)}
          nom={utilisateur.prenom + " " + utilisateur.nom}
          onClose={() => setBillet(null)}
          onCancel={() => {
            setAAnnuler(billet);
            setBillet(null);
          }}
        />
      )}
      {aAnnuler && (
        <Popup
          title="Annuler votre inscription ?"
          body="Votre réservation sera annulée."
          confirmLabel="Annuler l’inscription"
          tone="danger"
          onCancel={() => setAAnnuler(null)}
          onConfirm={() => {
            dispatch(annulerInscription(aAnnuler.inscription.id));
            if (aAnnuler.inscription.statut === "confirmee") {
              dispatch(changerInscrits({ id: aAnnuler.evenement.id, nombre: -1 }));
            }
            if (new Date(aAnnuler.evenement.dateDebut) > new Date()) {
              dispatch(rembourserPaiement(aAnnuler.inscription.id));
            }
            setAAnnuler(null);
          }}
        />
      )}
    </AppShell>
  );
}
