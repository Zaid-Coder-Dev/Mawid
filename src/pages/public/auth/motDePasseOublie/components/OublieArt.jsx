import { LockKeyhole, ShieldCheck, Sparkles } from 'lucide-react';
import '../../components/AuthArt.css';
import './OublieArt.css';

export default function OublieArt() {
  return (
    <div className="auth_art auth_art_forgot">
      <div className="forgot_visual">
        <div className="forgot_ring forgot_ring_outer" />
        <div className="forgot_ring forgot_ring_inner" />
        <div className="forgot_lock_glass">
          <div className="forgot_lock_shackle" />
          <div className="forgot_lock_body"><LockKeyhole size={42} strokeWidth={1.45} /></div>
          <span className="forgot_lock_spark"><Sparkles size={15} /></span>
        </div>
        <div className="forgot_search" aria-hidden="true" />
        <div className="forgot_info forgot_info_top"><span><ShieldCheck size={15} /> Protection Mawid</span><strong>Votre compte est en sécurité.</strong></div>
        <div className="forgot_info forgot_info_bottom"><i /><span><strong>Récupération simple</strong><small>Un lien sécurisé, et vous êtes de retour.</small></span></div>
      </div>
    </div>
  );
}
