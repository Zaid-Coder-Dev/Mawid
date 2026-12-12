import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Bell, CreditCard, UserPlus, MailOpen } from 'lucide-react';
import SidebarOrganisateur from '../../layouts/SidebarOrganisateur';

export default function ToutesNotifications() {
  const navigate = useNavigate();
  const inscriptions = useSelector((state) => state.evenements?.inscriptions || []);
  const allUtilisateurs = useSelector((state) => state.evenements?.utilisateurs || []);
  
  const [activeTab, setActiveTab] = useState('Toutes');

  // 1. Génération des données
  const notifications = inscriptions
    .filter(i => i.statut === 'confirmee')
    .map((i, index) => {
      const userId = i.utilisateurId || i.participantId || i.userId;
      const user = allUtilisateurs.find(u => String(u.id) === String(userId));
      const nomComplet = user ? `${user.prenom} ${user.nom}` : 'Un participant';

      const isPayment = index % 3 === 0;
      
      return {
        id: i.id,
        evenementId: i.evenementId, // ✅ Récupération de l'ID de l'événement
        type: isPayment ? 'paiement' : 'inscription',
        title: isPayment ? "Paiement reçu" : "Nouvelle inscription",
        message: isPayment 
          ? `${nomComplet} a payé 100 MAD pour votre événement.`
          : `${nomComplet} a rejoint votre événement.`,
        time: "Il y a " + (index + 1) + "h",
        isUnread: index < 2,
      };
    });

  // 2. Filtrage
  const getFilteredNotifications = () => {
    switch (activeTab) {
      case 'Non lues': return notifications.filter(n => n.isUnread);
      case 'Inscriptions': return notifications.filter(n => n.type === 'inscription');
      case 'Paiements': return notifications.filter(n => n.type === 'paiement');
      default: return notifications;
    }
  };

  const filteredNotifs = getFilteredNotifications();

  // 3. Style des icônes
  const getIconStyle = (type) => {
    return type === 'paiement' 
      ? { bg: '#dcfce7', color: '#16a34a', Icon: CreditCard }
      : { bg: '#e0e7ff', color: '#4f46e5', Icon: UserPlus };
  };

  // ✅ Fonction pour aller au détail
  const handleVoirEvenement = (evenementId) => {
    if (evenementId) {
      navigate(`/organisateur/evenements/${evenementId}`);
    } else {
      // Fallback si l'ID n'est pas trouvé (pour éviter un crash)
      navigate('/organisateur/evenements');
    }
  };

  return (
    <SidebarOrganisateur role="organisateur">
      <div style={{ padding: '24px 32px', maxWidth: '900px', margin: '0 auto' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button 
              onClick={() => navigate(-1)} 
              style={{ background: '#fff', border: '1px solid #eaeaea', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
            >
              <ChevronLeft size={20} color="#666" />
            </button>
            <div>
              <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 600, color: '#1e1b4b' }}>Notifications</h1>
              <div style={{ fontSize: '13px', color: '#888', marginTop: '2px' }}>Gérez vos alertes et messages récents</div>
            </div>
          </div>
          
          <button style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#fff', border: '1px solid #eaeaea', padding: '8px 16px', borderRadius: '8px', fontSize: '13px', fontWeight: 500, color: '#666', cursor: 'pointer' }}>
            <MailOpen size={16} /> Tout marquer comme lu
          </button>
        </div>

        {/* Onglets */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
          {['Toutes', 'Non lues', 'Inscriptions', 'Paiements'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '8px 16px', borderRadius: '20px', fontSize: '13px', fontWeight: 600, cursor: 'pointer',
                border: 'none',
                background: activeTab === tab ? '#1e1b4b' : '#fff',
                color: activeTab === tab ? '#fff' : '#666',
                boxShadow: activeTab === tab ? 'none' : '0 1px 3px rgba(0,0,0,0.05)'
              }}
            >
              {tab}
              {tab === 'Toutes' && <span style={{ marginLeft: '6px', opacity: 0.7 }}>({notifications.length})</span>}
            </button>
          ))}
        </div>

        {/* Liste des cartes */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {filteredNotifs.length > 0 ? (
            filteredNotifs.map(notif => {
              const iconStyle = getIconStyle(notif.type);
              const IconComponent = iconStyle.Icon;

              return (
                <div 
                  key={notif.id} 
                  style={{ 
                    background: '#fff', borderRadius: '16px', padding: '20px', 
                    border: notif.isUnread ? '1px solid #e0e7ff' : '1px solid #eaeaea',
                    display: 'flex', gap: '16px', alignItems: 'flex-start',
                    position: 'relative', transition: 'all 0.2s',
                    boxShadow: notif.isUnread ? '0 4px 12px rgba(79, 70, 229, 0.05)' : 'none',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: iconStyle.bg, color: iconStyle.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <IconComponent size={22} />
                  </div>
                  
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div style={{ fontSize: '15px', fontWeight: 600, color: '#111' }}>{notif.title}</div>
                      <span style={{ fontSize: '12px', color: '#888', fontWeight: 500 }}>{notif.time}</span>
                    </div>
                    <div style={{ fontSize: '14px', color: '#666', marginTop: '4px', lineHeight: 1.4 }}>{notif.message}</div>
                    
                    <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
                      {/* ✅ Bouton Voir l'événement avec l'action */}
                      <button 
                        onClick={() => handleVoirEvenement(notif.evenementId)}
                        style={{ background: 'none', border: 'none', padding: 0, fontSize: '12px', fontWeight: 600, color: '#4f46e5', cursor: 'pointer' }}
                      >
                        Voir l'événement
                      </button>
                      <button style={{ background: 'none', border: 'none', padding: 0, fontSize: '12px', fontWeight: 500, color: '#888', cursor: 'pointer' }}>
                        Marquer comme lu
                      </button>
                    </div>
                  </div>

                  {notif.isUnread && (
                    <span style={{ position: 'absolute', top: '20px', right: '20px', width: '8px', height: '8px', background: '#4f46e5', borderRadius: '50%' }} />
                  )}
                </div>
              );
            })
          ) : (
            <div style={{ background: '#fff', borderRadius: '16px', border: '1px solid #eaeaea', padding: '60px 20px', textAlign: 'center', color: '#888' }}>
              <div style={{ width: '64px', height: '64px', background: '#f3f4f6', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px auto' }}>
                <Bell size={32} color="#d1d5db" />
              </div>
              <div style={{ fontSize: '16px', fontWeight: 600, color: '#333', marginBottom: '4px' }}>Aucune notification</div>
              <div style={{ fontSize: '14px' }}>Vous êtes à jour ! Les nouvelles alertes apparaîtront ici.</div>
            </div>
          )}
        </div>

      </div>
    </SidebarOrganisateur>
  );
}