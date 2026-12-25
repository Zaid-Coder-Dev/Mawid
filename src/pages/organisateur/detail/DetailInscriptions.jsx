import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { PrimaryButton, SecondaryButton } from "../../../components/buttons";
import { Tabs } from "../../../components/navigation";
import { Avatar, StatusTag } from "../../../components/tags";
import { EmptyState } from "../../../components/messages";
import DataTable from "../../../components/tables";
import {
  selectInscriptions,
  selectUtilisateurs,
  updateInscriptionStatus,
  acceptAllInscriptions,
  proposeWaitlistSpot,
} from "../../../store/slices/evenements_slice";
import "./Organisateur.css";

function DetailInscriptions(props) {
  const dispatch = useDispatch();
  const allInscriptions = useSelector(selectInscriptions);
  const allUtilisateurs = useSelector(selectUtilisateurs);

  const [onglet, setOnglet] = useState("enattente");

  const inscriptions = allInscriptions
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

  const onglets = [
    {
      value: "enattente",
      label: "À traiter",
      count: inscriptions.filter((i) => i.statut === "enattente").length,
    },
    {
      value: "listeattente",
      label: "Liste d'attente",
      count: inscriptions.filter(
        (i) => i.statut === "listeattente" || i.statut === "placeproposee"
      ).length,
    },
    {
      value: "refuse",
      label: "Refusées",
      count: inscriptions.filter((i) => i.statut === "refuse").length,
    },
    {
      value: "toutes",
      label: "Toutes",
      count: inscriptions.length,
    },
  ];

  let filtrees = inscriptions;
  if (onglet === "enattente")
    filtrees = inscriptions.filter((i) => i.statut === "enattente");
  if (onglet === "listeattente")
    filtrees = inscriptions.filter(
      (i) => i.statut === "listeattente" || i.statut === "placeproposee"
    );
  if (onglet === "refuse")
    filtrees = inscriptions.filter((i) => i.statut === "refuse");

  // ✅ Action réelle pour CHAQUE statut
  function actionsPour(p) {
    // En attente → Accepter / Refuser
    if (p.statut === "enattente") {
      return (
        <div className="detail_actions" key={"ac-" + p.id}>
          <PrimaryButton
            text="Accepter"
            onClick={() =>
              dispatch(
                updateInscriptionStatus({
                  inscriptionId: p.id,
                  statut: "confirmee",
                })
              )
            }
          />
          <SecondaryButton
            text="Refuser"
            onClick={() =>
              dispatch(
                updateInscriptionStatus({
                  inscriptionId: p.id,
                  statut: "refuse",
                })
              )
            }
          />
        </div>
      );
    }

    // Liste d'attente / place proposée → Proposer la place
    if (p.statut === "listeattente" || p.statut === "placeproposee") {
      return (
        <div className="detail_actions" key={"ac-" + p.id}>
          <SecondaryButton
            text="Proposer la place"
            onClick={() =>
              dispatch(proposeWaitlistSpot({ inscriptionId: p.id }))
            }
          />
          <SecondaryButton
            text="Refuser"
            onClick={() =>
              dispatch(
                updateInscriptionStatus({
                  inscriptionId: p.id,
                  statut: "refuse",
                })
              )
            }
          />
        </div>
      );
    }

    // Confirmée → Annuler la confirmation (remettre en attente)
    if (p.statut === "confirmee") {
      return (
        <SecondaryButton
          key={"ac-" + p.id}
          text="Annuler"
          onClick={() =>
            dispatch(
              updateInscriptionStatus({
                inscriptionId: p.id,
                statut: "enattente",
              })
            )
          }
        />
      );
    }

    // Refusée → Réintégrer (remettre en attente)
    if (p.statut === "refuse") {
      return (
        <SecondaryButton
          key={"ac-" + p.id}
          text="Réintégrer"
          onClick={() =>
            dispatch(
              updateInscriptionStatus({
                inscriptionId: p.id,
                statut: "enattente",
              })
            )
          }
        />
      );
    }

    // Tout autre statut → pas d'action
    return <span key={"ac-" + p.id} className="detail_action_vide">—</span>;
  }

  const lignes = filtrees.map((p) => [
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

    p.numeroReservation || "—",

    p.dateInscription || "Récemment",

    <StatusTag status={p.statut} key={"st-" + p.id} />,

    actionsPour(p),
  ]);

  return (
    <>
    

      <div className="detail_tab">
        <div className="detail_tabs_bar">
          <Tabs items={onglets} value={onglet} onChange={setOnglet} />
          {onglet === "enattente" && (
            <SecondaryButton
              text="Tout accepter"
              onClick={() =>
                dispatch(
                  acceptAllInscriptions({ evenementId: props.eventId })
                )
              }
            />
          )}
        </div>

        {filtrees.length === 0 ? (
          <EmptyState
            title="Aucune inscription"
            text="Aucune inscription dans cette catégorie."
          />
        ) : (
          <DataTable
            columns={[
              "PARTICIPANT",
              "RÉSERVATION",
              "DEMANDE",
              "STATUT",
              "ACTION",
            ]}
            rows={lignes}
          />
        )}
      </div>
    </>
  );
}

export default DetailInscriptions;