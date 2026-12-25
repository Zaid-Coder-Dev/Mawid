import { useState } from "react";
import { Search, Ticket, ClipboardList, Star, CirclePlus, Pencil, Users, Mic } from "lucide-react";
import { Tabs } from "../../../../components/navigation";
import { Chip, StatusTag, DateBadge } from "../../../../components/tags";
import { ProgressBar } from "../../../../components/Diagram";
import "./Roles.css";

const items = [
  { value: "participant", label: "Participant" },
  { value: "organisateur", label: "Organisateur" },
];

const roles = {
  participant: {
    titre: "Je découvre, je réserve, je participe.",
    texte: "Pour celles et ceux qui cherchent un événement et veulent y aller sans complication.",
    fonctions: [
      { Icon: Search, titre: "Parcourir et filtrer", texte: "Catégorie, ville, événements gratuits : le bon événement en quelques secondes." },
      { Icon: Ticket, titre: "Réserver sa place", texte: "Chaque réservation a un numéro unique et un statut : confirmée ou en liste d’attente." },
      { Icon: ClipboardList, titre: "Suivre ses réservations", texte: "La page Mes réservations rassemble les dates, les paiements et la présence." },
      { Icon: Star, titre: "Donner son avis", texte: "Une note et un commentaire après l’événement pour aider les organisateurs." },
    ],
  },
  organisateur: {
    titre: "Je crée, je gère, je suis mes inscrits.",
    texte: "Pour celles et ceux qui montent un événement et veulent le voir se remplir.",
    fonctions: [
      { Icon: CirclePlus, titre: "Créer un événement", texte: "Titre, catégorie, date, lieu, capacité maximale et prix, gratuit ou payant." },
      { Icon: Pencil, titre: "Gérer ses événements", texte: "Modifier ou supprimer depuis Mes événements, avec un statut clair pour chacun." },
      { Icon: Users, titre: "Suivre les inscriptions", texte: "Le nombre d’inscrits et les places restantes se mettent à jour pour chaque événement." },
      { Icon: Mic, titre: "Présenter le programme", texte: "Sessions avec horaires et salles, et intervenants présentés sur la page de l’événement." },
    ],
  },
};

function MockParticipant() {
  return (
    <div className="roles_mock">
      <div className="roles_mock_top">
        <Chip text="Réservation RES-0412" />
        <StatusTag status="confirmee" />
      </div>
      <div className="roles_mock_row">
        <DateBadge day={12} month="déc." />
        <div>
          <div className="roles_mock_title">Atelier Développement Web</div>
          <div className="roles_mock_sub">Tétouan · 09:00 – 17:00</div>
        </div>
      </div>
      <div className="roles_mock_line">
        <span>100 MAD · Carte bancaire</span>
        <StatusTag status="accepte" />
      </div>
    </div>
  );
}

function MockOrganisateur() {
  return (
    <div className="roles_mock">
      <div className="roles_mock_kpis">
        <div className="roles_mock_kpi">
          <strong>3</strong>
          <span>événements</span>
        </div>
        <div className="roles_mock_kpi">
          <strong>41</strong>
          <span>inscrits</span>
        </div>
      </div>
      <div className="roles_mock_event">
        <div className="roles_mock_line">
          <span>Conférence sur l’innovation</span>
          <StatusTag status="publie" />
        </div>
        <ProgressBar value={35} />
      </div>
      <div className="roles_mock_event">
        <div className="roles_mock_line">
          <span>Atelier Design Thinking</span>
          <StatusTag status="publie" />
        </div>
        <ProgressBar value={70} />
      </div>
      <div className="roles_mock_event">
        <div className="roles_mock_line">
          <span>Concert de jazz</span>
          <StatusTag status="complet" />
        </div>
        <ProgressBar value={100} />
      </div>
    </div>
  );
}

function Roles() {
  const [role, setRole] = useState("participant");
  const actuel = roles[role];

  return (
    <section>
      <div className="apropos_head apropos_reveal">
        <h2 className="apropos_title">Un espace pour chaque rôle</h2>
        <p className="apropos_lead">Mawid s’adapte à ce que vous venez faire. Choisissez un rôle pour voir ce qu’il permet.</p>
      </div>

      <div className="roles apropos_reveal">
        <Tabs items={items} value={role} onChange={setRole} />

        <div key={role} className="roles_panel">
          <div className="roles_info">
            <h3 className="roles_title">{actuel.titre}</h3>
            <p className="roles_text">{actuel.texte}</p>
            <div className="roles_list">
              {actuel.fonctions.map((fonction) => (
                <div key={fonction.titre} className="roles_fonction">
                  <span className="roles_fonction_icon">
                    <fonction.Icon size={20} strokeWidth={1.8} />
                  </span>
                  <div>
                    <div className="roles_fonction_title">{fonction.titre}</div>
                    <div className="roles_fonction_text">{fonction.texte}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="roles_demo">
            <div className="roles_demo_label">Aperçu</div>
            {role === "participant" ? <MockParticipant /> : <MockOrganisateur />}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Roles;
