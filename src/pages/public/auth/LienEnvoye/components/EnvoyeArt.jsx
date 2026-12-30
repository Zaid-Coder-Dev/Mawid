import { Mail, ShieldCheck, Sparkles, Check } from 'lucide-react';
import '../../components/AuthArt.css';
import './EnvoyeArt.css';

export default function EnvoyeArt({ code = '' }) {
  return (
    <div className="auth_art auth_art_mail">
      <div className="mail_visual">
        <div className="mail_glow" />
        <div className="mail_caption"><span><ShieldCheck size={15} /> Vérification sécurisée</span><strong>Un message rien que pour vous.</strong></div>
        <div className="mail_envelope">
          <div className="mail_letter">
            <span className="mail_letter_brand"><span /> MAWID</span>
            <strong>Votre code de vérification</strong>
            <div className="mail_letter_code">{[0,1,2,3,4,5].map((i) => <i key={i}>{code[i] || '•'}</i>)}</div>
            <small>Validez votre adresse e-mail pour continuer.</small>
          </div>
          <div className="mail_back" />
          <div className="mail_flap" />
          <div className="mail_front" />
          <div className="mail_seal"><Mail size={25} /></div>
        </div>
        <div className="mail_sent"><span className="mail_sent_check"><Check size={14} /></span><span><strong>Message envoyé</strong><small>Vérifiez votre boîte de réception</small></span><Sparkles size={17} /></div>
      </div>
    </div>
  );
}
