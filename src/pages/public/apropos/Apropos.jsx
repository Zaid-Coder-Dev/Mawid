import { useSelector } from "react-redux";
import AppShell from "../../../layouts/AppShell";
import PublicLayout from "../../../layouts/PublicLayout";
import AproposHero from "./components/AproposHero";
import Chiffres from "./components/Chiffres";
import Histoire from "./components/Histoire";
import Projet from "./components/Projet";
import AproposFin from "./components/AproposFin";
import "./Apropos.css";

function Apropos() {
  const user = useSelector((state) => state.auth.utilisateur);

  const content = (
    <div className="apropos">
      <AproposHero />
      <Chiffres />
      <Histoire />
      <Projet />
      <AproposFin />
    </div>
  );

  if (user) {
    return <AppShell>{content}</AppShell>;
  }
  return <PublicLayout>{content}</PublicLayout>;
}

export default Apropos;
