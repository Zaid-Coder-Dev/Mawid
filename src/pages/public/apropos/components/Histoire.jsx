import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { RotateCcw } from "lucide-react";
import { PrimaryButton, SecondaryButton } from "../../../../components/buttons";
import logo from "../../../../assets/logo-mark.png";
import { SceneCreer, SceneInscrire, SceneValider, SceneResultat, ScenePresence } from "./Scenes";
import "./Histoire.css";

const situations = [
  {
    nom: "Créer",
    role: "Organisateur",
    titre: "L’organisateur crée son événement",
    texte: "Salma organise un atelier. Elle remplit le formulaire : titre, catégorie, date, lieu, prix et nombre de places. Elle choisit aussi de valider chaque inscription elle-même.",
    phases: 9,
    legendes: [
      "Salma ouvre la page Créer un événement.",
      "Elle écrit le titre.",
      "Elle choisit la catégorie.",
      "Elle fixe la date.",
      "Elle indique le lieu.",
      "Elle fixe le prix.",
      "Elle limite l’événement à une place.",
      "Elle active la validation manuelle.",
      "Elle clique sur Publier.",
      "L’événement est en ligne.",
    ],
  },
  {
    nom: "S’inscrire",
    role: "Participant",
    titre: "Le participant trouve l’événement et s’inscrit",
    texte: "Amine cherche un atelier. Il filtre la liste, ouvre l’événement, puis s’inscrit : récapitulatif, paiement, billet. Il paie tout de suite.",
    phases: 8,
    legendes: [
      "Amine ouvre la liste des événements.",
      "Il tape « Atelier » dans la recherche.",
      "Il choisit la catégorie Atelier.",
      "La liste ne montre plus que cet événement.",
      "Il ouvre la carte.",
      "Il découvre la page de l’événement.",
      "Il clique sur S’inscrire.",
      "Il paie par carte bancaire.",
      "Son billet est prêt, en attente de validation.",
    ],
  },
  {
    nom: "Valider",
    role: "Organisateur",
    titre: "L’organisateur reçoit les demandes",
    texte: "Salma est notifiée. Deux personnes se sont inscrites pour une seule place. Elle accepte l’une et refuse l’autre. Les deux décisions sont visibles ici en même temps.",
    phases: 4,
    legendes: [
      "Deux demandes arrivent, avec une notification.",
      "Salma accepte Amine.",
      "Amine est confirmé : l’événement est complet.",
      "Salma refuse Karim.",
      "Karim est refusé et son paiement est remboursé.",
    ],
  },
  {
    nom: "Résultat",
    role: "Participants",
    titre: "Chaque participant voit la décision",
    texte: "Les participants reçoivent le résultat dans Mes réservations. Amine a son billet confirmé. Karim voit le refus et son remboursement.",
    phases: 3,
    legendes: [
      "Les deux participants avaient une réservation en attente.",
      "Amine reçoit une notification : son billet est confirmé.",
      "Karim reçoit une notification : refus et remboursement.",
      "Chacun sait où il en est.",
    ],
  },
  {
    nom: "Présence",
    role: "Organisateur",
    titre: "Le jour J, l’organisateur prend la présence",
    texte: "L’événement est en cours. Salma ouvre la liste des participants confirmés et note qui est venu. Vous pouvez essayer : cliquez sur Présent ou Absent.",
    phases: 3,
    legendes: [
      "C’est le jour de l’événement. Il est en cours.",
      "Salma s’apprête à noter Amine.",
      "Elle le marque présent.",
      "La présence est enregistrée.",
    ],
  },
];

function Histoire() {
  const evenements = useSelector((state) => state.evenements);
  const publies = evenements.filter((item) => item.statut === "publie");
  const evenement = publies[0];

  const autres = [];
  for (let i = 1; i <= 2; i++) {
    autres.push({
      id: publies[i].id,
      titre: publies[i].titre,
      categorie: publies[i].categorie,
      ville: publies[i].ville,
      dateDebut: publies[i].dateDebut,
      capaciteMax: publies[i].capaciteMax,
      inscrits: publies[i].inscrits,
      prix: publies[i].prix,
      statut: "publie",
    });
  }

  const [scene, setScene] = useState(0);
  const [relance, setRelance] = useState(0);
  const [phase, setPhase] = useState(0);

  const situation = situations[scene];

  useEffect(() => {
    setPhase(0);
    const timers = [];
    for (let i = 1; i <= situation.phases + 1; i++) {
      timers.push(setTimeout(() => setPhase(i), i * 1100));
    }
    return () => timers.forEach((timer) => clearTimeout(timer));
  }, [scene, relance, situation.phases]);

  const phaseScene = phase > situation.phases ? situation.phases : phase;
  const legende = situation.legendes[phase] || situation.legendes[situation.legendes.length - 1];
  const fini = phase > situation.phases;
  const derniere = scene === situations.length - 1;

  function aller(numero) {
    setScene(numero);
    setRelance(relance + 1);
  }

  return (
    <section>
      <div className="apropos_head apropos_reveal">
        <h2 className="apropos_title">L’histoire d’un événement</h2>
        <p className="apropos_lead">Cinq situations, du formulaire de création jusqu’à la prise de présence. Regardez, et suivez le guide.</p>
      </div>

      <div className="histoire apropos_reveal">
        <div className="histoire_steps">
          {situations.map((item, index) => (
            <button key={item.nom} className={index === scene ? "histoire_step histoire_step_on" : "histoire_step"} onClick={() => aller(index)}>
              <span className="histoire_step_number">{index + 1}</span>
              <span className="histoire_step_name">{item.nom}</span>
            </button>
          ))}
        </div>

        <div key={scene + "-" + relance} className="histoire_narrator">
          <img className="histoire_avatar" src={logo} alt="" width="48" height="48" />
          <div className="histoire_bubble">
            <div className="histoire_kicker">{"Situation " + (scene + 1) + " · " + situation.role}</div>
            <h3 className="histoire_title">{situation.titre}</h3>
            <p className="histoire_text">{situation.texte}</p>
            <div className="histoire_caption">
              <span className="histoire_dot"></span>
              <span>{legende}</span>
            </div>
          </div>
        </div>

        <div key={"scene-" + scene + "-" + relance} className="histoire_stage">
          {scene === 0 && <SceneCreer phase={phaseScene} evenement={evenement} />}
          {scene === 1 && <SceneInscrire phase={phaseScene} evenement={evenement} autres={autres} />}
          {scene === 2 && <SceneValider phase={phaseScene} evenement={evenement} />}
          {scene === 3 && <SceneResultat phase={phaseScene} evenement={evenement} />}
          {scene === 4 && <ScenePresence phase={phaseScene} evenement={evenement} />}
        </div>

        <div className="histoire_controls">
          {scene > 0 ? <SecondaryButton text="Précédent" onClick={() => aller(scene - 1)} /> : <span></span>}
          <button className="histoire_replay" onClick={() => setRelance(relance + 1)}>
            <RotateCcw size={16} strokeWidth={2} />
            Rejouer
          </button>
          {derniere ? <PrimaryButton text="Recommencer l’histoire" onClick={() => aller(0)} /> : <PrimaryButton text={fini ? "Situation suivante" : "Suivant"} onClick={() => aller(scene + 1)} />}
        </div>
      </div>
    </section>
  );
}

export default Histoire;
