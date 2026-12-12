import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux'; // ✅ Ajout de useDispatch
import { Popup } from '../../components/popups';
import { removeParticipant } from '../../store/slices/evenements_slice'; // ✅ Import de l'action

export default function DetailParticipants({ eventId }) {
  const dispatch = useDispatch(); // ✅ Initialisation du dispatch

  const allInscriptions = useSelector((state) => state.evenements.inscriptions || []);
  const allUtilisateurs = useSelector((state) => state.evenements.utilisateurs || []);
  
  // 🔹 FILTRAGE ET JOINTURE
  const participants = allInscriptions
    .filter(i => Number(i.evenementId) === Number(eventId))
    .map(inscription => {
      const userId = inscription.utilisateurId || inscription.participantId || inscription.userId;
      const user = allUtilisateurs.find(u => String(u.id) === String(userId));
      
      return {
        ...inscription,
        prenom: user?.prenom || 'Inconnu',
        nom: user?.nom || '',
        email: user?.email || 'Pas d\'email',
      };
    });

  const [recherche, setRecherche] = useState('');
  const [isRetirerPopupOpen, setIsRetirerPopupOpen] = useState(false);
  const [participantToRemove, setParticipantToRemove] = useState(null);
  const [motifRetrait, setMotifRetrait] = useState('');

  const participantsFiltres = participants.filter(p => 
    p.nom?.toLowerCase().includes(recherche.toLowerCase()) || 
    p.prenom?.toLowerCase().includes(recherche.toLowerCase())
  );

  const handleOpenRetirer = (participant) => {
    setParticipantToRemove(participant);
    setIsRetirerPopupOpen(true);
  };

  // ✅ CORRECTION ICI : On dispatch l'action pour supprimer du state Redux
  const handleConfirmRetrait = () => {
    if (participantToRemove) {
      dispatch(removeParticipant({ inscriptionId: participantToRemove.id }));
    }
    setIsRetirerPopupOpen(false);
    setMotifRetrait('');
    setParticipantToRemove(null);
  };

  const AvatarInitiales = ({ prenom, nom }) => {
    const initiales = `${prenom?.[0] || ''}${nom?.[0] || ''}`.toUpperCase();
    return (
      <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#e0e7ff', color: '#4f46e5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 'bold' }}>
        {initiales}
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* KPI Strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', background: '#fff', padding: '20px', borderRadius: '16px', border: '1px solid #eaeaea' }}>
        <div>
          <div style={{ fontSize: '13px', color: '#888', marginBottom: '4px' }}>Inscrits</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{participants.length} / 30</div>
          <div style={{ fontSize: '12px', color: '#888' }}>places libres</div>
        </div>
        <div style={{ borderLeft: '1px solid #eaeaea', paddingLeft: '16px' }}>
          <div style={{ fontSize: '13px', color: '#888', marginBottom: '4px' }}>Présents</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>12</div>
          <div style={{ fontSize: '12px', color: '#888' }}>marqués aujourd'hui</div>
        </div>
        <div style={{ borderLeft: '1px solid #eaeaea', paddingLeft: '16px' }}>
          <div style={{ fontSize: '13px', color: '#888', marginBottom: '4px' }}>Absents</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>3</div>
        </div>
        <div style={{ borderLeft: '1px solid #eaeaea', paddingLeft: '16px' }}>
          <div style={{ fontSize: '13px', color: '#888', marginBottom: '4px' }}>Liste d'attente</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>4</div>
          <div style={{ fontSize: '12px', color: '#888' }}>en attente d'une place</div>
        </div>
      </div>

      {/* Barre de recherche */}
      <div style={{ background: '#fff', borderRadius: '16px', padding: '16px', border: '1px solid #eaeaea', display: 'flex', alignItems: 'center', gap: '16px' }}>
        <input 
          type="text" 
          placeholder="Rechercher un participant..." 
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          style={{ padding: '10px 16px', borderRadius: '20px', border: '1px solid #ddd', width: '300px', outline: 'none', fontSize: '14px' }}
        />
      </div>

      {/* Tableau des participants */}
      <div style={{ background: '#fff', borderRadius: '16px', border: '1px solid #eaeaea', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #eaeaea', fontSize: '11px', color: '#888', fontWeight: 'bold' }}>
              <th style={{ padding: '16px 24px' }}>PARTICIPANT</th>
              <th style={{ padding: '16px 24px' }}>RÉSERVATION</th>
              <th style={{ padding: '16px 24px' }}>PAIEMENT</th>
              <th style={{ padding: '16px 24px' }}>PRÉSENCE</th>
              <th style={{ padding: '16px 24px', textAlign: 'right' }}>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {participantsFiltres.map((p) => (
              <tr key={p.id} style={{ borderBottom: '1px solid #f0f0f0', fontSize: '13px' }}>
                <td style={{ padding: '16px 24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <AvatarInitiales prenom={p.prenom} nom={p.nom} />
                    <div>
                      <div style={{ fontWeight: 600 }}>{p.prenom} {p.nom}</div>
                      <div style={{ fontSize: '12px', color: '#888' }}>{p.email}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '16px 24px', color: '#888' }}>
                  {p.reservationId || `RES-0${p.id}`}
                </td>
                <td style={{ padding: '16px 24px' }}>
                  <span style={{ 
                    padding: '4px 8px', borderRadius: '12px', fontSize: '11px', fontWeight: 600,
                    background: p.statut === 'confirmee' ? '#f0fdf4' : p.statut === 'enattente' ? '#fefce8' : '#fef2f2',
                    color: p.statut === 'confirmee' ? '#166534' : p.statut === 'enattente' ? '#854d0e' : '#991b1b',
                  }}>
                    {p.statut === 'confirmee' ? '✓ Accepté' : p.statut === 'enattente' ? '⏱ En attente' : '✕ Refusé'}
                  </span>
                </td>
                <td style={{ padding: '16px 24px' }}>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button style={{ padding: '6px 12px', borderRadius: '20px', border: '1px solid #10b981', background: '#ecfdf5', color: '#065f46', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>Présent</button>
                    <button style={{ padding: '6px 12px', borderRadius: '20px', border: '1px solid #eaeaea', background: '#fff', color: '#666', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>Absent</button>
                  </div>
                </td>
                <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                  <button 
                    onClick={() => handleOpenRetirer(p)}
                    style={{ padding: '6px 12px', borderRadius: '20px', border: '1px solid #ef4444', background: '#fff', color: '#ef4444', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}
                  >
                    Retirer
                  </button>
                </td>
              </tr>
            ))}
            {participantsFiltres.length === 0 && (
              <tr>
                <td colSpan="5" style={{ padding: '32px', textAlign: 'center', color: '#888' }}>
                  Aucun participant trouvé.
                </td>
              </tr>
            )}
          </tbody>
        </table>
        
        {/* Pagination */}
        <div style={{ padding: '16px 24px', borderTop: '1px solid #eaeaea', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px', color: '#888' }}>
          <span>1–{participantsFiltres.length} sur {participantsFiltres.length}</span>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button style={{ padding: '6px 12px', borderRadius: '20px', border: '1px solid #ddd', background: '#fff', cursor: 'pointer' }}>Précédent</button>
            <button style={{ padding: '6px 12px', borderRadius: '20px', border: '1px solid #ddd', background: '#fff', cursor: 'pointer' }}>Suivant</button>
          </div>
        </div>
      </div>

      {/* POPUP DE RETRAIT */}
      {isRetirerPopupOpen && participantToRemove && (
        <Popup
          title={`Retirer ${participantToRemove.prenom} ${participantToRemove.nom} ?`}
          body={`Sa réservation ${participantToRemove.reservationId || `RES-0${participantToRemove.id}`} sera annulée et la première personne de la liste d'attente recevra la place. ${participantToRemove.prenom} sera prévenu par e-mail.`}
          textArea={true}
          textAreaLabel="Motif (envoyé au participant)"
          textAreaValue={motifRetrait}
          onTextAreaChange={(e) => setMotifRetrait(e.target.value)}
          confirmLabel="Retirer le participant"
          tone="danger"
          onConfirm={handleConfirmRetrait}
          onCancel={() => setIsRetirerPopupOpen(false)}
        />
      )}
    </div>
  );
}