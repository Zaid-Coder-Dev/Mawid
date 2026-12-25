import { useState, useRef, useEffect } from "react";
import { Segmented } from "../../../components/inputs";
import { StatusTag } from "../../../components/tags";
import { EmptyState } from "../../../components/messages";
import "./CalendarGrid.css";

/* ---------------------------------------------------------
   Hook : indicateurs de scroll (dégradés gauche/droite)
   --------------------------------------------------------- */
function useScrollIndicators() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    function update() {
      const scrolled = el.scrollLeft > 4;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
      el.dataset.scrolled = scrolled ? "true" : "false";
      el.dataset.atEnd = atEnd ? "true" : "false";
    }

    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return ref;
}

/* ---------------------------------------------------------
   Composant principal
   --------------------------------------------------------- */
function CalendarGrid(props) {
  const [dateCourante, setDateCourante] = useState(new Date(2025, 9, 14));
  const moisRef = useScrollIndicators();
  const semaineRef = useScrollIndicators();

  const aujourdhuiDate = new Date();
  const estAujourdhui = (d) =>
    d.toDateString() === aujourdhuiDate.toDateString();

  function precedent() {
    const d = new Date(dateCourante);
    if (props.sousVue === "mois") d.setMonth(d.getMonth() - 1);
    if (props.sousVue === "semaine") d.setDate(d.getDate() - 7);
    if (props.sousVue === "jour") d.setDate(d.getDate() - 1);
    setDateCourante(d);
  }

  function suivant() {
    const d = new Date(dateCourante);
    if (props.sousVue === "mois") d.setMonth(d.getMonth() + 1);
    if (props.sousVue === "semaine") d.setDate(d.getDate() + 7);
    if (props.sousVue === "jour") d.setDate(d.getDate() + 1);
    setDateCourante(d);
  }

  function aujourdhui() {
    setDateCourante(new Date());
  }

  function evenementsDuJour(date) {
    return props.events.filter(
      (e) =>
        e.dateDebut &&
        new Date(e.dateDebut).toDateString() === date.toDateString()
    );
  }

  const moisNoms = [
    "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
    "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre",
  ];

  const joursNoms = ["LUN", "MAR", "MER", "JEU", "VEN", "SAM", "DIM"];

  const evenementsDuMois = props.events.filter((e) => {
    if (!e.dateDebut) return false;
    const d = new Date(e.dateDebut);
    return (
      d.getMonth() === dateCourante.getMonth() &&
      d.getFullYear() === dateCourante.getFullYear()
    );
  });

  return (
    <div className="calendar_grid_2">
      <div className="calendar_main">
        <div className="calendar_top">
          <div className="calendar_top_left">
            <h2 className="calendar_titre">
              {props.sousVue === "mois" &&
                moisNoms[dateCourante.getMonth()] + " " + dateCourante.getFullYear()}
              {props.sousVue === "semaine" &&
                "Semaine du " + dateCourante.toLocaleDateString("fr-FR")}
              {props.sousVue === "jour" &&
                dateCourante.toLocaleDateString("fr-FR", {
                  weekday: "long", day: "numeric", month: "long", year: "numeric",
                })}
            </h2>

            {/* Date d'aujourd'hui */}
            <div className="calendar_today_info">
              <span className="calendar_today_label">Aujourd'hui :</span>
              <span className="calendar_today_date">
                {aujourdhuiDate.toLocaleDateString("fr-FR", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            </div>

            <Segmented
              options={[
                { value: "mois", label: "Mois" },
                { value: "semaine", label: "Semaine" },
                { value: "jour", label: "Jour" },
              ]}
              value={props.sousVue}
              onChange={props.onChangeSousVue}
            />
          </div>
          <div className="calendar_nav">
            <button className="calendar_nav_btn" onClick={precedent}>←</button>
            <button className="calendar_nav_today" onClick={aujourdhui}>Aujourd'hui</button>
            <button className="calendar_nav_btn" onClick={suivant}>→</button>
          </div>
        </div>

        {props.sousVue === "mois" && (
          <div className="calendar_mois_wrapper" ref={moisRef}>
            <div className="calendar_mois">
              {joursNoms.map((j, i) => (
                <div
                  className={
                    "calendar_jour_head" +
                    (i >= 5 ? " calendar_jour_head_weekend" : "")
                  }
                  key={j}
                >
                  {j}
                </div>
              ))}
              {joursMois(dateCourante).map((d, idx) => {
                const col = idx % 7;
                const today = estAujourdhui(d);
                return (
                  <div
                    className={
                      "calendar_cell" +
                      (d.getMonth() === dateCourante.getMonth() ? "" : " calendar_cell_off") +
                      (col >= 5 ? " calendar_cell_weekend" : "") +
                      (today ? " calendar_cell_today" : "")
                    }
                    key={idx}
                  >
                    <span className="calendar_num">{d.getDate()}</span>
                    {evenementsDuJour(d).slice(0, 2).map((e) => (
                      <div
                        className="calendar_event"
                        key={e.id}
                        onClick={() => props.onNavigate(e.id)}
                      >
                        {e.titre}
                      </div>
                    ))}
                    {evenementsDuJour(d).length > 2 && (
                      <span className="calendar_plus">
                        +{evenementsDuJour(d).length - 2} autres
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {props.sousVue === "semaine" && (
          <div className="calendar_semaine_wrapper" ref={semaineRef}>
            <div className="calendar_semaine">
              {joursSemaine(dateCourante).map((d, idx) => {
                const today = estAujourdhui(d);
                return (
                  <div
                    className={
                      "calendar_semaine_col" +
                      (idx >= 5 ? " calendar_semaine_col_weekend" : "") +
                      (today ? " calendar_semaine_col_today" : "")
                    }
                    key={idx}
                  >
                    <div className="calendar_semaine_head">
                      {joursNoms[idx]} {d.getDate()}
                      {today && (
                        <span className="calendar_today_badge">Aujourd'hui</span>
                      )}
                    </div>
                    {evenementsDuJour(d).length === 0 ? (
                      <div className="calendar_vide">Aucun événement</div>
                    ) : (
                      evenementsDuJour(d).map((e) => (
                        <div
                          className="calendar_event_card"
                          key={e.id}
                          onClick={() => props.onNavigate(e.id)}
                        >
                          <div className="calendar_event_cat">{e.categorie}</div>
                          <div className="calendar_event_titre">{e.titre}</div>
                          <div className="calendar_event_meta">{e.ville}</div>
                          <StatusTag status={e.statut} />
                          <div className="calendar_event_meta">
                            {e.inscrits} / {e.capaciteMax} inscrits
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {props.sousVue === "jour" && (
          <div className="calendar_jour">
            {evenementsDuJour(dateCourante).length === 0 ? (
              <EmptyState
                title="Aucun événement"
                text="Aucun événement pour cette journée."
              />
            ) : (
              evenementsDuJour(dateCourante).map((e) => (
                <div
                  className="calendar_event_card"
                  key={e.id}
                  onClick={() => props.onNavigate(e.id)}
                >
                  <div className="calendar_event_cat">{e.categorie}</div>
                  <div className="calendar_event_titre">{e.titre}</div>
                  <div className="calendar_event_meta">
                    {e.ville} · {e.adresse}
                  </div>
                  <StatusTag status={e.statut} />
                  <div className="calendar_event_meta">
                    {e.inscrits} / {e.capaciteMax} inscrits
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      <div className="calendar_side">
        <h3 className="calendar_side_titre">Ce mois-ci</h3>
        {evenementsDuMois.length === 0 ? (
          <div className="calendar_side_vide">Aucun événement ce mois-ci.</div>
        ) : (
          evenementsDuMois.map((e) => (
            <div
              className="calendar_side_item"
              key={e.id}
              onClick={() => props.onNavigate(e.id)}
            >
              <div className="calendar_side_date">
                {new Date(e.dateDebut).toLocaleDateString("fr-FR", {
                  day: "numeric",
                  month: "long",
                })}
              </div>
              <div className="calendar_side_nom">{e.titre}</div>
              <StatusTag status={e.statut} />
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   Utilitaires
   --------------------------------------------------------- */
function joursMois(dateCourante) {
  const annee = dateCourante.getFullYear();
  const mois = dateCourante.getMonth();
  const premier = new Date(annee, mois, 1);
  const decalage = (premier.getDay() + 6) % 7;
  const nbJours = new Date(annee, mois + 1, 0).getDate();
  const jours = [];
  for (let i = 0; i < decalage; i++) {
    jours.push(new Date(annee, mois, 1 - decalage + i));
  }
  for (let j = 1; j <= nbJours; j++) {
    jours.push(new Date(annee, mois, j));
  }
  while (jours.length < 42) {
    jours.push(new Date(annee, mois + 1, jours.length - decalage - nbJours + 1));
  }
  return jours;
}

function joursSemaine(dateCourante) {
  const jour = dateCourante.getDay();
  const distance = (jour + 6) % 7;
  const debut = new Date(dateCourante);
  debut.setDate(dateCourante.getDate() - distance);
  const jours = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(debut);
    d.setDate(debut.getDate() + i);
    jours.push(d);
  }
  return jours;
}

export default CalendarGrid;