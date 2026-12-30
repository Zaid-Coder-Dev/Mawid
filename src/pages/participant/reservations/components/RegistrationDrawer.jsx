import { useState } from 'react';
import { changerInscrits } from "../../../../store/slices/evenements_slice";
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Drawer } from '../../../../components/popups';
import { Radio, TextInput } from '../../../../components/inputs';
import { PrimaryButton, SecondaryButton } from '../../../../components/buttons';
import { ajouterInscription, changerStatut } from '../../../../store/slices/inscriptions_slice';
import { ajouterPaiement } from '../../../../store/slices/paiements_slice';
import { Banner } from '../../../../components/messages';
import ResumeEvenement from './ResumeEvenement';
import './RegistrationDrawer.css';

export default function RegistrationDrawer(props) {
  const utilisateur = useSelector((state) => state.auth.utilisateur);
  const inscriptions = useSelector((state) => state.inscriptions);
  const paiements = useSelector((state) => state.paiements);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [mode, setMode] = useState("Carte bancaire");
  const [message, setMessage] = useState("");
  const [carte, setCarte] = useState("");
  const [expiration, setExpiration] = useState("");
  const [cvc, setCvc] = useState("");
  const [erreur, setErreur] = useState("");
  const [refuse, setRefuse] = useState(false);
  const evenement = props.evenement;
  const [complet] = useState(!props.inscription && evenement.inscrits >= evenement.capaciteMax);
  const payant = !complet && evenement.prix > 0;
  const aujourdhui = new Date().toISOString().slice(0, 10);

  function valider() {
    if (payant && mode === "Carte bancaire") {
      if (carte.length !== 16) {
        setErreur("Le numéro de carte doit contenir 16 chiffres.");
        return;
      }
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiration) || "20" + expiration.slice(3) + "-" + expiration.slice(0, 2) < aujourdhui.slice(0, 7)) {
        setErreur("Date d’expiration invalide (MM/AA).");
        return;
      }
      if (cvc.length !== 3) {
        setErreur("Le code CVC doit contenir 3 chiffres.");
        return;
      }
    }
    if (payant && mode === "Carte bancaire" && carte === "0000000000000000") {
      setErreur("");
      setRefuse(true);
      return;
    }
    setRefuse(false);
    const id = props.inscription ? props.inscription.id : inscriptions.length + 1;
    let statut = evenement.validationManuelle ? "enattente" : "confirmee";
    if (complet) {
      statut = "listeattente";
    }
    const ancien = props.inscription ? props.inscription.statut : "";
    if (ancien === "confirmee" || ancien === "accepte") {
      statut = "confirmee";
    }
    if (props.inscription) {
      dispatch(changerStatut({ id: id, statut: statut }));
    } else {
      dispatch(ajouterInscription({ id: id, numeroReservation: "RES-0" + (500 + id), participantId: utilisateur.id, evenementId: evenement.id, dateInscription: aujourdhui, statut: statut, presence: "" }));
    }
    if (ancien !== "confirmee" && statut === "confirmee") {
      dispatch(changerInscrits({ id: evenement.id, nombre: 1 }));
    }
    if (payant) {
      dispatch(ajouterPaiement({ id: paiements.length + 1, inscriptionId: id, montant: evenement.prix, date: aujourdhui, mode: mode, statut: "accepte" }));
    }
    if (complet) {
      setMessage("Vous êtes sur la liste d’attente");
    } else {
      setMessage(statut === "confirmee" ? "Inscription confirmée" : "En attente de l’organisateur");
    }
  }

  return (
    <Drawer title={complet ? "Liste d’attente" : "S’inscrire"} onClose={props.onClose}>
      {payant && (
        <div className="etapes">
          <span className={message === "" ? "" : "etape_faite"}>1 · Récapitulatif</span>
          <span className={message === "" ? "etape_active" : "etape_faite"}>2 · Paiement</span>
          <span className={message === "" ? "" : "etape_active"}>3 · Billet</span>
        </div>
      )}
      {refuse && <Banner tone="error" text="Paiement refusé. Vérifiez vos informations ou choisissez un autre mode." />}
      <ResumeEvenement evenement={evenement} detail={"1 place · " + (evenement.prix === 0 ? "Gratuit" : evenement.prix + " MAD")} />
      {message !== "" ? (
        <>
          <p className="succes">{complet ? "⏳" : "✓"} {message}</p>
          {complet && (
            <div className="resume">
              <span>VOTRE POSITION</span>
              <b>{inscriptions.filter((i) => i.evenementId === evenement.id && i.statut === "listeattente").length}</b>
            </div>
          )}
          <ol className="conseils">
            <li>Retrouvez cette réservation dans Mes réservations.</li>
            {complet && <li>Vous pouvez accepter ou refuser la place proposée.</li>}
            {complet && evenement.prix > 0 && <li>Le paiement n’est demandé qu’après acceptation.</li>}
          </ol>
          <div className="drawer_bas">
          <PrimaryButton text="Voir mes réservations" onClick={() => { props.onClose(); navigate("/participant/reservations?onglet=" + (complet || (evenement.validationManuelle && (!props.inscription || props.inscription.statut !== "confirmee")) ? "attente" : "avenir")); }} />
          <SecondaryButton text="Fermer" onClick={props.onClose} />
          </div>
        </>
      ) : (
        <>
          {complet && <div className="resume">L’événement est complet. Aucun paiement maintenant.</div>}
          {payant && (
            <>
              {["Carte bancaire", "Paiement mobile", "Virement"].map((m) => (
                <div key={m} className={mode === m ? "mode mode_actif" : "mode"}>
                  <Radio label={m} name="mode" value={m} checked={mode === m} onChange={() => setMode(m)} />
                </div>
              ))}
              {mode === "Carte bancaire" && (
                <>
                  <TextInput label="Numéro de carte" placeholder="16 chiffres" value={carte} onChange={(e) => setCarte(e.target.value.replace(/\D/g, "").slice(0, 16))} />
                  <div className="deux">
                  <TextInput label="Expiration" placeholder="MM/AA" value={expiration} onChange={(e) => setExpiration(e.target.value.slice(0, 5))} />
                  <TextInput label="Code CVC" placeholder="•••" value={cvc} onChange={(e) => setCvc(e.target.value.replace(/\D/g, "").slice(0, 3))} />
                  </div>
                </>
              )}
            </>
          )}
          <div className="drawer_bas">
          {erreur !== "" && <Banner tone="error" text={erreur} />}
          {payant && <div className="total"><span>Total</span><b>{evenement.prix} MAD</b></div>}
          <PrimaryButton text={refuse ? "Réessayer le paiement" : complet ? "Rejoindre la liste d’attente" : payant ? "Payer " + evenement.prix + " MAD" : "Confirmer"} onClick={valider} />
          {refuse && <SecondaryButton text="Changer de mode de paiement" onClick={() => { setRefuse(false); setCarte(""); setMode("Paiement mobile"); }} />}
          </div>
        </>
      )}
    </Drawer>
  );
}
