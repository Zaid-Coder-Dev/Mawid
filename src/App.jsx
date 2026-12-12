
import './App.css';
import Sidebar from './components/sidebar';
import Organisateur_dashboard from './pages/organisateur/organisateur_dashboard';
import OrganisateurEvenements from './pages/organisateur/organisateur_evenements';
import OrganisateurCreerEvenement from "./pages/organisateur/creer_evenement"
import AppRoutes from './routes/AppRoutes';
function App() {
  return (
    <div className="App">
      
      
     <AppRoutes/>
   
      
    </div>
  );
}

export default App;
