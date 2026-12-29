import { useState } from 'react';
import AppShell from '../layouts/AppShell';
import PageTitle from '../components/titles';
import DataTable from '../components/tables';
import DescriptionList from '../components/descriptions';
import { PrimaryButton, SecondaryButton, DangerButton, IconButton } from '../components/buttons';
import { TextInput, NumberInput, EmailInput, PasswordInput, DateInput, TimeInput, SearchInput, TextArea, Select, Checkbox, Radio, Switch, FileInput, Segmented } from '../components/inputs';
import { StatusTag, Chip, Avatar, DateBadge } from '../components/tags';
import { Banner, EmptyState, Toast } from '../components/messages';
import { Popup, Drawer } from '../components/popups';
import { ProgressBar, LineGraph, BarGraph, RankingGraph, DonutGraph, RateGraph } from '../components/Diagram';
import { Loader } from '../components/loader';
import { Card, EventCard, KpiStrip } from '../components/cards';
import { FilterPills, Pagination, Tabs } from '../components/navigation';
import { ListRow } from '../components/rows';
import { RegistrationBar, TicketCard } from '../components/inscription';
import { useSelector } from 'react-redux';
import './ComponentsTest.css';

const groupes = ['buttons', 'inputs', 'tags', 'messages', 'popups', 'Diagram', 'loader', 'cards', 'navigation', 'descriptions', 'tables', 'titles'];

const options = [{ value: 'a', label: 'Cartes' }, { value: 'b', label: 'Calendrier' }];
const donnees = [{ label: 'Mai', value: 40 }, { label: 'Juin', value: 90 }, { label: 'Juil.', value: 160 }];

function Code(props) {
  const parts = [];
  let type = 'plain';
  let quote = false;
  let depth = 0;

  for (let i = 0; i < props.text.length; i++) {
    const letter = props.text[i];
    let color = 'plain';

    if (quote || depth > 0) {
      color = 'value';
      if (letter === '"' && depth === 0) quote = false;
      if (letter === '{') depth++;
      if (letter === '}') depth--;
    } else if (letter === '"') {
      quote = true;
      color = 'value';
    } else if (letter === '{') {
      depth = 1;
      color = 'value';
    } else if (letter === '<') {
      type = 'tag';
    } else if (letter === ' ') {
      type = 'attr';
    } else if (letter === '>') {
      type = 'plain';
    } else if (letter !== '/' && letter !== '=') {
      color = type;
    }

    parts.push(<span key={i} className={'code_' + color}>{letter}</span>);
  }

  return <code className="test_code">{parts}</code>;
}

function Demo(props) {
  return (
    <Card title={props.name}>
      <div className="test_demo">{props.children}</div>
      <Code text={props.code} />
    </Card>
  );
}

