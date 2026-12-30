import { CalendarDays, Music2, Palette, GraduationCap, Dumbbell, Users } from 'lucide-react';
import './CreerArt.css';

const categories = [
  { nom: 'Conférences', icon: GraduationCap, couleur: 'violet' },
  { nom: 'Concerts', icon: Music2, couleur: 'coral' },
  { nom: 'Ateliers', icon: Palette, couleur: 'peach' },
  { nom: 'Sport', icon: Dumbbell, couleur: 'blue' },
];

export default function CreerArt() {
  return (
    <div className="auth_art auth_art_create">
      <div className="create_visual">
        <div className="create_visual_glow" />
        <div className="create_visual_heading">
          <span className="create_visual_mark"><CalendarDays size={16} /></span>
          <span>Explorez par passion</span>
          <span className="create_visual_count">04 univers</span>
        </div>
        <div className="create_category_grid">
          {categories.map(({ nom, icon: Icon, couleur }, index) => (
            <div className={'create_category_tile create_' + couleur} key={nom} style={{ '--tile-index': index }}>
              <span className="create_category_icon"><Icon size={25} strokeWidth={1.7} /></span>
              <span className="create_category_name">{nom}</span>
              <span className="create_category_number">0{index + 1}</span>
            </div>
          ))}
        </div>
        <div className="create_visual_footer">
          <span className="create_people"><i /><i /><i /><i /></span>
          <span><strong>Une communauté</strong><small>Des expériences à partager</small></span>
          <Users size={19} />
        </div>
      </div>
    </div>
  );
}
