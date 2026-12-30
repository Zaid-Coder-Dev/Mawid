import { useState } from "react";
import { changerInscrits } from "../../../store/slices/evenements_slice";
import { useDispatch, useSelector } from "react-redux";
import { DangerButton, PrimaryButton, SecondaryButton } from "../../../components/buttons";
import { SearchInput } from "../../../components/inputs";
import { Avatar, StatusTag } from "../../../components/tags";
import { Popup } from "../../../components/popups";
import { EmptyState } from "../../../components/messages";
import DataTable from "../../../components/tables";
import { updateParticipantPresence, removeParticipant } from "../../../store/slices/inscriptions_slice";

function OngletParticipants(props) {
  const dispatch = useDispatch();
  const allInscriptions = useSelector((state) => state.inscriptions);
  const allUtilisateurs = useSelector((state) => state.auth.utilisateurs);

  const [recherche, setRecherche] = useState("");
  const [popupRetirer, setPopupRetirer] = useState(false);
  const [aRetirer, setARetirer] = useState(null);
  const [motif, setMotif] = useState("");

  const participants = allInscriptions
    .filter((i) => Number(i.evenementId) === Number(props.eventId))
    .filter((i) => i.statut !== "refuse" && i.statut !== "annule" && i.reponse !== "refuse")
    .map((i) => {
      const u = allUtilisateurs.find(
        (x) => Number(x.id) === Number(i.participantId)
      );
      return Object.assign({}, i, {
        prenom: u ? u.prenom : "Inconnu",
        nom: u ? u.nom : "",
        email: u ? u.email : ""
      });
    });

  const filtres = participants.filter((p) => {
    const q = recherche.toLowerCase().trim();
    if (!q) return true;
    const texte = (
      p.prenom +
      " " +
      p.nom +
      " " +
      p.email +
      " " +
      (p.numeroReservation || "")
    ).toLowerCase();
    return texte.includes(q);
  });

  function confirmerRetrait() {
    dispatch(removeParticipant({ inscriptionId: aRetirer.id }));
    if (aRetirer.statut === "confirmee") {
      dispatch(changerInscrits({ id: aRetirer.evenementId, nombre: -1 }));
    }
    setPopupRetirer(false);
    setMotif("");
    setARetirer(null);
  }

  function boutonPresence(p, valeur, label) {
    const Bouton = p.presence === valeur ? PrimaryButton : SecondaryButton;
    return (
      <Bouton
        key={valeur}
        text={label}
        onClick={() =>
          dispatch(
            updateParticipantPresence({
              inscriptionId: p.id,
              presence: valeur,
            })
          )
        }
      />
    );
  }

  function badgePresence(p) {
    const valeur = p.presence;
    let classe = "detail_presence_badge";
    let texte = "Non marqué";

    if (valeur === "present") {
      classe += " detail_presence_present";
      texte = "Présent";
    } else if (valeur === "absent") {
      classe += " detail_presence_absent";
      texte = "Absent";
    }

    return <span className={classe}>{texte}</span>;
  }

  const lignes = filtres.map((p) => [
    <div className="detail_participant_cell" key={p.id}>
      <Avatar
        initials={(p.prenom[0] || "?") + (p.nom[0] || "")}
        size={36}
      />
      <div>
        <div>{p.prenom + " " + p.nom}</div>
        <div>{p.email}</div>
      </div>
    </div>,

    p.numeroReservation || "RES-0" + p.id,

    <StatusTag status={p.statut} key={"st-" + p.id} />,

    <div className="detail_presence" key={"pr-" + p.id}>
      {badgePresence(p)}
      <div className="detail_presence_actions">
        {boutonPresence(p, "present", "Présent")}
        {boutonPresence(p, "absent", "Absent")}
      </div>
    </div>,

    <DangerButton
      key={"rm-" + p.id}
      text="Retirer"
      onClick={() => {
        setARetirer(p);
        setPopupRetirer(true);
      }}
    />,
  ]);

  return (
    <>
      <style>{`
        .detail_tab {
          width: 100%;
          max-width: 100%;
          box-sizing: border-box;
          overflow-x: auto;
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .detail_tab::-webkit-scrollbar {
          display: none;
        }

        .detail_tab table {
          min-width: 720px;
          width: 100%;
          border-collapse: collapse;
        }

        .detail_participant_cell {
          display: flex;
          align-items: center;
          gap: 8px;
          min-width: 0;
        }
        .detail_participant_cell > div {
          min-width: 0;
        }
        .detail_participant_cell > div > div:first-child {
          font-weight: 600;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .detail_participant_cell > div > div:last-child {
          font-size: 12px;
          color: var(--muted);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .detail_presence {
          display: flex;
          flex-direction: column;
          gap: 6px;
          min-width: 0;
        }
        .detail_presence_badge {
          display: inline-block;
          font-size: 11px;
          font-weight: 600;
          padding: 2px 8px;
          border-radius: 999px;
          background: var(--bg);
          color: var(--muted);
          white-space: nowrap;
          width: fit-content;
        }
        .detail_presence_present {
          background: color-mix(in srgb, var(--cat-sport) 20%, var(--white));
          color: var(--ink);
        }
        .detail_presence_absent {
          background: var(--coral-50);
          color: var(--danger);
        }
        .detail_presence_actions {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
        }

        @media (max-width: 768px) {
          .detail_tab table {
            min-width: 640px;
          }
          .detail_presence_actions {
            flex-direction: column;
            align-items: flex-start;
          }
        }

        @media (max-width: 480px) {
          .detail_tab table {
            min-width: 560px;
          }
        }
      `}</style>

      <div className="detail_tab">
        <SearchInput
          placeholder="Rechercher un participant..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />

        {filtres.length === 0 ? (
          <EmptyState
            title="Aucun participant"
            text="Aucun participant trouvé."
          />
        ) : (
          <DataTable
            columns={[
              "PARTICIPANT",
              "RÉSERVATION",
              "STATUT",
              "PRÉSENCE",
              "ACTIONS",
            ]}
            rows={lignes}
          />
        )}

        {popupRetirer && aRetirer && (
          <Popup
            title={
              "Retirer " + aRetirer.prenom + " " + aRetirer.nom + " ?"
            }
            body={
              "Sa réservation sera annulée. Le participant sera prévenu par e-mail."
            }
            textArea={true}
            textAreaLabel="Motif (envoyé au participant)"
            textAreaValue={motif}
            onTextAreaChange={(e) => setMotif(e.target.value)}
            confirmLabel="Retirer le participant"
            tone="danger"
            onConfirm={confirmerRetrait}
            onCancel={() => setPopupRetirer(false)}
          />
        )}
      </div>
    </>
  );
}

export default OngletParticipants;