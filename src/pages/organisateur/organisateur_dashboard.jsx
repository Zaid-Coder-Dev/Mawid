import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

// Importation de vos composants (chemins corrigés)
import PageTitle from '../../components/titles';
import { Card, KpiStrip } from '../../components/cards';
import { LineGraph, RateGraph, RankingGraph, BarGraph } from '../../components/Diagram';
import DataTable from '../../components/tables';
import { StatusTag, DateBadge } from '../../components/tags';
import { PrimaryButton } from '../../components/buttons';
import SidebarOrganisateur from '../../layouts/SidebarOrganisateur'; // ← AJOUT

export default function OrganisateurDashboard() {
  const currentUser = useSelector((state) => state.auth.utilisateur);
  const evenements = useSelector((state) => state.evenements.evenements || []);

  // État pour la période sélectionnée : '7j' ou '30j'
  const [periode, setPeriode] = useState('30j');
  const navigate=useNavigate()

  // Données dynamiques selon la période
  const donneesParPeriode = {
    '7j': {
      dataInscriptions: [
        { label: 'Lun', value: 5 },
        { label: 'Mar', value: 12 },
        { label: 'Mer', value: 8 },
        { label: 'Jeu', value: 18 },
        { label: 'Ven', value: 25 },
        { label: 'Sam', value: 30 },
        { label: 'Dim', value: 22 },
      ],
      dataPartenaires: [
        { label: 'Atelier Dev. Web', value: 8 },
        { label: "L'avenir du Web", value: 12 },
        { label: 'Design UI/UX', value: 3 },
      ],
      dataRevenus: [
        { label: 'Lun', value: 120 },
        { label: 'Mar', value: 300 },
        { label: 'Mer', value: 250 },
        { label: 'Jeu', value: 450 },
        { label: 'Ven', value: 600 },
        { label: 'Sam', value: 800 },
        { label: 'Dim', value: 550 },
      ],
      kpis: [
        { label: 'Événements', value: evenements.length || '3', hint: '1 en cours', to: '/organisateur/evenements' },
        { label: 'Participants', value: '85', hint: 'Inscrits cette semaine', to: '/organisateur/participants' },
        { label: 'Revenus', value: '1 250 MAD', hint: 'générés cette semaine', to: '/organisateur/paiements' },
        { label: 'Note moyenne', value: '4,8 / 5', hint: 'sur vos évaluations' },
        { label: 'Prochaine session', value: '20 avril', hint: '14:00 · Atelier UX' },
      ],
      presence: 88,
    },
    '30j': {
      dataInscriptions: [
        { label: 'Mai', value: 20 },
        { label: 'Juin', value: 80 },
        { label: 'Juil', value: 120 },
        { label: 'Août', value: 180 },
        { label: 'Sept', value: 250 },
        { label: 'Oct', value: 335 },
      ],
      dataPartenaires: [
        { label: 'Atelier Dev. Web', value: 38 },
        { label: "L'avenir du Web", value: 67 },
        { label: 'Design UI/UX', value: 15 },
      ],
      dataRevenus: [
        { label: 'S1', value: 800 },
        { label: 'S2', value: 1200 },
        { label: 'S3', value: 1500 },
        { label: 'S4', value: 2200 },
        { label: 'S5', value: 2800 },
      ],
      kpis: [
        { label: 'Événements', value: evenements.length || '12', hint: '3 en cours · 1 en cours', to: '/organisateur/evenements' },
        { label: 'Participants', value: '335', hint: 'Inscrits au total', to: '/organisateur/participants' },
        { label: 'Revenus', value: '6 400 MAD', hint: 'générés', to: '/organisateur/paiements' },
        { label: 'Note moyenne', value: '4,6 / 5', hint: 'sur vos évaluations' },
        { label: 'Prochaine session', value: '20 avril', hint: '14:00 · Atelier UX' },
      ],
      presence: 82,
    },
  };

  const data = donneesParPeriode[periode];

  // --- Prochaines sessions (statiques) ---
  const prochainesSessions = [
    { id: 1, day: '20', month: 'avr', title: 'Atelier UX', sub: '14:00 · Salle 2' },
    { id: 2, day: '21', month: 'avr', title: "Keynote d'ouverture", sub: '09:30 · Amphi A' },
    { id: 3, day: '21', month: 'avr', title: 'Table ronde', sub: '15:00 · Salle 4' },
  ];

  // --- Tableau des événements ---
  const tableColumns = ['ÉVÉNEMENT', 'INSCRIPTIONS', 'PRIX', 'STATUT'];
  const tableRows = evenements.slice(0, 3).map((evt) => {
    const date = new Date(evt.dateDebut);
    const day = date.getDate();
    const month = date.toLocaleDateString('fr-FR', { month: 'short' });
    const percent = Math.min(100, Math.round((evt.inscrits / evt.capaciteMax) * 100));

    return [
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }} key={evt.id}>
        <DateBadge day={day} month={month} size={36} />
        <div>
          <div style={{ fontWeight: 600, fontSize: '14px' }}>{evt.titre}</div>
          <div style={{ fontSize: '12px', color: '#888' }}>
            Par {currentUser?.prenom} {currentUser?.nom}
          </div>
        </div>
      </div>,
      <div key={`ins-${evt.id}`}>
        <div style={{ width: '100px', height: '6px', background: '#eee', borderRadius: '3px', marginBottom: '4px' }}>
          <div style={{ width: `${percent}%`, height: '100%', background: '#4f46e5', borderRadius: '3px' }} />
        </div>
        <span style={{ fontSize: '12px', color: '#888' }}>{evt.inscrits} / {evt.capaciteMax} inscrits</span>
      </div>,
      evt.prix === 0 ? (
        <StatusTag status="gratuit" key={`price-${evt.id}`} />
      ) : (
        <span key={`price-${evt.id}`}>{evt.prix} MAD</span>
      ),
      <StatusTag status={evt.statut || 'publie'} key={`status-${evt.id}`} />,
    ];
  });

  // Style dynamique pour les boutons de période
  const getBoutonStyle = (valeur) => ({
    padding: '6px 14px',
    borderRadius: '6px',
    border: '1px solid #ddd',
    background: periode === valeur ? '#4f46e5' : '#fff',
    color: periode === valeur ? '#fff' : '#333',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 500,
  });

  return (
    <SidebarOrganisateur role="organisateur">
      <div style={{ padding: '24px 32px', maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* Header avec titre et boutons */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
          <PageTitle title="Vue d'ensemble" subtitle="Vos chiffres et vos analyses, en un coup d'œil." />
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button style={getBoutonStyle('7j')} onClick={() => setPeriode('7j')}>
              7 jours
            </button>
            <button style={getBoutonStyle('30j')} onClick={() => setPeriode('30j')}>
              30 jours
            </button>
            <PrimaryButton text="Créer un événement" onClick={() => navigate('/organisateur/evenements/nouveau')} />
          </div>
        </div>

        {/* KPI Strip */}
        <KpiStrip items={data.kpis} />

        {/* Graphiques (Ligne + Donut) */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
          <Card title="Évolution des inscriptions">
            <LineGraph data={data.dataInscriptions} />
          </Card>
          <Card title="Taux de présence">
            <RateGraph value={data.presence} />
          </Card>
        </div>

        {/* Graphiques (Barres + Barres) */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
          <Card title="Participants par événement">
            <RankingGraph data={data.dataPartenaires} />
          </Card>
          <Card title="Revenus par période">
            <BarGraph data={data.dataRevenus} />
          </Card>
        </div>

        {/* Prochaines sessions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: '18px', margin: 0 }}>Prochaines sessions</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
            {prochainesSessions.map((s) => (
              <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', background: '#fff', padding: '16px', borderRadius: '12px', border: '1px solid #eaeaea' }}>
                <DateBadge day={s.day} month={s.month} size={40} />
                <div>
                  <div style={{ fontWeight: 600, fontSize: '14px' }}>{s.title}</div>
                  <div style={{ fontSize: '13px', color: '#888' }}>{s.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mes événements */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: '18px', margin: 0 }}>Mes événements</h2>
            <Link to="/organisateur/evenements" style={{ fontSize: '14px', color: '#4f46e5', textDecoration: 'none', fontWeight: 500 }}>
              Voir tout →
            </Link>
          </div>
          <DataTable columns={tableColumns} rows={tableRows} />
        </div>

      </div>
    </SidebarOrganisateur>
  );
}