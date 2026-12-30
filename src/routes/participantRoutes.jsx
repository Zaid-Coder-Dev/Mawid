import RoutePrivee from './RoutePrivee';
import { Route } from 'react-router-dom';
import ParticipantDashboard from '../pages/participant/dashboard/ParticipantDashboard';
import Reservations from '../pages/participant/reservations/Reservations';
import Profile from '../pages/profile/Profile'

export default function publicRoutes() {
  return (
    <>
      <Route element={<RoutePrivee role="participant" />}>
        <Route path="participant/dashboard" element={<ParticipantDashboard/>}/>
        <Route path="participant/reservations" element={<Reservations/>}/>
        <Route path="participant/profile" element={<Profile/>}/>
      </Route>
    </>
  );
}
