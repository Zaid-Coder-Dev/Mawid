import './NouveauArt.css';

const points = [0, 1, 2, 3, 4, 5, 6, 7];
const segments = [0, 1, 2, 3];

function NouveauArt() {
  return (
    <div className="nouveau_art">
      <svg className="nouveau_art_scene" viewBox="0 0 400 600" preserveAspectRatio="xMidYMid meet">
        <circle className="nouveau_art_sun_glow" cx="200" cy="250" r="140" />
        <circle className="nouveau_art_sun" cx="200" cy="250" r="78" />
        <circle className="nouveau_art_ring" cx="200" cy="250" r="118" />

        <g className="nouveau_art_card">
          <rect className="nouveau_art_card_box" x="60" y="215" width="280" height="140" rx="22" />
          <rect className="nouveau_art_field" x="84" y="243" width="232" height="44" rx="12" />

          {points.map((i) => (
            <circle
              key={i}
              className="nouveau_art_dot"
              cx={106 + i * 26}
              cy="265"
              r="6"
              style={{ animationDelay: i * 0.4 + 's' }}
            />
          ))}

          {segments.map((i) => (
            <g key={i}>
              <rect className="nouveau_art_seg_back" x={84 + i * 60} y="313" width="52" height="8" rx="4" />
              <rect
                className="nouveau_art_seg"
                x={84 + i * 60}
                y="313"
                width="52"
                height="8"
                rx="4"
                style={{ animationDelay: i * 1.6 + 's' }}
              />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}

export default NouveauArt;
