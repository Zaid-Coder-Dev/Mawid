import './Background.css';
import {
  tileWidth,
  tileHeight,
  blobs,
  arcs,
  tickets,
  gridDots,
  squiggles,
  rings,
  plus,
  triangles,
  sparkles,
  pills,
  dots,
} from './backgroundShapes';

function Background(props) {
  const n = props.night ? '_night' : '';
  const nuit = props.night ? ' bg_night' : '';

  return (
    <>
      <div className={'bg_base' + nuit}></div>

      <div className={'bg_wrap' + nuit}>
        <div className="bg_tile">
          <svg className="bg_svg" aria-hidden="true">
            <defs>
              <radialGradient id={'bg_grad_i' + n}>
                <stop offset="0" className="bg_stop_i" stopOpacity="0.3" />
                <stop offset="1" className="bg_stop_i" stopOpacity="0" />
              </radialGradient>
              <radialGradient id={'bg_grad_c' + n}>
                <stop offset="0" className="bg_stop_c" stopOpacity="0.26" />
                <stop offset="1" className="bg_stop_c" stopOpacity="0" />
              </radialGradient>

              {/* One tile, repeated over the whole page */}
              <pattern id={'bg_pattern' + n} width={tileWidth} height={tileHeight} patternUnits="userSpaceOnUse">
                {blobs.map((b, i) => (
                  <circle key={'blob' + i} cx={b.x} cy={b.y} r={b.r} fill={'url(#bg_grad_' + b.c + n + ')'} />
                ))}

                {arcs.map((a, i) => (
                  <path
                    key={'arc' + i}
                    d={
                      a.k === 'half'
                        ? 'M' + (a.x - a.r) + ' ' + a.y + 'a' + a.r + ' ' + a.r + ' 0 0 1 ' + a.r * 2 + ' 0Z'
                        : 'M' + a.x + ' ' + a.y + 'h' + a.r + 'A' + a.r + ' ' + a.r + ' 0 0 0 ' + a.x + ' ' + (a.y - a.r) + 'Z'
                    }
                    opacity={a.o}
                    className={'bg_f_' + a.c}
                    transform={'rotate(' + a.a + ' ' + a.x + ' ' + a.y + ')'}
                  />
                ))}

                {gridDots.map((d, i) => (
                  <circle key={'grid' + i} cx={d.x} cy={d.y} r="2.6" opacity="0.4" className={'bg_f_' + d.c} />
                ))}

                {rings.map((r, i) => (
                  <circle key={'ring' + i} cx={r.x} cy={r.y} r={r.r} fill="none" strokeWidth="4" opacity={r.o} className={'bg_s_' + r.c} />
                ))}

                {squiggles.map((s, i) => (
                  <path
                    key={'squiggle' + i}
                    d="M0 0q9-18 18 0t18 0 18 0 18 0"
                    fill="none"
                    strokeWidth="5"
                    strokeLinecap="round"
                    opacity="0.55"
                    className={'bg_s_' + s.c}
                    transform={'translate(' + (s.x - 27) + ' ' + s.y + ') rotate(' + s.a + ' 27 0) scale(0.75)'}
                  />
                ))}

                {tickets.map((t, i) => (
                  <g key={'ticket' + i} transform={'translate(' + t.x + ' ' + t.y + ') rotate(' + t.a + ') scale(0.65)'}>
                    <path d="M-44 -22h88v10a7 7 0 0 0 0 14v10h-88v-10a7 7 0 0 0 0-14Z" fill="none" strokeWidth="4.5" opacity="0.5" className="bg_s_i" />
                    <path d="M14 -22v44" fill="none" strokeWidth="3" strokeDasharray="4 5" opacity="0.45" className="bg_s_i" />
                  </g>
                ))}

                {triangles.map((t, i) => (
                  <path
                    key={'triangle' + i}
                    d={'M0 -' + t.s + 'L' + t.s + ' ' + Math.round(t.s * 0.7) + 'H-' + t.s + 'Z'}
                    fill="none"
                    strokeWidth="4"
                    strokeLinejoin="round"
                    opacity={t.o}
                    className={'bg_s_' + t.c}
                    transform={'translate(' + t.x + ' ' + t.y + ') rotate(' + t.a + ')'}
                  />
                ))}

                {plus.map((p, i) => (
                  <path
                    key={'plus' + i}
                    d={'M' + p.x + ' ' + (p.y - 11) + 'v22M' + (p.x - 11) + ' ' + p.y + 'h22'}
                    fill="none"
                    strokeWidth="5"
                    strokeLinecap="round"
                    opacity="0.6"
                    className={'bg_s_' + p.c}
                    transform={'rotate(' + p.a + ' ' + p.x + ' ' + p.y + ')'}
                  />
                ))}

                {sparkles.map((s, i) => (
                  <path
                    key={'sparkle' + i}
                    d={'M' + s.x + ' ' + (s.y - s.s) + 'Q' + (s.x + 2) + ' ' + (s.y - 2) + ' ' + (s.x + s.s) + ' ' + s.y + 'Q' + (s.x + 2) + ' ' + (s.y + 2) + ' ' + s.x + ' ' + (s.y + s.s) + 'Q' + (s.x - 2) + ' ' + (s.y + 2) + ' ' + (s.x - s.s) + ' ' + s.y + 'Q' + (s.x - 2) + ' ' + (s.y - 2) + ' ' + s.x + ' ' + (s.y - s.s) + 'Z'}
                    opacity="0.6"
                    className="bg_f_i"
                  />
                ))}

                {pills.map((p, i) => (
                  <rect
                    key={'pill' + i}
                    x={p.x - 11}
                    y={p.y - 3.5}
                    width="22"
                    height="7"
                    rx="3.5"
                    opacity={p.o}
                    className={'bg_f_' + p.c}
                    transform={'rotate(' + p.a + ' ' + p.x + ' ' + p.y + ')'}
                  />
                ))}

                {dots.map((d, i) => (
                  <circle key={'dot' + i} cx={d.x} cy={d.y} r={d.r} opacity={d.o} className={'bg_f_' + d.c} />
                ))}
              </pattern>
            </defs>

            <rect width="100%" height="100%" fill={'url(#bg_pattern' + n + ')'} />
          </svg>
        </div>
      </div>
    </>
  );
}

export default Background;
