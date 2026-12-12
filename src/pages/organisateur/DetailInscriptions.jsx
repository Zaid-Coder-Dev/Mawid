import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { PrimaryButton, SecondaryButton } from '../../components/buttons';
import { 
  updateInscriptionStatus, 
  acceptAllInscriptions, 
  proposeWaitlistSpot 
} from '../../store/slices/evenements_slice';

export default function DetailInscriptions({ eventId }) {
  const dispatch = useDispatch();
  
  const allInscriptions = useSelector((state) => state.evenements.inscriptions || []);
  const allUtilisateurs = useSelector((state) => state.evenements.utilisateurs || []);
  
  // 1. FILTRAGE ET JOINTURE
  const inscriptions = allInscriptions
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

  // 2. ÉTAT POUR L'ONGLET ACTIF
  const [activeTab, setActiveTab] = useState('À traiter');

  // 3. FILTRAGE DES DONNÉES SELON L'ONGLET
  const getFilteredList = () => {
    switch (activeTab) {
      case 'À traiter': 
        return inscriptions.filter(i => i.statut === 'enattente');
      case 'Liste d\'attente': 
        return inscriptions.filter(i => i.statut === 'listeattente' || i.statut === 'placeproposee');
      case 'Refusées': 
        return inscriptions.filter(i => i.statut === 'refuse');
      default: 
        return inscriptions;
    }
  };

  const filteredList = getFilteredList();

  // 4. ACTIONS REDUX
  const handleAccepter = (id) => dispatch(updateInscriptionStatus({ inscriptionId: id, statut: 'confirmee' }));
  const handleRefuser = (id) => dispatch(updateInscriptionStatus({ inscriptionId: id, statut: 'refuse' }));
  const handleProposerPlace = (id) => dispatch(proposeWaitlistSpot({ inscriptionId: id }));
  
  // ✅ CORRECTION ICI : on utilise bien eventId (la prop)
  const handleToutAccepter = () => dispatch(acceptAllInscriptions({ evenementId: eventId }));

  // Composant Avatar
  const AvatarInitiales = ({ prenom, nom }) => {
    const initiales = `${prenom?.[0] || ''}${nom?.[0] || ''}`.toUpperCase();
    return (
      <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#e0e7ff', color: '#4f46e5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 'bold' }}>
        {initiales}
      </div>
    );
  };

  // Badge de statut
  const renderStatut = (statut) => {
    let bg, color, label;
    switch (statut) {
      case 'confirmee': bg = '#f0fdf4'; color = '#166534'; label = '✓ Accepté'; break;
      case 'enattente': bg = '#fefce8'; color = '#854d0e'; label = '⏱ En attente'; break;
      case 'refuse': bg = '#fef2f2'; color = '#991b1b'; label = '✕ Refusé'; break;
      case 'placeproposee': bg = '#eff6ff'; color = '#1e40af'; label = 'Place proposée'; break;
      case 'listeattente': bg = '#f3f4f6'; color = '#4b5563'; label = 'Liste d\'attente'; break;
      default: bg = '#f3f4f6'; color = '#4b5563'; label = statut;
    }
    return (
      <span style={{ padding: '4px 8px', borderRadius: '12px', fontSize: '11px', fontWeight: 600, background: bg, color: color }}>
        {label}
      </span>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* KPI Strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', background: '#fff', padding: '20px', borderRadius: '16px', border: '1px solid #eaeaea' }}>
        <div>
          <div style={{ fontSize: '13px', color: '#888', marginBottom: '4px' }}>À traiter</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{inscriptions.filter(i => i.statut === 'enattente').length}</div>
          <div style={{ fontSize: '12px', color: '#888' }}>demandes en attente</div>
        </div>
        <div style={{ borderLeft: '1px solid #eaeaea', paddingLeft: '16px' }}>
          <div style={{ fontSize: '13px', color: '#888', marginBottom: '4px' }}>Acceptées</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{inscriptions.filter(i => i.statut === 'confirmee').length} / 30</div>
          <div style={{ fontSize: '12px', color: '#888' }}>places libres</div>
        </div>
        <div style={{ borderLeft: '1px solid #eaeaea', paddingLeft: '16px' }}>
          <div style={{ fontSize: '13px', color: '#888', marginBottom: '4px' }}>Liste d'attente</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{inscriptions.filter(i => i.statut === 'listeattente' || i.statut === 'placeproposee').length}</div>
          <div style={{ fontSize: '12px', color: '#888' }}>place proposée à la première</div>
        </div>
        <div style={{ borderLeft: '1px solid #eaeaea', paddingLeft: '16px' }}>
          <div style={{ fontSize: '13px', color: '#888', marginBottom: '4px' }}>Refusées</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{inscriptions.filter(i => i.statut === 'refuse').length}</div>
        </div>
      </div>

      {/* Barre d'onglets et Bouton Tout accepter */}
      <div style={{ background: '#fff', borderRadius: '16px', padding: '16px 24px', border: '1px solid #eaeaea', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          {['À traiter', 'Liste d\'attente', 'Refusées', 'Toutes'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '8px 16px', borderRadius: '20px', fontSize: '13px', fontWeight: 600, cursor: 'pointer',
                border: 'none',
                background: activeTab === tab ? '#1e1b4b' : 'transparent',
                color: activeTab === tab ? '#fff' : '#666'
              }}
            >
              {tab} 
              {tab === 'À traiter' && ` (${inscriptions.filter(i => i.statut === 'enattente').length})`}
              {tab === 'Liste d\'attente' && ` (${inscriptions.filter(i => i.statut === 'listeattente' || i.statut === 'placeproposee').length})`}
              {tab === 'Refusées' && ` (${inscriptions.filter(i => i.statut === 'refuse').length})`}
            </button>
          ))}
        </div>
        {activeTab === 'À traiter' && (
          <SecondaryButton text="Tout accepter" onClick={handleToutAccepter} />
        )}
      </div>

      {/* Tableau des inscriptions */}
      <div style={{ background: '#fff', borderRadius: '16px', border: '1px solid #eaeaea', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #eaeaea', fontSize: '11px', color: '#888', fontWeight: 'bold' }}>
              <th style={{ padding: '16px 24px' }}>PARTICIPANT</th>
              <th style={{ padding: '16px 24px' }}>RÉSERVATION</th>
              <th style={{ padding: '16px 24px' }}>DEMANDE</th>
              <th style={{ padding: '16px 24px' }}>STATUT</th>
              <th style={{ padding: '16px 24px', textAlign: 'right' }}>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {filteredList.map((p) => (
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
                  {p.reservationId || '—'}
                </td>
                <td style={{ padding: '16px 24px', color: '#888' }}>
                  {p.dateCreation || 'Récemment'}
                </td>
                <td style={{ padding: '16px 24px' }}>
                  {renderStatut(p.statut)}
                </td>
                <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                  {p.statut === 'enattente' && (
                    <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                      <PrimaryButton text="Accepter" onClick={() => handleAccepter(p.id)} style={{ padding: '6px 12px', fontSize: '12px' }} />
                      <SecondaryButton text="Refuser" onClick={() => handleRefuser(p.id)} style={{ padding: '6px 12px', fontSize: '12px' }} />
                    </div>
                  )}
                  {(p.statut === 'listeattente' || p.statut === 'placeproposee') && (
                    <SecondaryButton text="Proposer la place" onClick={() => handleProposerPlace(p.id)} style={{ padding: '6px 12px', fontSize: '12px' }} />
                  )}
                  {p.statut === 'refuse' && (
                    <span style={{ fontSize: '13px', color: '#888', fontStyle: 'italic' }}>Motif envoyé</span>
                  )}
                </td>
              </tr>
            ))}
            {filteredList.length === 0 && (
              <tr>
                <td colSpan="5" style={{ padding: '32px', textAlign: 'center', color: '#888' }}>
                  Aucune inscription dans cette catégorie.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}