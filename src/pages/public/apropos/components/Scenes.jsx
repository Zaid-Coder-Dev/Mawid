import { useState } from "react";
import AppFrame from "./AppFrame";
import { Card, EventCard } from "../../../../components/cards";
import { TextInput, NumberInput, DateInput, Select, Switch, SearchInput } from "../../../../components/inputs";
import { FilterPills } from "../../../../components/navigation";
import { StatusTag, Chip, DateBadge, Avatar } from "../../../../components/tags";
import { PrimaryButton, SecondaryButton } from "../../../../components/buttons";
import { Banner } from "../../../../components/messages";
import { ProgressBar } from "../../../../components/Diagram";
import { categories } from "../../../../data/lists";
import "./Scenes.css";

function carte(evenement, inscrits) {
  return {
    id: evenement.id,
    titre: evenement.titre,
    categorie: evenement.categorie,
    ville: evenement.ville,
    dateDebut: evenement.dateDebut,
    capaciteMax: 1,
    inscrits: inscrits,
    prix: evenement.prix,
    statut: "publie",
  };
}

function nada() {}

export function SceneCreer(props) {
  const p = props.phase;
  const evenement = props.evenement;

  const options = [{ value: "", label: "Choisir une catégorie" }];
  for (let i = 0; i < categories.length; i++) {
    options.push({ value: categories[i].value, label: categories[i].label });
  }

  return (
    <AppFrame role="organisateur" active="Créer un événement" title="Créer un événement" subtitle="Renseignez les informations de votre événement." nom="Salma" initiales="SO">
      <Card>
        <div className="scene_form">
          <div className={p === 1 ? "scene_field scene_field_on" : "scene_field"}>
            <TextInput label="Titre" value={p >= 1 ? evenement.titre : ""} placeholder="Titre de l’événement" onChange={nada} />
          </div>
          <div className={p === 2 ? "scene_field scene_field_on" : "scene_field"}>
            <Select label="Catégorie" options={options} value={p >= 2 ? evenement.categorie : ""} onChange={nada} />
          </div>
          <div className={p === 3 ? "scene_field scene_field_on" : "scene_field"}>
            <DateInput label="Date" value={p >= 3 ? "2026-12-12" : ""} onChange={nada} />
          </div>
          <div className={p === 4 ? "scene_field scene_field_on" : "scene_field"}>
            <TextInput label="Lieu ou adresse" value={p >= 4 ? "ISMO Tétouan, Salle 3" : ""} placeholder="Adresse" onChange={nada} />
          </div>
          <div className={p === 5 ? "scene_field scene_field_on" : "scene_field"}>
            <NumberInput label="Prix (MAD)" value={p >= 5 ? evenement.prix : ""} placeholder="0" onChange={nada} />
          </div>
          <div className={p === 6 ? "scene_field scene_field_on" : "scene_field"}>
            <NumberInput label="Capacité maximale" value={p >= 6 ? 1 : ""} placeholder="0" onChange={nada} />
          </div>
        </div>
        <div className={p === 7 ? "scene_switch scene_field_on" : "scene_switch"}>
          <Switch label="Valider chaque inscription manuellement" checked={p >= 7} onChange={nada} />
        </div>
        <div className="scene_actions">
          <span className={p === 8 ? "scene_press" : ""}>
            <PrimaryButton text="Publier l’événement" />
          </span>
        </div>
      </Card>

      {p >= 9 && (
        <div className="scene_in">
          <Banner tone="info" text="Événement publié. Il apparaît maintenant dans la liste des événements." />
          <div className="scene_single">
            <EventCard event={carte(evenement, 0)} showStatus={true} />
          </div>
        </div>
      )}
    </AppFrame>
  );
}

