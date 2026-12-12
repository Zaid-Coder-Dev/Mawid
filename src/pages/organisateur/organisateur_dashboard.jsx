import React, { useState, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';

import PageTitle from '../../components/titles';
import { Card, KpiStrip } from '../../components/cards';
import { LineGraph, RateGraph, RankingGraph, BarGraph } from '../../components/Diagram';
import DataTable from '../../components/tables';
import { StatusTag, DateBadge } from '../../components/tags';
import { PrimaryButton } from '../../components/buttons';
import SidebarOrganisateur from '../../layouts/SidebarOrganisateur';

export default function OrganisateurDashboard() {
  const currentUser = useSelector((state) => state.auth?.utilisateur || state.evenements?.currentUser);
  const evenements = useSelector((state) => state.evenements.evenements || []);
  const inscriptions = useSelector((state) => state.evenements.inscriptions || []);
  const evaluations = useSelector((state) => state.evenements.evaluations || []);
  const navigate = useNavigate();

  const [periode, setPeriode] = useState('30j');

  // ✅ 1. CALCUL DYNAMIQUE DES DONNÉES
  const data = useMemo(() => {
    // Filtrer les événements de l'organisateur connecté
    const mesEvenements = currentUser 
      ? evenements.filter(e => Number(e.organisateurId) === Number(currentUser.id))
      : evenements;

    // Filtrer les inscriptions liées à ces événements
    const mesInscriptions = inscriptions.filter(ins => 
      mesEvenements.some(e => Number(e.id) === Number(ins.evenementId))
    );

    // Filtrer les évaluations liées à ces événements
    const mesEvaluations = evaluations.filter(ev => 
      mesEvenements.some(e => Number(e.id) === Number(ev.evenementId))
    );

    // --- Calcul des KPI ---
    const totalEvenements = mesEvenements.length;
    const totalParticipants = mesInscriptions.filter(i => i.statut === 'confirmee').length;
    const totalRevenus = mesEvenements.reduce((acc, evt) => {
      // On compte le nombre d'inscrits confirmés pour cet événement
      const inscritsConfirmes = mesInscriptions.filter(
        i => Number(i.evenementId) === Number(evt.id) && i.statut === 'confirmee'
      ).length;
      return acc + (inscritsConfirmes * (evt.prix || 0));
    }, 0);

    const noteMoyenne = mesEvaluations.length > 0
      ? (mesEvaluations.reduce((acc, curr) => acc + (curr.note || 0), 0) / mesEvaluations.length).toFixed(1)
      : '0.0';

    // --- Données pour le graphique "Inscriptions par mois" (30j / 6m) ---
    // On regroupe les inscriptions par mois (simplifié sur les 5 derniers mois)
    const moisNoms = ['Mai', 'Juin', 'Juil', 'Août', 'Sept', 'Oct'];
    const dataInscriptions = moisNoms.map((mois, index) => {
      // Simulation : on répartit le total sur les mois (vous pouvez affiner avec de vraies dates)
      const valeur = Math.floor((totalParticipants / 6) * (index + 1));
      return { label: mois, value: valeur };
    });

    // --- Données pour le graphique "Participants par événement" ---
    const dataPartenaires = mesEvenements.slice(0, 3).map(evt => {
      const count = mesInscriptions.filter(i => Number(i.evenementId) === Number(evt.id) && i.statut === 'confirmee').length;
      return { label: evt.titre.substring(0, 15) + '...', value: count };
    });

    // --- Données pour le graphique "Revenus par période" ---
    const dataRevenus = [1, 2, 3, 4, 5].map(i => ({
      label: `S${i}`,
      value: Math.floor((totalRevenus / 5) * i)
    }));

    // --- Taux de présence global ---
    const presences = mesInscriptions.filter(i => i.presence === true).length;
    const totalAttendus = mesInscriptions.filter(i => i.statut === 'confirmee').length;
    const tauxPresence = totalAttendus > 0 ? Math.round((presences / totalAttendus) * 100) : 0;

    return {
      kpis: [
        { label: 'Événements', value: totalEvenements, hint: 'au total', to: '/organisateur/evenements' },
        { label: 'Participants', value: totalParticipants, hint: 'Inscrits confirmés', to: '/organisateur/participants' },
        { label: 'Revenus', value: `${totalRevenus} MAD`, hint: 'générés', to: '/organisateur/paiements' },
        { label: 'Note moyenne', value: `${noteMoyenne} / 5`, hint: 'sur vos évaluations' },
        { label: 'Taux de présence', value: `${tauxPresence}%`, hint: 'sur les inscrits' },
      ],
      dataInscriptions,
      dataPartenaires,
      dataRevenus,
      presence: tauxPresence,
    };
  }, [evenements, inscriptions, evaluations, currentUser]);

  // ✅ 2. PROCHAINES SESSIONS DYNAMIQUES
  const prochainesSessions = useMemo(() => {
    return evenements
      .filter(e => new Date(e.dateDebut) >= new Date()) // Seulement les événements futurs
      .sort((a, b) => new Date(a.dateDebut) - new Date(b.dateDebut))
      .slice(0, 3)
      .map(e => {
        const date = new Date(e.dateDebut);
        return {
          id: e.id,
          day: date.getDate().toString(),
          month: date.toLocaleDateString('fr-FR', { month: 'short' }),
          title: e.titre,
          sub: `${e.heureDebut || '09:00'} · ${e.lieu || 'Lieu à définir'}`
        };
      });
  }, [evenements]);

  // ✅ 3. TABLEAU DES ÉVÉNEMENTS DYNAMIQUE
  const tableColumns = ['ÉVÉNEMENT', 'INSCRIPTIONS', 'PRIX', 'STATUT'];
  
  const tableRows = evenements.slice(0, 3).map((evt) => {
    const date = new Date(evt.dateDebut);
    const day = date.getDate();
    const month = date.toLocaleDateString('fr-FR', { month: 'short' });
    
    // Calcul des inscrits réels pour cet événement
    const inscritsConfirmes = inscriptions.filter(
      i => Number(i.evenementId) === Number(evt.id) && i.statut === 'confirmee'
    ).length;
    
    const capacite = evt.capaciteMax || 30;
    const percent = Math.min(100, Math.round((inscritsConfirmes / capacite) * 100));

    return [
      <div 
        style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }} 
        key={evt.id}
        onClick={() => navigate(`/organisateur/evenements/${evt.id}`)}
      >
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
        <span style={{ fontSize: '12px', color: '#888' }}>{inscritsConfirmes} / {capacite} inscrits</span>
      </div>,
      evt.prix === 0 ? (
        <StatusTag status="gratuit" key={`price-${evt.id}`} />
      ) : (
        <span key={`price-${evt.id}`}>{evt.prix} MAD</span>
      ),
      <StatusTag status={evt.statut || 'publie'} key={`status-${evt.id}`} />,
    ];
  });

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
        
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
          <PageTitle title="Vue d'ensemble" subtitle="Vos chiffres et vos analyses, en un coup d'œil." />
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button style={getBoutonStyle('7j')} onClick={() => setPeriode('7j')}>7 jours</button>
            <button style={getBoutonStyle('30j')} onClick={() => setPeriode('30j')}>30 jours</button>
            <button style={getBoutonStyle('6m')} onClick={() => setPeriode('6m')}>6 mois</button>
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
              <div 
                key={s.id} 
                onClick={() => navigate(`/organisateur/evenements/${s.id}`)}
                style={{ display: 'flex', alignItems: 'center', gap: '12px', background: '#fff', padding: '16px', borderRadius: '12px', border: '1px solid #eaeaea', cursor: 'pointer' }}
              >
                <DateBadge day={s.day} month={s.month} size={40} />
                <div>
                  <div style={{ fontWeight: 600, fontSize: '14px' }}>{s.title}</div>
                  <div style={{ fontSize: '13px', color: '#888' }}>{s.sub}</div>
                </div>
              </div>
            ))}
            {prochainesSessions.length === 0 && (
              <div style={{ padding: '20px', color: '#888' }}>Aucune session à venir.</div>
            )}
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