import { Route } from 'react-router-dom';
import ParticipantDashboard from '../pages/participant/ParticipantDashboard';


export default function publicRoutes() {
  return (
    <>
            <Route path="participant/dashboard" element={<ParticipantDashboard/>}/>
    </>
  );
}