export function SceneInscrire(props) {
  const p = props.phase;
  const evenement = props.evenement;

  const pills = [{ value: "Tous", label: "Tous" }];
  for (let i = 0; i < categories.length; i++) {
    pills.push(categories[i]);
  }

  const etapes = ["Récapitulatif", "Paiement", "Billet"];
  let indexEtape = 0;
  if (p === 7) {
    indexEtape = 1;
  }
  if (p >= 8) {
    indexEtape = 2;
  }

  return (
    <AppFrame role="participant" active="Événements" title={p >= 5 ? evenement.titre : "Événements"} subtitle={p >= 5 ? evenement.ville + " · 12 déc. · " + evenement.prix + " MAD" : "Trouvez l’événement qui vous ressemble."} nom="Amine" initiales="AB">
      {p < 5 && (
        <div className="scene_stack">
          <Card>
            <div className="scene_search">
              <SearchInput placeholder="Rechercher un événement" value={p >= 1 ? "Atelier" : ""} onChange={nada} />
              <FilterPills items={pills} value={p >= 2 ? "Atelier" : "Tous"} onChange={nada} />
            </div>
          </Card>
          <div className={p >= 3 ? "scene_grid scene_grid_one" : "scene_grid"}>
            <div className={p === 4 ? "scene_press_card" : ""}>
              <EventCard event={carte(evenement, 0)} />
            </div>
            {p < 3 && <EventCard event={props.autres[0]} />}
            {p < 3 && <EventCard event={props.autres[1]} />}
          </div>
        </div>
      )}

      {p >= 5 && (
        <div className="scene_in scene_detail">
          <Card title="À propos">
            <p className="scene_para">Un atelier pratique pour apprendre à structurer une page web avec HTML et CSS.</p>
            <div className="scene_chips">
              <Chip text={evenement.categorie} />
              <Chip text="1 place restante" tone="indigo" />
            </div>
          </Card>
          <Card>
            <div className="scene_price">{evenement.prix + " MAD"}</div>
            <span className={p === 6 ? "scene_press" : ""}>
              <PrimaryButton text="S’inscrire" />
            </span>
          </Card>
        </div>
      )}

      <div className={p >= 6 ? "scene_drawer scene_drawer_open" : "scene_drawer"}>
        <div className="scene_drawer_title">Inscription</div>
        <div className="scene_steps">
          {etapes.map((nom, index) => (
            <span key={nom} className={index === indexEtape ? "scene_step scene_step_on" : "scene_step"}>{nom}</span>
          ))}
        </div>
        {p === 6 && (
          <div className="scene_in scene_lines">
            <div className="scene_line"><span>{evenement.titre}</span><strong>{evenement.prix + " MAD"}</strong></div>
            <div className="scene_line"><span>Date</span><strong>12 déc. · 09:00</strong></div>
          </div>
        )}
        {p === 7 && (
          <div className="scene_in scene_lines">
            <div className="scene_line"><span>Carte bancaire</span><strong>•••• 4242</strong></div>
            <span className="scene_press">
              <PrimaryButton text={"Payer " + evenement.prix + " MAD"} />
            </span>
          </div>
        )}
        {p >= 8 && (
          <div className="scene_in scene_lines">
            <div className="scene_ticket">
              <div className="scene_ticket_ref">RES-0414</div>
              <div className="scene_ticket_title">{evenement.titre}</div>
              <div className="scene_tags">
                <StatusTag status="enattente" />
                <StatusTag status="accepte" />
              </div>
            </div>
          </div>
        )}
      </div>
    </AppFrame>
  );
}

export function SceneValider(props) {
  const p = props.phase;
  const evenement = props.evenement;

  let inscrits = 0;
  if (p >= 2) {
    inscrits = 1;
  }

  return (
    <AppFrame role="organisateur" active="Mes événements" badge={p === 0 ? "Mes événements" : ""} title="Inscriptions" subtitle={evenement.titre} nom="Salma" initiales="SO">
      <Card>
        <div className="scene_head">
          <div className="scene_head_text">{inscrits + " / 1 inscrit"}</div>
          <StatusTag status={inscrits === 1 ? "complet" : "publie"} />
        </div>
        <ProgressBar value={inscrits * 100} />
      </Card>

      <Card>
        <div className="scene_rows">
          <div className="scene_row">
            <Avatar initials="AB" />
            <div className="scene_row_text">
              <strong>Amine B.</strong>
              <span>RES-0414 · paiement de {evenement.prix} MAD reçu</span>
            </div>
            {p < 2 && (
              <div className="scene_row_actions">
                <span className={p === 1 ? "scene_press" : ""}><PrimaryButton text="Accepter" /></span>
                <SecondaryButton text="Refuser" />
              </div>
            )}
            {p >= 2 && <StatusTag status="confirmee" />}
          </div>
          <div className="scene_row">
            <Avatar initials="KM" />
            <div className="scene_row_text">
              <strong>Karim M.</strong>
              <span>RES-0415 · paiement de {evenement.prix} MAD reçu</span>
            </div>
            {p < 4 && (
              <div className="scene_row_actions">
                <PrimaryButton text="Accepter" />
                <span className={p === 3 ? "scene_press" : ""}><SecondaryButton text="Refuser" /></span>
              </div>
            )}
            {p >= 4 && (
              <div className="scene_tags">
                <StatusTag status="refuse" />
                <StatusTag status="rembourse" />
              </div>
            )}
          </div>
        </div>
      </Card>
    </AppFrame>
  );
}

