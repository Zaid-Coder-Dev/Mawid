import './EnvoyeArt.css';

const confettis = [
  { x: 80, y: 130, a: 30, c: 'coral' },
  { x: 325, y: 150, a: -40, c: 'white' },
  { x: 70, y: 450, a: -20, c: 'white' },
  { x: 335, y: 430, a: 50, c: 'coral' },
  { x: 200, y: 80, a: 10, c: 'light' },
  { x: 345, y: 290, a: 70, c: 'light' },
];

function EnvoyeArt() {
  return (
    <div className="envoye_art">
      <svg className="envoye_art_scene" viewBox="0 0 400 600" preserveAspectRatio="xMidYMid meet">
        <circle className="envoye_art_blob" cx="200" cy="270" r="150" />

        <circle className="envoye_art_wave envoye_art_wave_1" cx="290" cy="215" r="30" />
        <circle className="envoye_art_wave envoye_art_wave_2" cx="290" cy="215" r="30" />

        {confettis.map((c, i) => (
          <rect
            key={i}
            className={'envoye_art_pill envoye_art_' + c.c}
            x={c.x - 12}
            y={c.y - 4}
            width="24"
            height="8"
            rx="4"
            transform={'rotate(' + c.a + ' ' + c.x + ' ' + c.y + ')'}
            style={{ animationDelay: -i * 0.9 + 's' }}
          />
        ))}

        <g className="envoye_art_mail">
          <rect className="envoye_art_body" x="110" y="215" width="180" height="125" rx="16" />
          <path className="envoye_art_flap" d="M110 231Q110 215 126 215H274Q290 215 290 231L200 292Z" />
          <path className="envoye_art_fold" d="M118 332L172 280M282 332L228 280" />

          <circle className="envoye_art_badge" cx="290" cy="215" r="30" />
          <path className="envoye_art_check" d="M276 216L286 226L305 205" />
        </g>
      </svg>
    </div>
  );
}

export default EnvoyeArt;
