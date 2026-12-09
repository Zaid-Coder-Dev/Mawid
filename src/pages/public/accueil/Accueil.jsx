import PublicLayout from "../../../layouts/PublicLayout";
import Hero from "./components/Hero";
import ProchainsEvenements from "./components/ProchainsEvenements";

function Accueil() {
  return (
    <PublicLayout>
      <Hero />
      <ProchainsEvenements />
    </PublicLayout>
  );
}

export default Accueil;