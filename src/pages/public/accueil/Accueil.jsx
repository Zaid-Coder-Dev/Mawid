import { useSelector } from "react-redux";
import AppShell from "../../../layouts/AppShell";
import PublicLayout from "../../../layouts/PublicLayout";
import Hero from "./components/Hero";
import ProchainsEvenements from "./components/ProchainsEvenements";

function Accueil() {
  const user = useSelector((state) => state.auth.utilisateur);

  const content = (
    <div>
      <Hero />
      <ProchainsEvenements />
    </div>
  );

  if (user) {
    return <AppShell>{content}</AppShell>;
  }
  return <PublicLayout>{content}</PublicLayout>;
}

export default Accueil;