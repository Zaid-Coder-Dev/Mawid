
import { versPage, versStore, prochainId } from "../conversionSessions";
import { ajouterIntervenant } from "../../../store/slices/intervenants_slice";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { PrimaryButton, SecondaryButton } from "../../../components/buttons";
import { Popup } from "../../../components/popups";
import { TextInput, TimeInput } from "../../../components/inputs";
import DataTable from "../../../components/tables";
import { EmptyState } from "../../../components/messages";
import { updateSession, addSession } from "../../../store/slices/sessions_slice";
import "./GererEvenement.css";

function OngletSessions(props) {
  const dispatch = useDispatch();
  const sessionsStore = useSelector((state) => state.sessions);
  const intervenants = useSelector((state) => state.intervenants);
  const evenements = useSelector((state) => state.evenements);

  const allSessions = sessionsStore.map((s) => versPage(s, intervenants));
  const sessions = allSessions.filter(
    (s) => Number(s.evenementId) === Number(props.eventId)
  );

  const [popup, setPopup] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [erreur, setErreur] = useState("");
  const [courante, setCourante] = useState({
    titre: "",
    debut: "",
    fin: "",
    salle: "",
    intervenant: "",
    evenementId: props.eventId,
  });

  function ouvrirAjout() {
    setCourante({
      titre: "",
      debut: "",
      fin: "",
      salle: "",
      intervenant: "",
      evenementId: Number(props.eventId),
    });
    setEditMode(false);
    setErreur("");
    setPopup(true);
  }

  function ouvrirEdition(s) {
    setCourante(Object.assign({}, s));
    setEditMode(true);
    setErreur("");
    setPopup(true);
  }

  function enregistrer() {
    if (!courante.titre || !courante.debut || !courante.fin) {
      setErreur("Renseignez le titre, l'heure de début et l'heure de fin.");
      return;
    }

    if (courante.debut >= courante.fin) {
      setErreur("L'heure de fin doit être après l'heure de début.");
      return;
    }

    const nom = courante.intervenant.trim();
    const personne = intervenants.find(
      (item) => item.prenom + " " + item.nom === nom
    );

    let intervenantId = personne ? personne.id : null;

    if (!personne && nom !== "") {
      intervenantId = prochainId(intervenants);

      dispatch(
        ajouterIntervenant({
          id: intervenantId,
          prenom: nom.split(" ")[0],
          nom: nom.split(" ").slice(1).join(" "),
          fonction: "",
          biographie: "",
        })
      );
    }

    const evenement = evenements.find(
      (item) => item.id === Number(props.eventId)
    );
    const date = evenement.dateDebut.slice(0, 10);

    if (editMode) {
      dispatch(updateSession(versStore(courante, date, intervenantId)));
    } else {
      dispatch(addSession(versStore(courante, date, intervenantId)));
    }

    setPopup(false);
  }

  const lignes = sessions.map((s) => [
    s.debut + " – " + s.fin,
    s.titre,
    s.intervenant || "Non assigné",
    s.salle || "Non assignée",
    <SecondaryButton
      key={s.id}
      text="Modifier"
      onClick={() => ouvrirEdition(s)}
    />,
  ]);

  return (
    <div className="detail_tab">
      <div className="detail_tab_header">
        <div>
          <h2>Programme</h2>
          <p>{sessions.length} session(s) au total</p>
        </div>
        <PrimaryButton text="Ajouter une session" onClick={ouvrirAjout} />
      </div>

      {sessions.length === 0 ? (
        <EmptyState
          title="Aucune session"
          text="Aucune session pour le moment."
        />
      ) : (
        <DataTable
          columns={["HORAIRE", "SESSION", "INTERVENANT", "SALLE", "ACTIONS"]}
          rows={lignes}
        />
      )}

      {popup && (
        <Popup
          title={editMode ? "Modifier la session" : "Ajouter une session"}
          body={
            <div className="detail_popup_form">
              <TextInput
                label="Titre de la session *"
                value={courante.titre}
                onChange={(e) =>
                  setCourante(Object.assign({}, courante, {
                    titre: e.target.value
                  }))
                }
                placeholder="Ex. Base de données"
              />

              <div className="detail_row_2">
                <TimeInput
                  label="Début *"
                  value={courante.debut}
                  onChange={(e) =>
                    setCourante(Object.assign({}, courante, {
                      debut: e.target.value
                    }))
                  }
                />
                <TimeInput
                  label="Fin *"
                  value={courante.fin}
                  onChange={(e) =>
                    setCourante(Object.assign({}, courante, {
                      fin: e.target.value
                    }))
                  }
                />
              </div>

              <TextInput
                label="Salle"
                value={courante.salle}
                onChange={(e) =>
                  setCourante(Object.assign({}, courante, {
                    salle: e.target.value
                  }))
                }
                placeholder="Ex. Salle 3"
              />

              <TextInput
                label="Intervenant"
                value={courante.intervenant}
                onChange={(e) =>
                  setCourante(Object.assign({}, courante, {
                    intervenant: e.target.value
                  }))
                }
                placeholder="Nom de l'intervenant"
              />

              {erreur && (
                <p role="alert" style={{ color: "var(--danger)", margin: 0 }}>
                  {erreur}
                </p>
              )}
            </div>
          }
          confirmLabel={editMode ? "Enregistrer" : "Ajouter la session"}
          onConfirm={enregistrer}
          onCancel={() => setPopup(false)}
        />
      )}
    </div>
  );
}

export default OngletSessions;
