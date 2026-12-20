import './CreerArt.css';

const personnes = [
  { x: 150, y: 240, corps: 'indigo', tete: 'light', delai: '0s' },
  { x: 200, y: 212, corps: 'coral', tete: 'white', delai: '-1.2s' },
  { x: 250, y: 240, corps: 'light', tete: 'coral_light', delai: '-2.4s' },
  { x: 175, y: 292, corps: 'white', tete: 'coral_light', delai: '-0.6s' },
  { x: 225, y: 292, corps: 'indigo', tete: 'light', delai: '-1.8s' },
];

const confettis = [
  { x: 70, y: 120, a: 30, c: 'coral' },
  { x: 330, y: 150, a: -40, c: 'white' },
  { x: 90, y: 430, a: -20, c: 'white' },
  { x: 320, y: 410, a: 50, c: 'coral' },
  { x: 200, y: 90, a: 10, c: 'light' },
];

function CreerArt() {
  return (
    <div className="art_creer">
      <svg className="art_scene" viewBox="0 0 400 600" preserveAspectRatio="xMidYMid meet">
        <circle cx="200" cy="270" r="150" className="art_blob" />

        <g className="art_orbite">
          <circle cx="200" cy="270" r="185" className="art_anneau" />
          <circle cx="385" cy="270" r="9" className="art_coral" />
          <circle cx="107" cy="430" r="6" className="art_white" />
          <circle cx="107" cy="110" r="7" className="art_light" />
        </g>

        {confettis.map((c, i) => (
          <rect
            key={i}
            x={c.x - 12}
            y={c.y - 4}
            width="24"
            height="8"
            rx="4"
            className={'art_' + c.c}
            transform={'rotate(' + c.a + ' ' + c.x + ' ' + c.y + ')'}
          />
        ))}

        {personnes.map((p, i) => (
          <g key={i} className="art_personne" style={{ animationDelay: p.delai }}>
            <path d={'M' + (p.x - 34) + ' ' + (p.y + 50) + 'a34 34 0 0 1 68 0Z'} className={'art_' + p.corps + ' art_contour'} />
            <circle cx={p.x} cy={p.y - 8} r="18" className={'art_' + p.tete + ' art_contour'} />
          </g>
        ))}
      </svg>
    </div>
  );
}

export default CreerArt;
