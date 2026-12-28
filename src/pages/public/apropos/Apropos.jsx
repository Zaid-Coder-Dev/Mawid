import { useSelector } from "react-redux";
import AppShell from "../../../layouts/AppShell";
import PublicLayout from "../../../layouts/PublicLayout";
import AproposHero from "./components/AproposHero";
import Objectif from "./components/Objectif";
import Equipe from "./components/Equipe";
import AproposFin from "./components/AproposFin";
import "./Apropos.css";

function Apropos() {
  const user = useSelector((state) => state.auth.utilisateur);

  const content = (
    <div className="apropos">
      <AproposHero />
      <Objectif />
      <Equipe />
      <AproposFin />
    </div>
  );

  if (user) {
    return <AppShell>{content}</AppShell>;
  }
  return <PublicLayout>{content}</PublicLayout>;
}

export default Apropos;
