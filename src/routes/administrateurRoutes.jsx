import { Route } from 'react-router-dom';
import AdminDashboard from '../pages/administrateur/dashboard/AdminDashboard';

export default function administrateurRoutes() {
  return (
    <>
      <Route path="administrateur/dashboard" element={<AdminDashboard />} />
    </>
  );
}
