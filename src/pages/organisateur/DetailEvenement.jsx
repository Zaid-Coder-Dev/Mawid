import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { MapPin } from 'lucide-react';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// ✅ CORRECTION : Import avec la majuscule
import SidebarOrganisateur from '../../layouts/SidebarOrganisateur';

import PageTitle from '../../components/titles';
import { Card } from '../../components/cards';
import { StatusTag, DateBadge } from '../../components/tags';
import { PrimaryButton, SecondaryButton } from '../../components/buttons';
import { Popup } from '../../components/popups';
import DetailSession from './DetailSession'; 
import DetailParticipants from './DetailParticipants';
import DetailInscriptions from './DetailInscriptions';
import DetailEvaluations from './DetailEvaluations';
import DetailStatistiques from './DetailStatistiques';
import { cancelEvent } from '../../store/slices/evenements_slice'; 

// ✅ Correction d'un bug d'affichage des icônes Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

export default function DetailEvenement() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const evenements = useSelector((state) => state.evenements.evenements || []);
  const event = evenements.find((e) => Number(e.id) === Number(id));

  const [activeTab, setActiveTab] = useState('Aperçu');
  const [isCancelPopupOpen, setIsCancelPopupOpen] = useState(false);
  const [cancelReason, setCancelReason] = useState('');

  if (!event) {
    return (
      <SidebarOrganisateur role="organisateur">
        <div style={{ padding: '40px', textAlign: 'center' }}>
          <h2>Événement introuvable</h2>
          <SecondaryButton text="Retour aux événements" onClick={() => navigate('/organisateur/evenements')} />
        </div>
      </SidebarOrganisateur>
    );
  }

  const date = new Date(event.dateDebut);
  const day = date.getDate();
  const month = date.toLocaleDateString('fr-FR', { month: 'short' });

  const handleCancelEvent = () => {
    dispatch(cancelEvent({ eventId: event.id, reason: cancelReason }));
    setIsCancelPopupOpen(false);
    setCancelReason('');
  };

  const handleOuvrirItineraire = () => {
    if (event.latitude && event.longitude) {
      window.open(`https://www.google.com/maps/dir/?api=1&destination=${event.latitude},${event.longitude}`, '_blank');
    } else {
      const adresse = encodeURIComponent(`${event.lieu}, ${event.ville || ''}`);
      window.open(`https://www.google.com/maps/search/?api=1&query=${adresse}`, '_blank');
    }
  };

  const nbInscrits = event.inscrits || 0;
  const nbEnAttente = event.listeAttente?.length || 2;

  const tabs = [
    'Aperçu', 
    'Sessions', 
    `Participants (${nbInscrits})`, 
    `Inscriptions (${nbInscrits})`, 
    'Évaluations', 
    'Statistiques'
  ];

  return (
    // ✅ CORRECTION : Balise avec majuscule
    <SidebarOrganisateur role="organisateur">
      <div style={{ padding: '24px 32px', maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* Header */}
        <div>
          <button onClick={() => navigate('/organisateur/evenements')} style={{ background: 'none', border: 'none', padding: 0, fontSize: '13px', color: '#888', cursor: 'pointer', marginBottom: '16px' }}>
            ← Mes événements
          </button>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <DateBadge day={day} month={month} size={56} />
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '4px' }}>
                  <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 600 }}>{event.titre}</h1>
                  <StatusTag status={event.statut} />
                </div>
                <div style={{ fontSize: '14px', color: '#666' }}>
                  {date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })} · {event.lieu} · {event.prix} MAD
                </div>
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '12px' }}>
              <SecondaryButton text="Modifier" onClick={() => navigate(`/organisateur/evenements/${event.id}/modifier`)} />
              <button onClick={() => setIsCancelPopupOpen(true)} style={{ background: '#fff', border: '1px solid #ef4444', color: '#ef4444', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: 500 }}>
                Annuler l'événement
              </button>
            </div>
          </div>
        </div>

        {/* Onglets */}
        <div style={{ display: 'flex', gap: '24px', borderBottom: '1px solid #eaeaea', paddingBottom: '12px', overflowX: 'auto' }}>
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab.split(' ')[0])}
              style={{
                background: 'none', border: 'none', padding: '0 0 12px 0', cursor: 'pointer',
                fontSize: '14px', fontWeight: activeTab === tab.split(' ')[0] ? '600' : '400',
                color: activeTab === tab.split(' ')[0] ? '#4f46e5' : '#666',
                borderBottom: activeTab === tab.split(' ')[0] ? '2px solid #4f46e5' : '2px solid transparent',
                marginBottom: '-13px'
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Contenu : Aperçu */}
        {activeTab === 'Aperçu' && (
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', background: '#fff', padding: '20px', borderRadius: '16px', border: '1px solid #eaeaea' }}>
                <div>
                  <div style={{ fontSize: '13px', color: '#888', marginBottom: '4px' }}>Inscrits</div>
                  <div style={{ fontSize: '20px', fontWeight: 'bold' }}>{event.inscrits} / {event.capaciteMax}</div>
                  <div style={{ fontSize: '12px', color: '#888' }}>{event.capaciteMax - event.inscrits} places libres</div>
                </div>
                <div style={{ borderLeft: '1px solid #eaeaea', paddingLeft: '16px' }}>
                  <div style={{ fontSize: '13px', color: '#888', marginBottom: '4px' }}>Revenus</div>
                  <div style={{ fontSize: '20px', fontWeight: 'bold' }}>{event.inscrits * event.prix} MAD</div>
                  <div style={{ fontSize: '12px', color: '#888' }}>{event.inscrits} paiements reçus</div>
                </div>
                <div style={{ borderLeft: '1px solid #eaeaea', paddingLeft: '16px' }}>
                  <div style={{ fontSize: '13px', color: '#888', marginBottom: '4px' }}>Note moyenne</div>
                  <div style={{ fontSize: '20px', fontWeight: 'bold' }}>4,4 / 5</div>
                  <div style={{ fontSize: '12px', color: '#888' }}>19 avis</div>
                </div>
                <div style={{ borderLeft: '1px solid #eaeaea', paddingLeft: '16px' }}>
                  <div style={{ fontSize: '13px', color: '#888', marginBottom: '4px' }}>Liste d'attente</div>
                  <div style={{ fontSize: '20px', fontWeight: 'bold' }}>{nbEnAttente}</div>
                  <div style={{ fontSize: '12px', color: '#888' }}>personnes</div>
                </div>
              </div>

              <Card title="Description">
                <p style={{ lineHeight: 1.6, color: '#444', fontSize: '14px', margin: 0 }}>
                  {event.description || "Aucune description fournie pour cet événement."}
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px', marginTop: '24px' }}>
                  <div>
                    <div style={{ fontSize: '11px', fontWeight: 'bold', color: '#888', marginBottom: '4px' }}>DATE</div>
                    <div style={{ fontSize: '13px', fontWeight: 500 }}>{date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })}, 09:00 – 17:00</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '11px', fontWeight: 'bold', color: '#888', marginBottom: '4px' }}>LIEU</div>
                    <div style={{ fontSize: '13px', fontWeight: 500 }}>{event.lieu}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '11px', fontWeight: 'bold', color: '#888', marginBottom: '4px' }}>CATÉGORIE</div>
                    <div style={{ fontSize: '13px', fontWeight: 500 }}>{event.categorie}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '11px', fontWeight: 'bold', color: '#888', marginBottom: '4px' }}>PRIX</div>
                    <div style={{ fontSize: '13px', fontWeight: 500 }}>{event.prix} MAD</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '11px', fontWeight: 'bold', color: '#888', marginBottom: '4px' }}>CAPACITÉ</div>
                    <div style={{ fontSize: '13px', fontWeight: 500 }}>{event.capaciteMax} places</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '11px', fontWeight: 'bold', color: '#888', marginBottom: '4px' }}>INSCRIPTIONS</div>
                    <div style={{ fontSize: '13px', fontWeight: 500 }}>Validation manuelle</div>
                  </div>
                </div>

                <div style={{ marginTop: '24px', height: '220px', borderRadius: '12px', overflow: 'hidden', border: '1px solid #eaeaea', zIndex: 0 }}>
                  {event.latitude && event.longitude ? (
                    <MapContainer center={[event.latitude, event.longitude]} zoom={15} style={{ height: '100%', width: '100%' }} scrollWheelZoom={false}>
                      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                      <Marker position={[event.latitude, event.longitude]} />
                    </MapContainer>
                  ) : (
                    <div style={{ height: '100%', background: '#f0f0f0', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#888' }}>
                      <MapPin size={32} color="#ef4444" style={{ marginBottom: '8px' }} />
                      <span style={{ fontSize: '13px' }}>Aucune coordonnée GPS enregistrée</span>
                    </div>
                  )}
                </div>
                <div onClick={handleOuvrirItineraire} style={{ marginTop: '12px', fontSize: '13px', fontWeight: 500, color: '#4f46e5', cursor: 'pointer', display: 'inline-block' }}>
                  Itinéraire →
                </div>
              </Card>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <Card title="Remplissage">
                <div style={{ marginBottom: '8px', display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: 500 }}>
                  <span>Remplissage</span>
                  <span>{Math.round((event.inscrits / event.capaciteMax) * 100)}%</span>
                </div>
                <div style={{ width: '100%', height: '8px', background: '#eaeaea', borderRadius: '4px', overflow: 'hidden', marginBottom: '12px' }}>
                  <div style={{ width: `${(event.inscrits / event.capaciteMax) * 100}%`, height: '100%', background: '#4f46e5' }} />
                </div>
                <div style={{ fontSize: '13px', color: '#888', marginBottom: '20px' }}>
                  {event.inscrits} places sur {event.capaciteMax} occupées
                </div>
                <PrimaryButton text="Voir les inscriptions" onClick={() => setActiveTab('Inscriptions')} />
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'Sessions' && (
          <DetailSession eventId={event.id} />
        )}

        {activeTab === 'Participants' && (
          <DetailParticipants eventId={event.id} />
        )}

        {activeTab === 'Inscriptions' && (
          <DetailInscriptions eventId={event.id} />
        )}

        {activeTab === 'Évaluations' && (
            <DetailEvaluations eventId={event.id} />
        )}

        {activeTab === 'Statistiques' && (
            <DetailStatistiques eventId={event.id} />
        )}

        {isCancelPopupOpen && (
          <Popup
            title={`Annuler « ${event.titre} » ?`}
            body={`Les ${event.inscrits} participants et les ${nbEnAttente} personnes en liste d'attente seront prévenus par e-mail, et les ${event.inscrits} paiements seront remboursés. Cette action est définitive.`}
            textArea={true}
            textAreaLabel="Motif (envoyé aux participants) *"
            textAreaValue={cancelReason}
            onTextAreaChange={(e) => setCancelReason(e.target.value)}
            confirmLabel="Annuler l'événement"
            tone="danger"
            onConfirm={handleCancelEvent}
            onCancel={() => setIsCancelPopupOpen(false)}
          />
        )}
      </div>
    </SidebarOrganisateur> // ✅ CORRECTION : Balise fermante avec majuscule
  );
}