import { useSelector } from 'react-redux';
import { categories } from '../../../../../data/lists';
import './ConnexionArt.css';

function ConnexionArt() {
  const evenements = useSelector((state) => state.evenements);
  const apercu = evenements.filter((e) => e.statut === 'publie').slice(0, 3);

  return (
    <div className="art_connexion">
      <svg className="art_reseau" viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice">
        <g className="art_lignes" fill="none">
          <path d="M40 70L120 140L240 90L330 190" />
          <path d="M120 140L90 260L210 310L330 190" />
          <path d="M90 260L40 360L110 450" />
          <path d="M210 310L300 400L350 500" />
          <path d="M240 90L310 30" />
          <path d="M110 450L220 520L300 400" />
        </g>
        <g className="art_noeuds">
          <circle cx="40" cy="70" r="3" style={{ animationDelay: '0s' }} />
          <circle cx="120" cy="140" r="4" style={{ animationDelay: '0.8s' }} />
          <circle cx="240" cy="90" r="3" style={{ animationDelay: '1.6s' }} />
          <circle cx="330" cy="190" r="4" style={{ animationDelay: '2.4s' }} />
          <circle cx="90" cy="260" r="3" style={{ animationDelay: '3.2s' }} />
          <circle cx="210" cy="310" r="4" style={{ animationDelay: '0.4s' }} />
          <circle cx="40" cy="360" r="3" style={{ animationDelay: '1.2s' }} />
          <circle cx="300" cy="400" r="3" style={{ animationDelay: '2s' }} />
          <circle cx="110" cy="450" r="4" style={{ animationDelay: '2.8s' }} />
          <circle cx="350" cy="500" r="3" style={{ animationDelay: '3.6s' }} />
          <circle cx="220" cy="520" r="3" style={{ animationDelay: '1s' }} />
          <circle cx="310" cy="30" r="3" style={{ animationDelay: '2.2s' }} />
        </g>
      </svg>

      {apercu.map((e, i) => {
        const categorie = categories.find((c) => c.value === e.categorie);
        const date = e.dateDebut.slice(0, 10).split('-').reverse().join('/');
        const restantes = e.capaciteMax - e.inscrits;

        return (
          <div key={e.id} className={'art_card art_card_' + (i + 1)}>
            <span className="art_card_tag" style={{ color: categorie.couleur }}>{e.categorie}</span>
            <strong className="art_card_titre">{e.titre}</strong>
            <span className="art_card_meta">{date} · {e.ville}</span>
            <div className="art_card_bar">
              <div style={{ width: (e.inscrits / e.capaciteMax) * 100 + '%' }}></div>
            </div>
            <span className="art_card_meta">{restantes} places restantes</span>
          </div>
        );
      })}
    </div>
  );
}

export default ConnexionArt;
