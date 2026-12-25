import { LayoutDashboard, CalendarDays, Ticket, CirclePlus, Info } from "lucide-react";
import PageTitle from "../../../../components/titles";
import logo from "../../../../assets/logo-mark.png";
import "./AppFrame.css";

const menus = {
  participant: [
    { label: "Tableau de bord", Icon: LayoutDashboard },
    { label: "Événements", Icon: CalendarDays },
    { label: "Mes réservations", Icon: Ticket },
    { label: "À propos", Icon: Info },
  ],
  organisateur: [
    { label: "Tableau de bord", Icon: LayoutDashboard },
    { label: "Mes événements", Icon: CalendarDays },
    { label: "Créer un événement", Icon: CirclePlus },
    { label: "À propos", Icon: Info },
  ],
};

function AppFrame(props) {
  return (
    <div className={props.compact ? "appframe appframe_compact" : "appframe"}>
      <nav className="appframe_side">
        <div className="appframe_logo">
          <img src={logo} alt="" width="32" height="32" />
          <span className="appframe_label">Mawid</span>
        </div>
        {menus[props.role].map((item) => (
          <div key={item.label} className={item.label === props.active ? "sidebar_item active" : "sidebar_item"}>
            <item.Icon size={22} strokeWidth={1.7} />
            <span className="appframe_label">{item.label}</span>
            {props.badge === item.label && <span className="appframe_badge"></span>}
          </div>
        ))}
        <div className="appframe_user">
          <span className="appframe_avatar">{props.initiales}</span>
          <span className="appframe_label">{props.nom}</span>
        </div>
      </nav>

      <div className="appframe_main">
        <PageTitle title={props.title} subtitle={props.subtitle} />
        {props.children}
      </div>
    </div>
  );
}

export default AppFrame;
