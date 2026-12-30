import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { LayoutDashboard, CalendarDays, Ticket, User, Info, ChevronUp, CirclePlus, FolderKanban, Users, ClipboardList, LogOut, LogIn, UserPlus, FlaskConical } from 'lucide-react';

import logo from '../assets/logo-mark.png';
import { deconnecter } from '../store/slices/auth_slice';
import ThemeToggle from './ThemeToggle';
import './sidebar.css';
import { Avatar } from './tags';

const links = {
  visiteur: [
    { path: '/evenements', label: 'Événements', Icon: CalendarDays },
    { path: '/a-propos', label: 'À propos', Icon: Info },
    { path: '/connexion', label: 'Connexion', Icon: LogIn },
    { path: '/creer-un-compte', label: 'Créer un compte', Icon: UserPlus },
  ],
  participant: [
    { path: '/participant/dashboard', label: 'Tableau de bord', Icon: LayoutDashboard },
    { path: '/evenements', label: 'Événements', Icon: CalendarDays },
    { path: '/participant/reservations', label: 'Mes réservations', Icon: Ticket },
    { path: '/a-propos', label: 'À propos', Icon: Info },
  ],
  organisateur: [
    { path: '/organisateur/dashboard', label: 'Tableau de bord', Icon: LayoutDashboard },
    { path: '/evenements', label: 'Événements', Icon: CalendarDays },
    { path: '/organisateur/evenements', label: 'Mes événements', Icon: FolderKanban },
    { path: '/organisateur/nouvel-evenement', label: 'Créer un événement', Icon: CirclePlus },
    { path: '/a-propos', label: 'À propos', Icon: Info },
  ],
  administrateur: [
    { path: '/administrateur/dashboard', label: 'Tableau de bord', Icon: LayoutDashboard },
    { path: '/administrateur/utilisateurs', label: 'Utilisateurs', Icon: Users },
    { path: '/evenements', label: 'Événements', Icon: CalendarDays },
    { path: '/administrateur/gestion/paiements', label: 'Gestion', Icon: ClipboardList },
    { path: '/a-propos', label: 'À propos', Icon: Info },
  ],
};

export default function Sidebar() {
  const dispatch = useDispatch();
  const utilisateur = useSelector((state) => state.auth.utilisateur);
  const role = utilisateur ? utilisateur.role : 'visiteur';
  const [menuOuvert, setMenuOuvert] = useState(false);

  return (
    <nav className="sidebar" onMouseLeave={() => setMenuOuvert(false)}>

      <Link to="/" className="sidebar_logo">
        <img src={logo} alt="" width="36" height="36" />
        <span className="sidebar_label">Mawid</span>
      </Link>

      {links[role].map((link) => (
        <NavLink
          key={link.path}
          to={link.path}
          className={(state) => (state.isActive ? 'sidebar_item active' : 'sidebar_item')}
        >
          <link.Icon size={22} strokeWidth={1.7} />
          <span className="sidebar_label">{link.label}</span>
        </NavLink>
      ))}

      {/* <NavLink to="/test" className="sidebar_item sidebar_bottom">
        <FlaskConical size={22} strokeWidth={1.7} />
        <span className="sidebar_label">Components</span>
      </NavLink> */}

      <ThemeToggle className="theme_toggle sidebar_item sidebar_bottom" label={true} />

      {utilisateur && menuOuvert && (
        <div className="sidebar_menu">
          <div className="sidebar_menu_header">
            <strong>{utilisateur.prenom + ' ' + utilisateur.nom}</strong>
            <span>{utilisateur.email}</span>
          </div>

          <Link to={'/' + role + '/profile'} className="sidebar_menu_item" onClick={() => setMenuOuvert(false)}>
            <User size={18} />
            Mon profil
          </Link>

          <Link to="/connexion" className="sidebar_menu_item" onClick={() => dispatch(deconnecter())}>
            <LogOut size={18} />
            Se déconnecter
          </Link>
        </div>
      )}

      {utilisateur && (
        <button className="sidebar_user" onClick={() => setMenuOuvert(!menuOuvert)}>
          <Avatar initials={utilisateur.prenom[0] + utilisateur.nom[0]} image={utilisateur.photo} />
          <span className="sidebar_label">{utilisateur.prenom + ' ' + utilisateur.nom}</span>
          <ChevronUp size={18} className="sidebar_label" />
        </button>
      )}

    </nav>
  );
}