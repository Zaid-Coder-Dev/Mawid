import { useState } from "react";
import { useSelector } from "react-redux";
import { Bell } from "lucide-react";
import { StatusTag, Chip } from "../../../../components/tags";
import { PrimaryButton, SecondaryButton } from "../../../../components/buttons";
import { ProgressBar } from "../../../../components/Diagram";
import "./Simulation.css";

const total = 13;

const numeros = {
  creation: 1,
  debut: 2,
  recap: 3,
  paiement: 4,
  attente: 5,
  refuse: 5,
  confirme: 6,
  salma: 7,
  liste: 8,
  libere: 9,
  propose: 10,
  annule: 10,
  fin: 11,
  session: 12,
  presence: 13,
  absence: 13,
};

const tours = {
  creation: "organisateur",
  debut: "participant",
  recap: "participant",
  paiement: "participant",
  attente: "organisateur",
  salma: "participant",
  libere: "organisateur",
  propose: "participant",
  session: "organisateur",
};

const narrations = {
  creation: "L’organisateur crée son événement : titre, date, prix, nombre de places.",
  debut: "L’événement est publié. Amine le découvre et il reste une seule place.",
  recap: "Amine passe par les étapes d’inscription.",
  paiement: "Il paie en ligne pour réserver sa place.",
  attente: "L’organisateur est notifié. Il doit accepter ou refuser l’inscription.",
  refuse: "Amine voit le refus et son paiement remboursé. Revenez en arrière pour continuer l’histoire.",
  confirme: "Amine a son billet. L’événement est maintenant complet.",
  salma: "Salma arrive à son tour. L’événement est complet.",
  liste: "Salma est sur la liste d’attente. Rien à payer pour l’instant.",
  libere: "Une place est libre. L’organisateur peut la proposer à la première personne de la liste.",
  propose: "Salma reçoit une notification. Elle peut payer pour confirmer la place, ou la refuser.",
  annule: "Salma a refusé la place. Fin de cette version de l’histoire.",
  fin: "Salma est confirmée. L’événement est de nouveau complet. Place au jour J.",
  session: "C’est le jour de l’événement. L’organisateur prend la présence des inscrits.",
  presence: "Présence enregistrée. Salma voit qu’elle est notée présente. Fin de l’histoire.",
  absence: "Absence enregistrée. Salma voit qu’elle est notée absente. Fin de l’histoire.",
};

