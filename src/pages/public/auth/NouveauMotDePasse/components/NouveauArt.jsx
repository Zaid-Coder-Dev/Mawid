import { LockKeyhole, ShieldCheck, Check, Fingerprint } from 'lucide-react';
import '../../components/AuthArt.css';
import './NouveauArt.css';

export default function NouveauArt(props) {
  const regles = [
    { texte: '8 caractères au moins', ok: props.password.length >= 8 },
    { texte: 'Mots de passe identiques', ok: props.password !== '' && props.password === props.confirm },
  ];
  return (
    <div className="auth_art auth_art_newpass">
      <div className="newpass_visual">
        <div className="newpass_halo" />
        <div className="newpass_card">
          <div className="newpass_topline"><span><ShieldCheck size={15} /> Nouvelle protection</span><Fingerprint size={21} /></div>
          <div className="newpass_lock"><div className="newpass_shackle" /><div className="newpass_lock_body"><LockKeyhole size={37} strokeWidth={1.5} /></div></div>
          <h3>Votre compte, vos clés.</h3>
          <p>Un nouveau mot de passe pour repartir sereinement.</p>
          <div className="newpass_strength"><div><span>Solidité du mot de passe</span><strong>{props.password.length >= 8 ? 'Renforcée' : 'À compléter'}</strong></div><i className={props.password.length >= 8 ? 'is_ready' : ''}><b /></i></div>
          <div className="newpass_rules">{regles.map((r) => <div className="newpass_rule" key={r.texte}><span className={r.ok ? 'is_ok' : ''}>{r.ok && <Check size={12} />}</span>{r.texte}</div>)}</div>
        </div>
        <div className="newpass_float_tag"><span /> Chiffrement activé</div>
      </div>
    </div>
  );
}
