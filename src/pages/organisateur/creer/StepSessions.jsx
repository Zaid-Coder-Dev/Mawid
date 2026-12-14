import { useState } from "react";
import { SecondaryButton } from "../../../components/buttons";
import { TextInput, TimeInput } from "../../../components/inputs";
import { EmptyState } from "../../../components/messages";

function StepSessions(props) {
  const [newSession, setNewSession] = useState({
    debut: "",
    fin: "",
    salle: "",
    titre: "",
    intervenant: "",
  });
  const [editId, setEditId] = useState(null);

  function handleAddOrSave() {
    if (!newSession.titre || !newSession.debut || !newSession.fin) {
      return;
    }

    if (editId !== null) {
      const modifiees = props.formData.sessions.map((s) =>
        s.id === editId ? { ...newSession, id: editId } : s
      );
      props.onChange("sessions", modifiees);
      setEditId(null);
    } else {
      props.onChange("sessions", [
        ...props.formData.sessions,
        { ...newSession, id: Date.now() },
      ]);
    }

    setNewSession({ debut: "", fin: "", salle: "", titre: "", intervenant: "" });
  }

  function handleEdit(session) {
    setNewSession({
      debut: session.debut,
      fin: session.fin,
      salle: session.salle,
      titre: session.titre,
      intervenant: session.intervenant,
    });
    setEditId(session.id);
  }

  function handleCancelEdit() {
    setEditId(null);
    setNewSession({ debut: "", fin: "", salle: "", titre: "", intervenant: "" });
  }

  function handleRemove(id) {
    props.onChange(
      "sessions",
      props.formData.sessions.filter((s) => s.id !== id)
    );
    if (editId === id) {
      handleCancelEdit();
    }
  }

  return (
    <div className="creer_form">
      <div className="creer_sessions_head">
        <h3>Programme</h3>
        <span>{props.formData.sessions.length} sessions</span>
      </div>

      {props.formData.sessions.length === 0 ? (
        <EmptyState title="Aucune session" text="Aucune session ajoutée pour le moment." />
      ) : (
        <div className="creer_sessions">
          {props.formData.sessions.map((s) => (
            <div className="creer_session" key={s.id}>
              <div className="creer_session_heure">{s.debut} – {s.fin}</div>
              <div className="creer_session_titre">{s.titre}</div>
              <div className="creer_session_meta">{s.intervenant || s.salle}</div>
              <div className="creer_session_actions">
                <SecondaryButton text="Modifier" onClick={() => handleEdit(s)} />
                <SecondaryButton text="Retirer" onClick={() => handleRemove(s.id)} />
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="creer_session_form">
        <h4>{editId !== null ? "MODIFIER LA SESSION" : "NOUVELLE SESSION"}</h4>
        <div className="creer_row_3">
          <TimeInput label="Début" value={newSession.debut} onChange={(e) => setNewSession({ ...newSession, debut: e.target.value })} />
          <TimeInput label="Fin" value={newSession.fin} onChange={(e) => setNewSession({ ...newSession, fin: e.target.value })} />
          <TextInput label="Salle" placeholder="Ex. Salle 3" value={newSession.salle} onChange={(e) => setNewSession({ ...newSession, salle: e.target.value })} />
        </div>
        <TextInput label="Titre *" placeholder="Ex. Base de données et requêtes" value={newSession.titre} onChange={(e) => setNewSession({ ...newSession, titre: e.target.value })} />
        <TextInput label="Intervenant" placeholder="Nom de l'intervenant" value={newSession.intervenant} onChange={(e) => setNewSession({ ...newSession, intervenant: e.target.value })} />

        <div className="creer_session_actions">
          <SecondaryButton
            text={editId !== null ? "Enregistrer" : "Ajouter la session"}
            onClick={handleAddOrSave}
          />
          {editId !== null && (
            <SecondaryButton text="Annuler" onClick={handleCancelEdit} />
          )}
        </div>
      </div>
    </div>
  );
}

export default StepSessions;