export default function ComponentsTest() {
  const [groupe, setGroupe] = useState('buttons');
  const [choix, setChoix] = useState('a');
  const [page, setPage] = useState(1);
  const [popup, setPopup] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [toast, setToast] = useState(false);
  const evenements = useSelector((state) => state.evenements);

  const items = [];
  for (let i = 0; i < groupes.length; i++) {
    items.push({ value: groupes[i], label: groupes[i] });
  }

  return (
    <AppShell>
      <PageTitle title="Composants" subtitle="Choisissez un fichier de src/components." />
      <div className="test_layout">
        <nav className="test_nav">
          <FilterPills items={items} value={groupe} onChange={setGroupe} />
        </nav>

        <div className="test_list">
          {groupe === 'buttons' && (
            <>
              <Demo name="PrimaryButton, SecondaryButton, DangerButton" code={'<PrimaryButton text="Créer" onClick={creer} />'}>
                <PrimaryButton text="Créer" />
                <SecondaryButton text="Annuler" />
                <DangerButton text="Supprimer" />
              </Demo>
              <Demo name="IconButton" code={'<IconButton icon="→" label="Rechercher" onClick={chercher} />'}>
                <IconButton icon="→" label="Rechercher" />
              </Demo>
            </>
          )}

          {groupe === 'inputs' && (
            <>
              <Demo name="Champs de texte" code={'<TextInput label="Titre" placeholder="..." value={titre} onChange={changer} />'}>
                <TextInput label="TextInput" />
                <NumberInput label="NumberInput" />
                <EmailInput label="EmailInput" />
                <PasswordInput label="PasswordInput" />
                <DateInput label="DateInput" />
                <TimeInput label="TimeInput" />
                <TextArea label="TextArea" />
                <SearchInput placeholder="SearchInput" />
                <FileInput label="FileInput" />
              </Demo>
              <Demo name="Select" code={'<Select label="Vue" options={options} value={choix} onChange={changer} />'}>
                <Select label="Vue" options={options} value={choix} onChange={(e) => setChoix(e.target.value)} />
              </Demo>
              <Demo name="Checkbox, Radio, Switch" code={'<Checkbox label="Gratuit" checked={gratuit} onChange={changer} />'}>
                <Checkbox label="Checkbox" />
                <Radio label="Radio" name="demo" />
                <Switch label="Switch" />
              </Demo>
              <Demo name="Segmented" code={'<Segmented options={options} value={choix} onChange={setChoix} />'}>
                <Segmented options={options} value={choix} onChange={setChoix} />
              </Demo>
            </>
          )}

          {groupe === 'tags' && (
            <>
              <Demo name="StatusTag" code={'<StatusTag status="publie" />'}>
                <StatusTag status="publie" />
                <StatusTag status="enattente" />
                <StatusTag status="annule" />
              </Demo>
              <Demo name="Chip, Avatar, DateBadge" code={'<Chip text="Atelier" />  <Avatar initials="AB" />  <DateBadge day="12" month="déc." />'}>
                <Chip text="Atelier" />
                <Avatar initials="AB" />
                <DateBadge day="12" month="déc." />
              </Demo>
            </>
          )}

          {groupe === 'messages' && (
            <>
              <Demo name="Banner" code={'<Banner tone="error" text="..." />'}>
                <Banner tone="error" text="E-mail ou mot de passe incorrect." />
              </Demo>
              <Demo name="EmptyState" code={'<EmptyState title="..." text="..." />'}>
                <EmptyState title="Aucune réservation" text="Vos réservations apparaîtront ici." />
              </Demo>
              <Demo name="Toast" code={'<Toast message={message} onClose={fermer} />'}>
                <SecondaryButton text="Afficher le Toast" onClick={() => setToast(true)} />
                {toast && <Toast message="Événement créé avec succès" onClose={() => setToast(false)} />}
              </Demo>
            </>
          )}

          {groupe === 'popups' && (
            <>
              <Demo name="Popup" code={'<Popup title="..." body="..." confirmLabel="Retirer" onCancel={fermer} onConfirm={retirer} />'}>
                <SecondaryButton text="Ouvrir le Popup" onClick={() => setPopup(true)} />
                {popup && <Popup title="Retirer ce participant ?" body="Sa réservation sera annulée." confirmLabel="Retirer" onCancel={() => setPopup(false)} onConfirm={() => setPopup(false)} />}
              </Demo>
              <Demo name="Drawer" code={'<Drawer title="..." onClose={fermer}>contenu</Drawer>'}>
                <SecondaryButton text="Ouvrir le Drawer" onClick={() => setDrawer(true)} />
                {drawer && <Drawer title="Mon billet" onClose={() => setDrawer(false)}>Contenu</Drawer>}
              </Demo>
            </>
          )}

          {groupe === 'Diagram' && (
            <>
              <Demo name="LineGraph" code={'<LineGraph data={[{ label: "Mai", value: 40 }]} />'}><LineGraph data={donnees} /></Demo>
              <Demo name="BarGraph" code={'<BarGraph data={donnees} />'}><BarGraph data={donnees} /></Demo>
              <Demo name="RankingGraph" code={'<RankingGraph data={donnees} />'}><RankingGraph data={donnees} /></Demo>
              <Demo name="DonutGraph" code={'<DonutGraph data={donnees} />'}><DonutGraph data={donnees} /></Demo>
              <Demo name="RateGraph" code={'<RateGraph value={82} />'}><RateGraph value={82} /></Demo>
              <Demo name="ProgressBar" code={'<ProgressBar value={60} />'}><div className="test_full"><ProgressBar value={60} /></div></Demo>
            </>
          )}

          {groupe === 'loader' && (
            <Demo name="Loader" code={'<Loader size={56} />'}><Loader /></Demo>
          )}

          {groupe === 'cards' && (
            <>
              <Demo name="KpiStrip" code={'<KpiStrip items={[{ label: "Confirmées", value: 38, hint: "inscriptions", to: "/test" }]} />'}>
                <div className="test_full">
                  <KpiStrip items={[{ label: 'Confirmées', value: '5 112', hint: 'inscriptions', to: '/test' }, { label: 'En attente', value: 38, hint: 'paiement à régler' }]} />
                </div>
              </Demo>
              <Demo name="Card" code={'<Card title="...">contenu</Card>'}>Cette boîte est un Card.</Demo>
              <Demo name="EventCard" code={'<EventCard event={evenement} />'}>
                <EventCard event={evenements[0]} />
              </Demo>
            </>
          )}

          {groupe === 'navigation' && (
            <>
              <Demo name="Tabs" code={'<Tabs items={[{ value: "a", label: "Paiements", count: 99 }]} value={onglet} onChange={setOnglet} />'}>
                <div className="test_full">
                  <Tabs items={[{ value: 'a', label: 'Inscriptions', count: 5902 }, { value: 'b', label: 'Paiements' }]} value={choix} onChange={setChoix} />
                </div>
              </Demo>
              <Demo name="FilterPills" code={'<FilterPills items={items} value={filtre} onChange={setFiltre} />'}>
                <FilterPills items={options} value={choix} onChange={setChoix} />
              </Demo>
              <Demo name="Pagination" code={'<Pagination total={27} perPage={9} page={page} onPageChange={setPage} />'}>
                <Pagination total={27} perPage={9} page={page} onPageChange={setPage} />
              </Demo>
            </>
          )}

          {groupe === 'descriptions' && (
            <Demo name="DescriptionList" code={'<DescriptionList items={[{ label: "Ville", value: "Tétouan" }]} />'}>
              <DescriptionList items={[{ label: 'Ville', value: 'Tétouan' }, { label: 'Prix', value: '100 MAD' }]} />
            </Demo>
          )}

          {groupe === 'tables' && (
            <Demo name="DataTable" code={'<DataTable columns={["Nom", "Ville"]} rows={[["Amine", "Tétouan"]]} />'}>
              <DataTable columns={['Nom', 'Ville']} rows={[['Amine', 'Tétouan'], ['Sara', 'Rabat']]} />
            </Demo>
          )}

          {groupe === 'cards' && (
            <>
              <Demo name="ListRow" code={'<ListRow leading={...} title="..." meta="..." trailing={...} />'}>
                <ListRow title="Atelier Développement Web" meta="Tétouan · RES-0412" trailing="100 MAD" />
              </Demo>
              <Demo name="RegistrationBar" code={'<RegistrationBar state="defaut" ... />'}>
                <RegistrationBar state="defaut" date="12 – 15 avril 2025" lieu="Rabat" prises={120} capacite={200} prix={50} />
              </Demo>
              <Demo name="TicketCard" code={'<TicketCard ticket={...} state="confirmee" />'}>
                <TicketCard state="confirmee" ticket={{ categorie: 'Atelier', titre: 'Atelier Développement Web', date: '12 octobre 2025', lieu: 'ISMO Tétouan', participant: 'Amine Berrada', numero: 'RES-0412' }} />
              </Demo>
            </>
          )}

          {groupe === 'titles' && (
            <Demo name="PageTitle" code={'<PageTitle title="..." subtitle="..." backTo={{ text: "Retour", to: "/" }} />'}>
              <PageTitle title="Mes événements" subtitle="3 événements" backTo={{ text: 'Retour', to: '/' }} />
            </Demo>
          )}
        </div>
      </div>
    </AppShell>
  );
}