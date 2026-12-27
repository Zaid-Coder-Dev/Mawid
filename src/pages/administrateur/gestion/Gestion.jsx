import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import AppShell from "../../../layouts/AppShell";
import PageTitle from "../../../components/titles";
import { Tabs } from "../../../components/navigation";
import GestionInscriptions from "./components/GestionInscriptions";
import GestionPaiements from "./components/GestionPaiements";
import GestionEvaluations from "./components/GestionEvaluations";
import "./Gestion.css";

function Gestion(props) {
  const navigate = useNavigate();
  const inscriptions = useSelector((state) => state.inscriptions);
  const evaluations = useSelector((state) => state.evaluations);

  const onglets = [
    { value: "inscriptions", label: "Inscriptions", count: inscriptions.length },
    { value: "paiements", label: "Paiements" },
    { value: "evaluations", label: "Évaluations", count: evaluations.length },
  ];

  return (
    <AppShell>
      <div className="gestion">
        <PageTitle
          title="Gestion"
          subtitle="Inscriptions, paiements et évaluations de toute la plateforme"
        />

        <Tabs
          items={onglets}
          value={props.onglet}
          onChange={(valeur) => navigate("/administrateur/gestion/" + valeur)}
        />

        {props.onglet === "inscriptions" && <GestionInscriptions />}
        {props.onglet === "paiements" && <GestionPaiements />}
        {props.onglet === "evaluations" && <GestionEvaluations />}
      </div>
    </AppShell>
  );
}

export default Gestion;
