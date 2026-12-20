import Background from '../../../../components/Background';
import './AuthPanel.css';

function AuthPanel(props) {
  return (
    <aside className="auth_panel">
      <Background night />

      {props.children}

      <h2 className="auth_panel_titre">{props.titre}</h2>
    </aside>
  );
}

export default AuthPanel;
