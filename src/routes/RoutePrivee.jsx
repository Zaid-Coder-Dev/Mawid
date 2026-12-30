import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import NotFound from "../pages/public/notFound/NotFound";

export default function RoutePrivee({ role }) {
  const utilisateur = useSelector((state) => state.auth.utilisateur);

  if (!utilisateur) return <Navigate to="/connexion" replace />;

  if (utilisateur.role !== role) return <NotFound />;

  return <Outlet />;
}