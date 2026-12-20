import { Link } from 'react-router-dom';
import logoMark from '../../../../assets/logo-mark.png';
import './AuthBrand.css';

function AuthBrand() {
  return (
    <Link to="/" className="auth_brand">
      <img src={logoMark} alt="Mawid" />
      Mawid
    </Link>
  );
}

export default AuthBrand;
