import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { 
  LayoutDashboard, Calendar, User, LogOut, 
  Search, Bell, Plus, ChevronRight, CheckCircle
} from 'lucide-react';
import Footer from '../components/footer';
import logo from '../assets/logo-mark.png';

export default function SidebarOrganisateur(props) {
  const navigate = useNavigate();
  
  const currentUser = useSelector((state) => state.auth?.utilisateur || state.evenements?.currentUser);
  const evenements = useSelector((state) => state.evenements?.evenements || []);
  const inscriptions = useSelector((state) => state.evenements?.inscriptions || []);
  const allUtilisateurs = useSelector((state) => state.evenements?.utilisateurs || []);
  
  const initials = currentUser 
    ? `${currentUser.prenom?.[0] || ''}${currentUser.nom?.[0] || ''}`.toUpperCase() 
    : 'OR';
  const userName = currentUser ? `${currentUser.prenom} ${currentUser.nom}` : 'Organisateur';

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const notifRef = useRef(null);

  // 1. RECHERCHE D'ÉVÉNEMENTS
  useEffect(() => {
    if (searchQuery.length > 0) {
      const results = evenements.filter(e => 
        e.titre?.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery, evenements]);

  // 2. GÉNÉRATION DES NOTIFICATIONS (3 dernières)
  const notifications = inscriptions
    .filter(i => i.statut === 'confirmee')
    .slice(0, 3)
    .map(i => {
      const userId = i.utilisateurId || i.participantId || i.userId;
      const user = allUtilisateurs.find(u => String(u.id) === String(userId));
      const nomComplet = user ? `${user.prenom} ${user.nom}` : (i.nomParticipant || 'Un participant');
      return { id: i.id, title: "Nouvelle inscription", message: `${nomComplet} a rejoint votre événement.`, time: "Récemment" };
    });

  const hasNotifications = notifications.length > 0;

  // 3. FERMER LES NOTIFICATIONS AU CLIC EXTÉRIEUR
  useEffect(() => {
    function handleClickOutside(event) {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    navigate('/connexion');
  };

  const handleSearchClick = (id) => {
    setSearchQuery('');
    setSearchResults([]);
    navigate(`/organisateur/evenements/${id}`);
  };

  const menuItems = [
    { path: '/organisateur/dashboard', icon: <LayoutDashboard size={22} />, label: 'Tableau de bord' },
    { path: '/organisateur/evenements', icon: <Calendar size={22} />, label: 'Mes événements' },
    { path: '/organisateur/evenements/nouveau', icon: <Plus size={22} />, label: 'Créer un événement' },
    { path: '/organisateur/profil', icon: <User size={22} />, label: 'Mon profil' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#f7f4ee', display: 'flex' }}>
      
      <aside 
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          position: 'fixed', top: 0, left: 0, bottom: 0, 
          width: isHovered ? '240px' : '80px', 
          background: '#fff', borderRight: '1px solid #eaeaea',
          display: 'flex', flexDirection: 'column', 
          padding: '24px 0', zIndex: 100,
          transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)', 
          overflow: 'hidden',
          boxShadow: isHovered ? '4px 0 24px rgba(0,0,0,0.06)' : 'none'
        }}
      >
        {/* Logo */}
        <div 
          onClick={() => navigate('/organisateur/dashboard')}
          style={{ display: 'flex', alignItems: 'center', padding: '0 20px', marginBottom: '32px', cursor: 'pointer', height: '40px' }}
        >
          <img src={logo} alt="Mawid" style={{ minWidth: '40px', width: '40px', height: '40px', objectFit: 'contain' }} />
          <span style={{ marginLeft: '12px', fontWeight: 700, fontSize: '18px', color: '#1e1b4b', opacity: isHovered ? 1 : 0, transition: 'opacity 0.2s', whiteSpace: 'nowrap' }}>
            Mawid
          </span>
        </div>

        {/* Menu principal */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1, padding: '0 16px' }}>
          {menuItems.map((item) => (
            <NavLink 
              key={item.path} 
              to={item.path} 
              style={({ isActive }) => ({
                display: 'flex', alignItems: 'center', 
                height: '48px', borderRadius: '12px',
                padding: '0 8px', 
                color: isActive ? '#4f46e5' : '#666',
                background: isActive ? '#e0e7ff' : 'transparent',
                textDecoration: 'none', transition: 'all 0.2s',
                whiteSpace: 'nowrap'
              })}
            >
              <div style={{ minWidth: '40px', display: 'flex', justifyContent: 'center' }}>{item.icon}</div>
              <span style={{ marginLeft: '8px', fontWeight: 500, fontSize: '14px', opacity: isHovered ? 1 : 0, transition: 'opacity 0.2s' }}>
                {item.label}
              </span>
            </NavLink>
          ))}
        </nav>

        {/* Actions du bas (Uniquement Déconnexion) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '0 16px' }}>
          <button onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', height: '48px', padding: '0 8px', background: 'transparent', border: 'none', borderRadius: '12px', cursor: 'pointer', color: '#ef4444', whiteSpace: 'nowrap' }}>
            <div style={{ minWidth: '40px', display: 'flex', justifyContent: 'center' }}><LogOut size={22} /></div>
            <span style={{ marginLeft: '8px', fontWeight: 500, fontSize: '14px', opacity: isHovered ? 1 : 0, transition: 'opacity 0.2s' }}>Déconnexion</span>
          </button>
        </div>
      </aside>

      <div style={{ 
        marginLeft: isHovered ? '240px' : '80px', 
        flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh',
        transition: 'margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
      }}>
        
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 32px' }}>
          
          {/* Barre de recherche */}
          <div style={{ position: 'relative', width: '320px' }}>
            <Search size={18} color="#888" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
            <input 
              type="text" 
              placeholder="Rechercher un événement..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ width: '100%', padding: '12px 16px 12px 44px', borderRadius: '24px', border: '1px solid #eaeaea', background: '#fff', fontSize: '14px', outline: 'none' }}
            />
            
            {searchResults.length > 0 && (
              <div style={{ position: 'absolute', top: '110%', left: 0, right: 0, background: '#fff', borderRadius: '12px', border: '1px solid #eaeaea', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', zIndex: 10, overflow: 'hidden' }}>
                {searchResults.map(evt => (
                  <div key={evt.id} onClick={() => handleSearchClick(evt.id)} style={{ padding: '12px 16px', cursor: 'pointer', borderBottom: '1px solid #f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }} onMouseEnter={(e) => e.currentTarget.style.background = '#f9fafb'} onMouseLeave={(e) => e.currentTarget.style.background = '#fff'}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '14px', color: '#333' }}>{evt.titre}</div>
                      <div style={{ fontSize: '12px', color: '#888' }}>{evt.ville} · {evt.dateDebut}</div>
                    </div>
                    <ChevronRight size={16} color="#888" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Actions à droite (Notifications + Profil) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            
            {/* Notifications */}
            <div style={{ position: 'relative' }} ref={notifRef}>
              <button onClick={() => setShowNotifications(!showNotifications)} style={{ background: '#fff', border: '1px solid #eaeaea', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', position: 'relative', boxShadow: showNotifications ? '0 0 0 2px #e0e7ff' : 'none' }}>
                <Bell size={20} color="#666" />
                {hasNotifications && <span style={{ position: 'absolute', top: '8px', right: '10px', width: '8px', height: '8px', background: '#ef4444', borderRadius: '50%', border: '2px solid #fff' }} />}
              </button>

              {showNotifications && (
                <div style={{ position: 'absolute', top: '120%', right: 0, width: '320px', background: '#fff', borderRadius: '16px', border: '1px solid #eaeaea', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', zIndex: 10, overflow: 'hidden' }}>
                  <div style={{ padding: '16px 20px', borderBottom: '1px solid #f0f0f0', fontWeight: 600, fontSize: '15px' }}>Notifications</div>
                  
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    {hasNotifications ? (
                      notifications.map((notif) => (
                        <div key={notif.id} style={{ padding: '16px 20px', borderBottom: '1px solid #f0f0f0', display: 'flex', gap: '12px' }}>
                          <div style={{ marginTop: '2px', color: '#4f46e5' }}><CheckCircle size={18} /></div>
                          <div>
                            <div style={{ fontSize: '13px', fontWeight: 600, color: '#333' }}>{notif.title}</div>
                            <div style={{ fontSize: '13px', color: '#666', marginTop: '2px' }}>{notif.message}</div>
                            <div style={{ fontSize: '11px', color: '#888', marginTop: '6px' }}>{notif.time}</div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div style={{ padding: '32px 20px', textAlign: 'center', color: '#888', fontSize: '14px' }}>Aucune nouvelle notification</div>
                    )}
                  </div>

                  {/* ✅ LIEN VERS LA PAGE DE TOUTES LES NOTIFICATIONS */}
                  <div 
                    onClick={() => { setShowNotifications(false); navigate('/organisateur/notifications'); }} 
                    style={{ padding: '12px', textAlign: 'center', fontSize: '13px', fontWeight: 500, color: '#4f46e5', background: '#f9fafb', cursor: 'pointer', borderTop: '1px solid #f0f0f0' }}
                  >
                    Voir toutes les notifications
                  </div>
                </div>
              )}
            </div>
            
            {/* Profil */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginLeft: '8px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#ef4444', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: '14px' }}>
                {initials}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontWeight: 600, fontSize: '14px', color: '#333' }}>{userName}</span>
                <span style={{ fontSize: '12px', color: '#888' }}>Organisateur</span>
              </div>
            </div>
          </div>
        </header>

        <main style={{ flex: 1, padding: '0 32px 32px' }}>
          {props.children}
        </main>

        <Footer />
      </div>
    </div>
  );
}