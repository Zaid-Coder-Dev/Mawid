import { useState, useMemo } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import PageTitle from "../../../components/titles";
import { Card, KpiStrip } from "../../../components/cards";
import {
  LineGraph,
  RateGraph,
  RankingGraph,
  BarGraph,
} from "../../../components/Diagram";
import { PrimaryButton } from "../../../components/buttons";
import { Segmented } from "../../../components/inputs";

import CarteSession from "./CarteSession";
import SectionTableauDeBord from "./SectionTableauDeBord";
import TableauEvenements from "./TableauEvenements";
import "./TableauDeBord.css";

function TableauDeBord() {
  const navigate = useNavigate();
  const utilisateur = useSelector((state) => state.auth.utilisateur);
  const evenements = useSelector((state) => state.evenements);
  const inscriptions = useSelector((state) => state.inscriptions);
  const evaluations = useSelector((state) => state.evaluations);
  const [periode, setPeriode] = useState("6m");

  const mesEvenements = useMemo(
    () =>
      evenements.filter(
        (e) => Number(e.organisateurId) === Number(utilisateur.id)
      ),
    [evenements, utilisateur.id]
  );

  const mesInscriptions = useMemo(
    () =>
      inscriptions.filter((i) =>
        mesEvenements.some((e) => Number(e.id) === Number(i.evenementId))
      ),
    [inscriptions, mesEvenements]
  );

  const confirmes = useMemo(
    () => mesInscriptions.filter((i) => i.statut === "confirmee"),
    [mesInscriptions]
  );

  const totalInscrits = confirmes.length;

  const revenus = useMemo(
    () =>
      mesEvenements.reduce(
        (total, e) =>
          total +
          confirmes.filter(
            (i) => Number(i.evenementId) === Number(e.id)
          ).length *
            e.prix,
        0
      ),
    [mesEvenements, confirmes]
  );

  const aVenir = mesEvenements.filter(
    (e) => e.statut === "publie" || e.statut === "encours"
  ).length;
  const enCours = mesEvenements.filter(
    (e) => e.statut === "encours"
  ).length;

  const noteMoyenne = useMemo(() => {
    if (!evaluations.length) return "0,0";
    let somme = 0;
    let count = 0;
    for (let i = 0; i < evaluations.length; i++) {
      const n = Number(evaluations[i].note);
      if (!isNaN(n)) {
        somme += n;
        count++;
      }
    }
    if (count === 0) return "0,0";
    return (somme / count).toFixed(1).replace(".", ",");
  }, [evaluations]);

  const presences = mesInscriptions.filter(
    (i) => i.presence === "present"
  ).length;
  const tauxPresence =
    totalInscrits > 0 ? Math.round((presences / totalInscrits) * 100) : 0;

  const sessions = useSelector((state) => state.sessions);
  const aujourdhui = new Date().toISOString().slice(0, 10);
  const prochainesSessions = sessions
    .filter(
      (s) =>
        s.date >= aujourdhui &&
        mesEvenements.some((e) => e.id === s.evenementId && e.statut !== "annule" && e.statut !== "brouillon")
    )
    .sort((a, b) => (a.date + a.heureDebut).localeCompare(b.date + b.heureDebut))
    .slice(0, 3);

  function jour(date) {
    return new Date(date).toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
  }

  const donneesPeriode = useMemo(() => {
    const maintenant = new Date();

    if (periode === "7j") {
      const jours = [];
      for (let i = 6; i >= 0; i--) {
        const d = new Date(maintenant);
        d.setDate(d.getDate() - i);
        d.setHours(0, 0, 0, 0);
        jours.push(d);
      }
      const libelles = jours.map((d) =>
        d.toLocaleDateString("fr-FR", { weekday: "short" })
      );
      const valeurs = jours.map(
        (jour) =>
          confirmes.filter((i) => {
            if (!i.dateInscription) return false;
            return (
              new Date(i.dateInscription).toDateString() ===
              jour.toDateString()
            );
          }).length
      );
      const prixMoyen = evenementPrixMoyen(mesEvenements);
      return {
        inscriptions: jours.map((_, idx) => ({
          label: libelles[idx],
          value: valeurs[idx],
        })),
        revenus: jours.map((_, idx) => ({
          label: libelles[idx],
          value: valeurs[idx] * prixMoyen,
        })),
      };
    }

    if (periode === "30j") {
      const semaines = [];
      for (let i = 3; i >= 0; i--) {
        const debut = new Date(maintenant);
        debut.setDate(
          debut.getDate() - i * 7 - ((debut.getDay() + 6) % 7)
        );
        debut.setHours(0, 0, 0, 0);
        const fin = new Date(debut);
        fin.setDate(fin.getDate() + 6);
        fin.setHours(23, 59, 59, 999);
        semaines.push({ debut, fin });
      }
      const labels = ["S1", "S2", "S3", "S4"];
      const valeurs = semaines.map(
        ({ debut, fin }) =>
          confirmes.filter((i) => {
            if (!i.dateInscription) return false;
            const d = new Date(i.dateInscription);
            return d >= debut && d <= fin;
          }).length
      );
      const prixMoyen = evenementPrixMoyen(mesEvenements);
      return {
        inscriptions: valeurs.map((v, idx) => ({
          label: labels[idx],
          value: v,
        })),
        revenus: valeurs.map((v, idx) => ({
          label: labels[idx],
          value: v * prixMoyen,
        })),
      };
    }

    const mois = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(
        maintenant.getFullYear(),
        maintenant.getMonth() - i,
        1
      );
      mois.push(d);
    }
    const labels = mois.map((d) =>
      d.toLocaleDateString("fr-FR", { month: "short" })
    );
    const valeurs = mois.map((debut) => {
      const fin = new Date(
        debut.getFullYear(),
        debut.getMonth() + 1,
        0,
        23,
        59,
        59
      );
      return confirmes.filter((i) => {
        if (!i.dateInscription) return false;
        const d = new Date(i.dateInscription);
        return d >= debut && d <= fin;
      }).length;
    });
    const prixMoyen = evenementPrixMoyen(mesEvenements);
    return {
      inscriptions: valeurs.map((v, idx) => ({
        label: labels[idx],
        value: v,
      })),
      revenus: valeurs.map((v, idx) => ({
        label: labels[idx],
        value: v * prixMoyen,
      })),
    };
  }, [periode, confirmes, mesEvenements]);

  const inscriptionsParPeriode = donneesPeriode.inscriptions;
  const revenusParPeriode = donneesPeriode.revenus;

  const participantsParEvenement = useMemo(
    () =>
      mesEvenements.slice(0, 3).map((e) => ({
        label: e.titre,
        value: confirmes.filter(
          (i) => Number(i.evenementId) === Number(e.id)
        ).length,
      })),
    [mesEvenements, confirmes]
  );

  return (
    <div className="dashboard_page">
      <div className="dashboard_header">
        <PageTitle
          title="Vue d'ensemble"
          subtitle="Vos chiffres et vos analyses, en un coup d'œil."
        />
        <div className="dashboard_header_actions">
          <Segmented
            options={[
              { value: "7j", label: "7 jours" },
              { value: "30j", label: "30 jours" },
              { value: "6m", label: "6 mois" },
            ]}
            value={periode}
            onChange={setPeriode}
          />
          <PrimaryButton
            text="+ Créer un événement"
            onClick={() => navigate("/organisateur/nouvel-evenement")}
          />
        </div>
      </div>

      <KpiStrip
        items={[
          {
            label: "Événements",
            value: mesEvenements.length,
            hint: aVenir + " à venir · " + enCours + " en cours",
          },
          {
            label: "Participants",
            value: totalInscrits,
            hint: "inscrits au total",
          },
          { label: "Revenus", value: revenus + " MAD", hint: "générés" },
          {
            label: "Note moyenne",
            value: noteMoyenne + " / 5",
            hint: "sur vos événements",
          },
          {
            label: "Prochaine session",
            value: prochainesSessions[0] ? jour(prochainesSessions[0].date) : "—",
            hint: prochainesSessions[0]
              ? prochainesSessions[0].heureDebut + " · " + prochainesSessions[0].titre
              : "aucune",
          },
        ]}
      />

      <div className="dashboard_row dashboard_row_2_1">
        <Card title="Évolution des inscriptions">
          <p className="dashboard_hint">
            {periode === "7j" && "Inscriptions par jour (7 derniers jours)"}
            {periode === "30j" &&
              "Inscriptions par semaine (30 derniers jours)"}
            {periode === "6m" && "Inscriptions par mois (6 derniers mois)"}
          </p>
          <LineGraph data={inscriptionsParPeriode} />
        </Card>
        <Card title="Taux de présence">
          <p className="dashboard_hint">
            {periode === "7j" && "Sur 7 jours"}
            {periode === "30j" && "Sur 30 jours"}
            {periode === "6m" && "Sur 6 mois"}
          </p>
          <RateGraph value={tauxPresence} />
        </Card>
      </div>

      <div className="dashboard_row dashboard_row_2_1">
        <Card title="Participants par événement">
          <p className="dashboard_hint">Nombre d'inscrits</p>
          <RankingGraph data={participantsParEvenement} />
        </Card>
        <Card title="Revenus par période">
          <p className="dashboard_hint">
            {periode === "7j" && "Par jour"}
            {periode === "30j" && "Par semaine"}
            {periode === "6m" && "Par mois"}
          </p>
          <BarGraph data={revenusParPeriode} />
        </Card>
      </div>

      <SectionTableauDeBord title="Prochaines sessions">
        <div className="dashboard_sessions">
          {prochainesSessions.map((s) => (
            <CarteSession
              key={s.id}
              id={s.evenementId}
              day={new Date(s.date).getDate()}
              month={new Date(s.date).toLocaleDateString("fr-FR", { month: "short" })}
              titre={s.titre}
              heure={s.heureDebut + " - " + s.heureFin}
              salle={s.salle}
            />
          ))}
          {prochainesSessions.length === 0 && <p className="dashboard_hint">Aucune session à venir.</p>}
        </div>
      </SectionTableauDeBord>

      <TableauEvenements
        evenements={mesEvenements.slice(0, 3)}
        inscriptions={mesInscriptions}
      />
    </div>
  );
}

function evenementPrixMoyen(evenements) {
  if (!evenements || evenements.length === 0) return 0;
  const total = evenements.reduce((s, e) => s + (Number(e.prix) || 0), 0);
  return Math.round(total / evenements.length);
}

export default TableauDeBord;