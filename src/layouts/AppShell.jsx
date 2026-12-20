import Sidebar from '../components/sidebar';
import Footer from '../components/footer';
import Background from '../components/Background';
import './AppShell.css';

export default function AppShell(props) {
  return (
    <div className="shell">
      <Background />
      <Sidebar role={props.role} />

      <div className="shell_main">
        <main className="shell_content">
          {props.children}
        </main>

        <Footer />
      </div>
    </div>
  );
}