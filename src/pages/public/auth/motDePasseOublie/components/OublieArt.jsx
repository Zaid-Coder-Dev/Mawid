import './OublieArt.css';

const etincelles = [
  { x: 120, y: 420, d: '0s' },
  { x: 290, y: 380, d: '1s' },
  { x: 90, y: 500, d: '2s' },
  { x: 320, y: 480, d: '0.5s' },
  { x: 250, y: 300, d: '1.5s' },
  { x: 160, y: 330, d: '2.5s' },
];

function OublieArt() {
  return (
    <div className="oublie_art">
      <svg className="oublie_art_scene" viewBox="0 0 400 600" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="oublie_art_beam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className="oublie_art_stop" stopOpacity="0.55" />
            <stop offset="1" className="oublie_art_stop" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="oublie_art_glow">
            <stop offset="0" className="oublie_art_stop" stopOpacity="0.75" />
            <stop offset="1" className="oublie_art_stop" stopOpacity="0" />
          </radialGradient>
        </defs>

        <polygon className="oublie_art_beam" points="188,214 212,214 380,600 20,600" fill="url(#oublie_art_beam)" />

        <circle className="oublie_art_halo" cx="200" cy="150" r="90" fill="url(#oublie_art_glow)" />
        <circle className="oublie_art_plate" cx="200" cy="150" r="64" />
        <circle className="oublie_art_plate_ring" cx="200" cy="150" r="80" />
        <circle className="oublie_art_key_light" cx="200" cy="140" r="17" />
        <path className="oublie_art_key_light" d="M191 150H209L216 206H184Z" />

        <g className="oublie_art_mail">
          <rect className="oublie_art_mail_body" x="140" y="350" width="120" height="82" rx="10" />
          <path className="oublie_art_mail_flap" d="M140 360Q140 350 150 350H250Q260 350 260 360L200 400Z" />
          <circle className="oublie_art_mail_seal" cx="200" cy="400" r="9" />
        </g>

        {etincelles.map((e, i) => (
          <circle key={i} className="oublie_art_spark" cx={e.x} cy={e.y} r="3" style={{ animationDelay: e.d }} />
        ))}
      </svg>
    </div>
  );
}

export default OublieArt;