export function SceneResultat(props) {
  const p = props.phase;
  const evenement = props.evenement;

  return (
    <div className="scene_duo">
      <div className="scene_duo_item">
        <div className="scene_duo_label">Côté Amine</div>
        <AppFrame compact={true} role="participant" active="Mes réservations" badge={p === 1 ? "Mes réservations" : ""} title="Mes réservations" subtitle="Vos billets et leur statut." nom="Amine" initiales="AB">
          <div className={p >= 1 ? "scene_ticket_big scene_ticket_ok" : "scene_ticket_big"}>
            <DateBadge day={12} month="déc." />
            <div className="scene_ticket_info">
              <div className="scene_ticket_ref">RES-0414</div>
              <div className="scene_ticket_title">{evenement.titre}</div>
              <div className="scene_tags">
                <StatusTag status={p >= 1 ? "confirmee" : "enattente"} />
                <StatusTag status="accepte" />
              </div>
            </div>
          </div>
          {p >= 1 && <p className="scene_in scene_para">Votre inscription est confirmée. Montrez ce billet à l’entrée.</p>}
        </AppFrame>
      </div>

      <div className="scene_duo_item">
        <div className="scene_duo_label">Côté Karim</div>
        <AppFrame compact={true} role="participant" active="Mes réservations" badge={p === 2 ? "Mes réservations" : ""} title="Mes réservations" subtitle="Vos billets et leur statut." nom="Karim" initiales="KM">
          <div className={p >= 2 ? "scene_ticket_big scene_ticket_no" : "scene_ticket_big"}>
            <DateBadge day={12} month="déc." />
            <div className="scene_ticket_info">
              <div className="scene_ticket_ref">RES-0415</div>
              <div className="scene_ticket_title">{evenement.titre}</div>
              <div className="scene_tags">
                <StatusTag status={p >= 2 ? "refuse" : "enattente"} />
                <StatusTag status={p >= 2 ? "rembourse" : "accepte"} />
              </div>
            </div>
          </div>
          {p >= 2 && <p className="scene_in scene_para">Votre inscription n’a pas été retenue. Votre paiement de {evenement.prix} MAD vous est remboursé.</p>}
        </AppFrame>
      </div>
    </div>
  );
}

export function ScenePresence(props) {
  const p = props.phase;
  const evenement = props.evenement;
  const [choix, setChoix] = useState("");

  let present = choix;
  if (choix === "" && p >= 2) {
    present = "present";
  }

  return (
    <AppFrame role="organisateur" active="Mes événements" title="Participants" subtitle={evenement.titre + " · jour J"} nom="Salma" initiales="SO">
      <Card>
        <div className="scene_head">
          <div className="scene_head_text">1 participant confirmé</div>
          <StatusTag status="encours" />
        </div>
      </Card>

      <Card>
        <div className="scene_rows">
          <div className="scene_row">
            <Avatar initials="AB" />
            <div className="scene_row_text">
              <strong>Amine B.</strong>
              <span>RES-0414 · Confirmée</span>
            </div>
            {present === "" && (
              <div className="scene_row_actions">
                <span className={p === 1 ? "scene_press" : ""}>
                  <PrimaryButton text="Présent" onClick={() => setChoix("present")} />
                </span>
                <SecondaryButton text="Absent" onClick={() => setChoix("absent")} />
              </div>
            )}
            {present === "present" && <Chip text="Présent" tone="indigo" />}
            {present === "absent" && <Chip text="Absent" />}
          </div>
        </div>
      </Card>

      {present !== "" && (
        <div className="scene_in">
          <Banner tone="info" text={present === "present" ? "Présence enregistrée. Amine est noté présent." : "Absence enregistrée. Amine est noté absent."} />
        </div>
      )}
    </AppFrame>
  );
}
