import { NavLink, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { LayoutDashboard, CalendarDays, Ticket, User, Info, CirclePlus, Users, ClipboardList, LogOut, LogIn, UserPlus, FlaskConical } from 'lucide-react';

import logo from '../assets/logo-mark.png';
import { deconnecter } from '../store/slices/auth_slice';
import './sidebar.css';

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
    { path: '/participant/profil', label: 'Profil', Icon: User },
    { path: '/a-propos', label: 'À propos', Icon: Info },
  ],
  organisateur: [
    { path: '/organisateur/dashboard', label: 'Tableau de bord', Icon: LayoutDashboard },
    { path: '/organisateur/evenements', label: 'Mes événements', Icon: CalendarDays },
    { path: '/organisateur/evenements/nouveau', label: 'Créer un événement', Icon: CirclePlus },
    { path: '/organisateur/profil', label: 'Profil', Icon: User },
    { path: '/a-propos', label: 'À propos', Icon: Info },
  ],
  administrateur: [
    { path: '/administrateur/dashboard', label: 'Tableau de bord', Icon: LayoutDashboard },
    { path: '/administrateur/utilisateurs', label: 'Utilisateurs', Icon: Users },
    { path: '/evenements', label: 'Événements', Icon: CalendarDays },
    { path: '/administrateur/gestion/paiements', label: 'Gestion', Icon: ClipboardList },
    { path: '/administrateur/profil', label: 'Profil', Icon: User },
    { path: '/a-propos', label: 'À propos', Icon: Info },
  ],
};

export default function Sidebar() {
  const dispatch = useDispatch();
  const utilisateur = useSelector((state) => state.auth.utilisateur);
  const role = "organisateur"//utilisateur ? utilisateur.role : 'visiteur';

  return (
    <nav className="sidebar">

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

      <NavLink to="/test" className="sidebar_item sidebar_bottom">
        <FlaskConical size={22} strokeWidth={1.7} />
        <span className="sidebar_label">Components</span>
      </NavLink>

      {utilisateur && (
        <Link to="/connexion" className="sidebar_item" onClick={() => dispatch(deconnecter())}>
          <LogOut size={22} strokeWidth={1.7} />
          <span className="sidebar_label">Se déconnecter</span>
        </Link>
      )}

      {utilisateur && (
        <div className="sidebar_user">
          <span className="sidebar_avatar">{utilisateur.prenom[0] + utilisateur.nom[0]}</span>
          <span className="sidebar_label">{utilisateur.prenom + " " + utilisateur.nom}</span>
        </div>
      )}

    </nav>
  );
}