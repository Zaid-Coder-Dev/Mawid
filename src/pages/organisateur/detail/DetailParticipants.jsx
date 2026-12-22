import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { DangerButton, SecondaryButton } from "../../../components/buttons";
import { SearchInput } from "../../../components/inputs";
import { Avatar, StatusTag } from "../../../components/tags";
import { Popup } from "../../../components/popups";
import { EmptyState } from "../../../components/messages";
import DataTable from "../../../components/tables";
import {
  selectInscriptions,
  selectUtilisateurs,
  updateParticipantPresence,
  removeParticipant,
} from "../../../store/slices/evenements_slice";
import "./Organisateur.css";

function DetailParticipants(props) {
  const dispatch = useDispatch();
  const allInscriptions = useSelector(selectInscriptions);
  const allUtilisateurs = useSelector(selectUtilisateurs);

  const [recherche, setRecherche] = useState("");
  const [popupRetirer, setPopupRetirer] = useState(false);
  const [aRetirer, setARetirer] = useState(null);
  const [motif, setMotif] = useState("");

  const participants = allInscriptions
    .filter((i) => Number(i.evenementId) === Number(props.eventId))
    .map((i) => {
      const u = allUtilisateurs.find(
        (x) => Number(x.id) === Number(i.participantId)
      );
      return {
        ...i,
        prenom: u ? u.prenom : "Inconnu",
        nom: u ? u.nom : "",
        email: u ? u.email : "",
      };
    });

  const filtres = participants.filter((p) =>
    (p.prenom + " " + p.nom)
      .toLowerCase()
      .includes(recherche.toLowerCase())
  );

  function confirmerRetrait() {
    dispatch(removeParticipant({ inscriptionId: aRetirer.id }));
    setPopupRetirer(false);
    setMotif("");
    setARetirer(null);
  }

  // ✅ Marque le bouton actif selon la présence enregistrée
  function boutonPresence(p, valeur, label) {
    const actif = p.presence === valeur;
    return (
      <SecondaryButton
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
        // Si SecondaryButton accepte une prop "active" / "className", ajoute-la :
        // active={actif}
      />
    );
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

    // ✅ AFFICHAGE DE L'ÉTAT DE PRÉSENCE + boutons
    <div className="detail_presence" key={"pr-" + p.id}>
      <span
        className={
          "detail_presence_badge" +
          (p.presence === "present"
            ? " detail_presence_present"
            : p.presence === "absent"
            ? " detail_presence_absent"
            : "")
        }
      >
        {p.presence === "present"
          ? "Présent"
          : p.presence === "absent"
          ? "Absent"
          : "Non marqué"}
      </span>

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
  );
}

export default DetailParticipants;