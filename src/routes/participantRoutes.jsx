import { Route } from 'react-router-dom';
import Participant_dashboard from '../pages/participant/participant_dashboard';


export default function publicRoutes() {
  return (
    <>
            <Route path="participant/dashboard" element={<Participant_dashboard/>}/>
    </>
  );
}
