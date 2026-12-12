import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { PrimaryButton, SecondaryButton } from '../../components/buttons';
import { Popup } from '../../components/popups';
import { TextInput, TimeInput } from '../../components/inputs';
import { updateSession, addSession } from '../../store/slices/evenements_slice'; 

export default function DetailSession({ eventId }) {
  const dispatch = useDispatch();
  
  // Récupération des sessions globales
  const allSessions = useSelector((state) => state.evenements.sessions || []);
  
  // Filtrage pour l'événement en cours
  const sessions = allSessions.filter(s => Number(s.evenementId) === Number(eventId));

  // États pour la Popup (Mode Édition ou Ajout)
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentSession, setCurrentSession] = useState({
    titre: '',
    debut: '',
    fin: '',
    salle: '',
    intervenant: '',
    evenementId: eventId
  });

  // Ouvrir pour ÉDITER
  const handleOpenEdit = (session) => {
    setCurrentSession({ ...session });
    setIsEditMode(true);
    setIsPopupOpen(true);
  };

  // Ouvrir pour AJOUTER
  const handleOpenAdd = () => {
    setCurrentSession({
      titre: '',
      debut: '',
      fin: '',
      salle: '',
      intervenant: '',
      evenementId: Number(eventId)
    });
    setIsEditMode(false);
    setIsPopupOpen(true);
  };

  // Sauvegarder (Ajout ou Modification)
  const handleSave = () => {
    if (!currentSession.titre || !currentSession.debut || !currentSession.fin) {
      alert("Veuillez remplir au moins le titre, l'heure de début et l'heure de fin.");
      return;
    }

    if (isEditMode) {
      // ✅ Modification
      dispatch(updateSession(currentSession));
    } else {
      // ✅ Ajout
      dispatch(addSession(currentSession));
    }
    
    setIsPopupOpen(false);
  };

  const handleChange = (field, value) => {
    setCurrentSession(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* En-tête de l'onglet Sessions */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 600 }}>Programme</h2>
          <div style={{ fontSize: '13px', color: '#888', marginTop: '4px' }}>
            {sessions.length} session(s) au total
          </div>
        </div>
        {/* ✅ Bouton relié à la fonction d'ajout */}
        <PrimaryButton text="Ajouter une session" onClick={handleOpenAdd} />
      </div>

      {/* Tableau des sessions */}
      <div style={{ background: '#fff', borderRadius: '16px', border: '1px solid #eaeaea', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #eaeaea', fontSize: '11px', color: '#888', fontWeight: 'bold' }}>
              <th style={{ padding: '16px 24px' }}>HORAIRE</th>
              <th style={{ padding: '16px 24px' }}>SESSION</th>
              <th style={{ padding: '16px 24px' }}>INTERVENANT</th>
              <th style={{ padding: '16px 24px' }}>SALLE</th>
              <th style={{ padding: '16px 24px', textAlign: 'right' }}>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {sessions.length > 0 ? sessions.map((session) => (
              <tr key={session.id} style={{ borderBottom: '1px solid #f0f0f0', fontSize: '13px' }}>
                <td style={{ padding: '16px 24px', fontWeight: 600 }}>
                  {session.debut} – {session.fin}
                </td>
                <td style={{ padding: '16px 24px', fontWeight: 500 }}>
                  {session.titre}
                </td>
                <td style={{ padding: '16px 24px', color: '#666' }}>
                  {session.intervenant || 'Non assigné'}
                </td>
                <td style={{ padding: '16px 24px', color: '#666' }}>
                  {session.salle || 'Non assignée'}
                </td>
                <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                  <SecondaryButton 
                    text="Modifier" 
                    onClick={() => handleOpenEdit(session)} 
                  />
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="5" style={{ padding: '32px', textAlign: 'center', color: '#888' }}>
                  Aucune session pour le moment.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* POPUP (COMMUNE POUR AJOUT ET ÉDITION) */}
      {isPopupOpen && (
        <Popup
          title={isEditMode ? "Modifier la session" : "Ajouter une session"}
          body={
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '16px' }}>
              <TextInput 
                label="Titre de la session *" 
                value={currentSession.titre} 
                onChange={(e) => handleChange('titre', e.target.value)} 
                placeholder="Ex. Base de données"
              />
              <div style={{ display: 'flex', gap: '16px' }}>
                <TimeInput 
                  label="Début *" 
                  value={currentSession.debut} 
                  onChange={(e) => handleChange('debut', e.target.value)} 
                />
                <TimeInput 
                  label="Fin *" 
                  value={currentSession.fin} 
                  onChange={(e) => handleChange('fin', e.target.value)} 
                />
              </div>
              <TextInput 
                label="Salle" 
                value={currentSession.salle} 
                onChange={(e) => handleChange('salle', e.target.value)} 
                placeholder="Ex. Salle 3"
              />
              <TextInput 
                label="Intervenant" 
                value={currentSession.intervenant} 
                onChange={(e) => handleChange('intervenant', e.target.value)} 
                placeholder="Nom de l'intervenant"
              />
            </div>
          }
          confirmLabel={isEditMode ? "Enregistrer" : "Ajouter la session"}
          onConfirm={handleSave}
          onCancel={() => setIsPopupOpen(false)}
        />
      )}
    </div>
  );
}