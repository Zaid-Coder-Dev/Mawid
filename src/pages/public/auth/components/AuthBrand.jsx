import { Link } from 'react-router-dom';
import ThemeToggle from '../../../../components/ThemeToggle';
import logoMark from '../../../../assets/logo-mark.png';
import './AuthBrand.css';

function AuthBrand() {
  return (
    <>
      <Link to="/" className="auth_brand">
        <img src={logoMark} alt="Mawid" />
        Mawid
      </Link>
      <ThemeToggle className="theme_toggle theme_toggle_round auth_theme" />
    </>
  );
}

export default AuthBrand;