function Simulation() {
  const evenements = useSelector((state) => state.evenements);
  const evenement = evenements.filter((item) => item.statut === "publie")[0];

  const [etape, setEtape] = useState("creation");
  const [journal, setJournal] = useState([]);

  const capacite = 1;
  const montant = evenement.prix + " MAD";

  let inscrits = 0;
  if (etape === "confirme" || etape === "salma" || etape === "liste" || etape === "fin" || etape === "session" || etape === "presence" || etape === "absence") {
    inscrits = 1;
  }
  const pourcentage = Math.round((inscrits / capacite) * 100);

  let nom = "Amine";
  if (numeros[etape] >= 7) {
    nom = "Salma";
  }
  if (etape === "libere" || etape === "propose" || etape === "annule" || etape === "fin") {
    nom = "Salma";
  }

  let statutEvenement = "publie";
  if (inscrits === capacite) {
    statutEvenement = "complet";
  }
  if (etape === "session" || etape === "presence" || etape === "absence") {
    statutEvenement = "encours";
  }

  const publie = etape !== "creation";
  const tour = tours[etape];
  const termine = etape === "annule" || etape === "presence" || etape === "absence";
  const notification = etape === "attente" || etape === "libere" || etape === "propose";

  function aller(prochaine, message) {
    setEtape(prochaine);
    if (message) {
      setJournal(journal.concat([message]));
    }
  }

  function revenir() {
    setEtape("attente");
    setJournal(journal.filter((ligne, index) => index < journal.length - 1));
  }

  function recommencer() {
    setEtape("creation");
    setJournal([]);
  }

  const etapesInscription = ["Récapitulatif", "Paiement", "Billet"];
  let indexEtape = 0;
  if (etape === "paiement") {
    indexEtape = 1;
  }
  if (etape === "attente") {
    indexEtape = 2;
  }

  let participant = <p className="sim_text">Aucun événement à découvrir pour l’instant.</p>;
  if (etape === "debut") {
    participant = <PrimaryButton text="S’inscrire" onClick={() => aller("recap", null)} />;
  }
  if (etape === "recap" || etape === "paiement" || etape === "attente") {
    participant = (
      <div className="sim_stack">
        <div className="sim_steps">
          {etapesInscription.map((libelle, index) => (
            <span key={libelle} className={index === indexEtape ? "sim_step sim_step_on" : "sim_step"}>{libelle}</span>
          ))}
        </div>
        {etape === "recap" && (
          <div className="sim_recap">
            <span>{evenement.titre}</span>
            <strong>{montant}</strong>
          </div>
        )}
        {etape === "recap" && <PrimaryButton text="Continuer vers le paiement" onClick={() => aller("paiement", null)} />}
        {etape === "paiement" && <div className="sim_card">Carte bancaire · •••• •••• •••• 4242</div>}
        {etape === "paiement" && (
          <PrimaryButton text={"Payer " + montant} onClick={() => aller("attente", "Amine paie " + montant + " et s’inscrit. L’organisateur reçoit la demande.")} />
        )}
        {etape === "attente" && (
          <div className="sim_tags">
            <StatusTag status="enattente" />
            <StatusTag status="accepte" />
          </div>
        )}
        {etape === "attente" && <p className="sim_text">Votre billet est prêt. L’organisateur doit encore valider votre inscription.</p>}
      </div>
    );
  }
  if (etape === "refuse") {
    participant = (
      <div className="sim_stack">
        <div className="sim_tags">
          <StatusTag status="refuse" />
          <StatusTag status="rembourse" />
        </div>
        <p className="sim_text">Votre inscription a été refusée. Vous êtes remboursé.</p>
      </div>
    );
  }
  if (etape === "confirme") {
    participant = (
      <div className="sim_stack">
        <div className="sim_tags">
          <StatusTag status="confirmee" />
          <StatusTag status="accepte" />
        </div>
        <p className="sim_text">Réservation RES-0414. Vous la retrouvez dans Mes réservations.</p>
      </div>
    );
  }
  if (etape === "salma") {
    participant = (
      <div className="sim_stack">
        <StatusTag status="complet" />
        <PrimaryButton text="Rejoindre la liste d’attente" onClick={() => aller("liste", "Salma rejoint la liste d’attente.")} />
      </div>
    );
  }
  if (etape === "liste" || etape === "libere") {
    participant = (
      <div className="sim_stack">
        <StatusTag status="listeattente" />
        <p className="sim_text">Vous êtes première sur la liste d’attente. Rien à payer pour l’instant.</p>
      </div>
    );
  }
  if (etape === "propose") {
    participant = (
      <div className="sim_stack">
        <StatusTag status="placeproposee" />
        <p className="sim_text">Une place est proposée. Payez pour la confirmer.</p>
        <div className="sim_buttons">
          <PrimaryButton text={"Payer " + montant} onClick={() => aller("fin", "Salma accepte la place et paie " + montant + ".")} />
          <SecondaryButton text="Refuser" onClick={() => aller("annule", "Salma refuse la place.")} />
        </div>
      </div>
    );
  }
  if (etape === "annule") {
    participant = (
      <div className="sim_stack">
        <StatusTag status="annule" />
        <p className="sim_text">Vous avez refusé la place proposée.</p>
      </div>
    );
  }
  if (etape === "fin") {
    participant = (
      <div className="sim_stack">
        <div className="sim_tags">
          <StatusTag status="confirmee" />
          <StatusTag status="accepte" />
        </div>
        <p className="sim_text">Réservation RES-0415. Vous la retrouvez dans Mes réservations.</p>
      </div>
    );
  }
  if (etape === "session") {
    participant = (
      <div className="sim_stack">
        <div className="sim_tags">
          <StatusTag status="encours" />
          <StatusTag status="confirmee" />
        </div>
        <p className="sim_text">L’événement a commencé. Présentez votre réservation RES-0415 à l’entrée.</p>
      </div>
    );
  }
  if (etape === "presence" || etape === "absence") {
    participant = (
      <div className="sim_stack">
        <div className="sim_tags">
          <StatusTag status="encours" />
          <Chip text={etape === "presence" ? "Présente" : "Absente"} />
        </div>
        <p className="sim_text">{etape === "presence" ? "L’organisateur a confirmé votre présence." : "L’organisateur vous a noté absente."}</p>
      </div>
    );
  }

  let organisateur = <p className="sim_text">Aucune notification pour le moment.</p>;
  if (etape === "creation") {
    organisateur = (
      <div className="sim_stack">
        <div className="sim_fields">
          <div className="sim_field"><span>Titre</span><strong>{evenement.titre}</strong></div>
          <div className="sim_field"><span>Catégorie</span><strong>{evenement.categorie}</strong></div>
          <div className="sim_field"><span>Date</span><strong>12 déc. · 09:00</strong></div>
          <div className="sim_field"><span>Lieu</span><strong>{evenement.ville}</strong></div>
          <div className="sim_field"><span>Prix</span><strong>{montant}</strong></div>
          <div className="sim_field"><span>Capacité</span><strong>1 place</strong></div>
          <div className="sim_field sim_field_wide"><span>Validation manuelle</span><strong>Oui, j’accepte chaque inscription</strong></div>
        </div>
        <PrimaryButton text="Publier l’événement" onClick={() => aller("debut", "L’organisateur publie l’événement : 1 place, " + montant + ".")} />
      </div>
    );
  }
  if (etape === "attente") {
    organisateur = (
      <div className="sim_stack">
        <div className="sim_request">
          <strong>Nouvelle inscription</strong>
          <span>{"Amine B. · paiement de " + montant + " reçu"}</span>
        </div>
        <div className="sim_buttons">
          <PrimaryButton text="Accepter" onClick={() => aller("confirme", "L’organisateur accepte l’inscription d’Amine.")} />
          <SecondaryButton text="Refuser" onClick={() => aller("refuse", "L’organisateur refuse. Le paiement est remboursé automatiquement.")} />
        </div>
      </div>
    );
  }
  if (etape === "refuse") {
    organisateur = (
      <div className="sim_stack">
        <div className="sim_tags">
          <StatusTag status="refuse" />
          <StatusTag status="rembourse" />
        </div>
        <p className="sim_text">Inscription refusée. Le paiement est remboursé.</p>
      </div>
    );
  }
  if (etape === "confirme" || etape === "salma") {
    organisateur = (
      <div className="sim_stack">
        <StatusTag status="confirmee" />
        <p className="sim_text">Amine est confirmé et son paiement est reçu. Plus aucune place disponible.</p>
      </div>
    );
  }
  if (etape === "liste") {
    organisateur = (
      <div className="sim_stack">
        <StatusTag status="listeattente" />
        <p className="sim_text">Salma est sur la liste d’attente. Aucune place libre pour l’instant.</p>
      </div>
    );
  }
  if (etape === "libere") {
    organisateur = (
      <div className="sim_stack">
        <div className="sim_request">
          <strong>Une place s’est libérée</strong>
          <span>Amine a annulé. Son paiement de {montant} est remboursé.</span>
        </div>
        <PrimaryButton text="Proposer la place à Salma" onClick={() => aller("propose", "L’organisateur propose la place à Salma.")} />
      </div>
    );
  }
  if (etape === "propose") {
    organisateur = (
      <div className="sim_stack">
        <StatusTag status="placeproposee" />
        <p className="sim_text">Place proposée à Salma. En attente de sa réponse.</p>
      </div>
    );
  }
  if (etape === "annule") {
    organisateur = (
      <div className="sim_stack">
        <StatusTag status="annule" />
        <p className="sim_text">Salma a refusé la place. Vous pouvez la proposer à la personne suivante.</p>
      </div>
    );
  }
  if (etape === "fin") {
    organisateur = (
      <div className="sim_stack">
        <div className="sim_tags">
          <StatusTag status="confirmee" />
          <StatusTag status="accepte" />
        </div>
        <p className="sim_text">{"Salma est confirmée. Paiement de " + montant + " reçu. L’événement est de nouveau complet."}</p>
      </div>
    );
  }
  if (etape === "session") {
    organisateur = (
      <div className="sim_stack">
        <div className="sim_request">
          <strong>Liste des présences</strong>
          <span>Salma B. · réservation RES-0415</span>
        </div>
        <div className="sim_buttons">
          <PrimaryButton text="Présente" onClick={() => aller("presence", "L’organisateur marque Salma présente.")} />
          <SecondaryButton text="Absente" onClick={() => aller("absence", "L’organisateur marque Salma absente.")} />
        </div>
      </div>
    );
  }
  if (etape === "presence" || etape === "absence") {
    organisateur = (
      <div className="sim_stack">
        <div className="sim_tags">
          <StatusTag status="encours" />
          <Chip text={etape === "presence" ? "Salma · présente" : "Salma · absente"} />
        </div>
        <p className="sim_text">Présence enregistrée pour cette session.</p>
      </div>
    );
  }

  let action = null;
  if (etape === "confirme") {
    action = <SecondaryButton text="Faire arriver Salma" onClick={() => aller("salma", "Salma arrive sur l’événement : il est complet.")} />;
  }
  if (etape === "liste") {
    action = <SecondaryButton text="Amine annule sa réservation" onClick={() => aller("libere", "Amine annule. Son paiement est remboursé et une place se libère.")} />;
  }
  if (etape === "fin") {
    action = <SecondaryButton text="Passer au jour de l’événement" onClick={() => aller("session", "Jour J : l’événement commence.")} />;
  }
  if (etape === "refuse") {
    action = <SecondaryButton text="Revenir en arrière" onClick={revenir} />;
  }
  if (termine) {
    action = <SecondaryButton text="Recommencer" onClick={recommencer} />;
  }

  return (
    <section>
      <div className="apropos_head apropos_reveal">
        <h2 className="apropos_title">Une histoire, vue des deux côtés</h2>
        <p className="apropos_lead">Suivez un événement payant de sa création jusqu’à la prise de présence. Chaque action d’un côté change ce que voit l’autre.</p>
      </div>

      <div className="sim apropos_reveal">
        <div className="sim_guide">
          <div className="sim_guide_top">
            <span className="sim_guide_count">{"Étape " + numeros[etape] + " sur " + total}</span>
            {action}
          </div>
          <ProgressBar value={Math.round((numeros[etape] / total) * 100)} />
          <span className="sim_guide_text">{narrations[etape]}</span>
        </div>

        <div className="sim_grid">
          <div className={tour === "participant" ? "sim_window sim_window_turn" : "sim_window"}>
            <div className="sim_window_bar">
              <span className="sim_window_role">{"Participant · " + nom}</span>
              {tour === "participant" && (
                <span className="sim_window_hint">
                  {notification && <Bell size={14} strokeWidth={2} />}
                  {notification ? "Notification" : "À vous de jouer"}
                </span>
              )}
            </div>
            {publie && (
              <div className="sim_event">
                <div className="sim_event_title">{evenement.titre}</div>
                <div className="sim_event_sub">{evenement.ville + " · 12 déc. · " + montant}</div>
              </div>
            )}
            <div className="sim_body">{participant}</div>
          </div>

          <div className={tour === "organisateur" ? "sim_window sim_window_turn" : "sim_window"}>
            <div className="sim_window_bar">
              <span className="sim_window_role">Organisateur</span>
              {tour === "organisateur" && (
                <span className="sim_window_hint">
                  {notification && <Bell size={14} strokeWidth={2} />}
                  {notification ? "Notification" : "À vous de jouer"}
                </span>
              )}
            </div>
            {publie && (
              <div className="sim_event">
                <div className="sim_event_head">
                  <div className="sim_event_title">{evenement.titre}</div>
                  <StatusTag status={statutEvenement} />
                </div>
                <ProgressBar value={pourcentage} />
                <div className="sim_event_sub">{inscrits + " / " + capacite + " inscrit"}</div>
              </div>
            )}
            <div className="sim_body">{organisateur}</div>
          </div>
        </div>

        <div className="sim_journal">
          <div className="sim_journal_title">Ce qui s’est passé</div>
          {journal.length === 0 && <p className="sim_text">Rien encore. Faites le premier clic.</p>}
          {journal.map((ligne, index) => (
            <div key={index} className="sim_journal_line">
              <span className="sim_journal_number">{index + 1}</span>
              <span>{ligne}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Simulation;
