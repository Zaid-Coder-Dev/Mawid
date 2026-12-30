import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

export default function RoutePrivee({ role }) {
  const utilisateur = useSelector((state) => state.auth.utilisateur);

  if (!utilisateur) return <Navigate to="/connexion" replace />;

  if (utilisateur.role !== role) return <Navigate to="/" replace />;

  return <Outlet />;
}
