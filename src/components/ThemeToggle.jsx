import { useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import './ThemeToggle.css';

export default function ThemeToggle(props) {
  const [nuit, setNuit] = useState(document.documentElement.getAttribute('data-theme') === 'night');

  function changer() {
    const suivant = !nuit;
    const theme = suivant ? 'night' : 'day';
    setNuit(suivant);
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }

  return (
    <button className={props.className} onClick={changer}>
      {nuit ? <Sun size={22} strokeWidth={1.7} /> : <Moon size={22} strokeWidth={1.7} />}
      {props.label && <span className="sidebar_label">{nuit ? 'Mode jour' : 'Mode nuit'}</span>}
    </button>
  );
}
