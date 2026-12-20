import { Route } from 'react-router-dom';
import ParticipantDashboard from '../pages/participant/ParticipantDashboard';
import Profile from '../pages/profile/Profile'

export default function publicRoutes() {
  return (
    <>
            <Route path="participant/dashboard" element={<ParticipantDashboard/>}/>
            <Route path="participant/profile" element={<Profile/>}/>
    </>
  );
}
