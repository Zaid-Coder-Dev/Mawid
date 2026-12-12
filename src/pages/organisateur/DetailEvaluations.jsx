import React, { useState } from 'react';
import { useSelector } from 'react-redux';

export default function DetailEvaluations({ eventId }) {
  const allEvaluations = useSelector((state) => state.evenements.evaluations || []);
  const allUtilisateurs = useSelector((state) => state.evenements.utilisateurs || []);

  // 1. Filtrer et joindre les données (Evaluations + Utilisateurs)
  const evaluations = allEvaluations
    .filter(e => Number(e.evenementId) === Number(eventId))
    .map(evaluation => {
      const userId = evaluation.utilisateurId || evaluation.participantId || evaluation.userId;
      const user = allUtilisateurs.find(u => String(u.id) === String(userId));
      return {
        ...evaluation,
        prenom: user?.prenom || 'Inconnu',
        nom: user?.nom || '',
      };
    });

  // 2. Calcul des statistiques dynamiques
  const totalAvis = evaluations.length;
  const noteMoyenne = totalAvis > 0 
    ? (evaluations.reduce((acc, curr) => acc + (curr.note || 0), 0) / totalAvis).toFixed(1) 
    : '0.0';

  // Calcul de la répartition par étoiles
  const repartition = [5, 4, 3, 2, 1].map(etoiles => ({
    etoiles,
    count: evaluations.filter(e => Math.round(e.note) === etoiles).length
  }));

  const [activeFilter, setActiveFilter] = useState('Tous');

  // Filtrage des commentaires
  const evaluationsFiltrees = evaluations.filter(e => {
    if (activeFilter === 'Tous') return true;
    if (activeFilter === '5 étoiles') return Math.round(e.note) === 5;
    if (activeFilter === '4 et moins') return Math.round(e.note) <= 4;
    return true;
  });

  // Composant pour les étoiles
  const Stars = ({ count }) => {
    return (
      <span style={{ color: '#f59e0b', fontSize: '14px', letterSpacing: '2px' }}>
        {'★'.repeat(count)}{'☆'.repeat(5 - count)}
      </span>
    );
  };

  // Composant Avatar
  const AvatarInitiales = ({ prenom, nom }) => {
    const initiales = `${prenom?.[0] || ''}${nom?.[0] || ''}`.toUpperCase();
    return (
      <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#e0e7ff', color: '#4f46e5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 'bold' }}>
        {initiales}
      </div>
    );
  };

  // Fonction pour formater la date
  const formatDate = (dateString) => {
    if (!dateString) return "Récemment";
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return "Aujourd'hui";
    if (diffDays === 1) return "Hier";
    return `Il y a ${diffDays}j`;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* KPI Strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', background: '#fff', padding: '20px', borderRadius: '16px', border: '1px solid #eaeaea' }}>
        <div>
          <div style={{ fontSize: '13px', color: '#888', marginBottom: '4px' }}>Note moyenne</div>
          <div style={{ fontSize: '28px', fontWeight: 'bold' }}>{noteMoyenne} / 5</div>
          <div style={{ fontSize: '12px', color: '#888' }}>sur {totalAvis} avis</div>
        </div>
        <div style={{ borderLeft: '1px solid #eaeaea', paddingLeft: '16px' }}>
          <div style={{ fontSize: '13px', color: '#888', marginBottom: '4px' }}>Taux de réponse</div>
          <div style={{ fontSize: '28px', fontWeight: 'bold' }}>
            {totalAvis > 0 ? Math.round((totalAvis / 30) * 100) : 0} %
          </div>
          <div style={{ fontSize: '12px', color: '#888' }}>{totalAvis} sur 30 présents</div>
        </div>
        <div style={{ borderLeft: '1px solid #eaeaea', paddingLeft: '16px' }}>
          <div style={{ fontSize: '13px', color: '#888', marginBottom: '4px' }}>Recommandent</div>
          <div style={{ fontSize: '28px', fontWeight: 'bold' }}>
            {totalAvis > 0 ? Math.round((evaluations.filter(e => e.note >= 4).length / totalAvis) * 100) : 0} %
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2.5fr', gap: '24px', alignItems: 'flex-start' }}>
        
        {/* Colonne de gauche : Répartition */}
        <div style={{ background: '#fff', padding: '24px', borderRadius: '16px', border: '1px solid #eaeaea' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 600, margin: '0 0 20px 0' }}>Répartition des notes</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {repartition.map(item => (
              <div key={item.etoiles} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13px' }}>
                <span style={{ width: '50px', color: '#666' }}>{item.etoiles} étoiles</span>
                <div style={{ flex: 1, height: '8px', background: '#eaeaea', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ 
                    width: `${totalAvis > 0 ? (item.count / totalAvis) * 100 : 0}%`, 
                    height: '100%', 
                    background: '#4f46e5',
                    borderRadius: '4px'
                  }} />
                </div>
                <span style={{ width: '20px', textAlign: 'right', color: '#888' }}>{item.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Colonne de droite : Commentaires */}
        <div style={{ background: '#fff', borderRadius: '16px', border: '1px solid #eaeaea', overflow: 'hidden' }}>
          
          {/* Header Filtres */}
          <div style={{ padding: '16px 24px', borderBottom: '1px solid #eaeaea', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 600, margin: 0 }}>Commentaires</h3>
            <div style={{ display: 'flex', gap: '8px' }}>
              {['Tous', '5 étoiles', '4 et moins'].map(f => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  style={{
                    padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 500, cursor: 'pointer',
                    border: 'none',
                    background: activeFilter === f ? '#1e1b4b' : '#f3f4f6',
                    color: activeFilter === f ? '#fff' : '#666'
                  }}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Liste des commentaires */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {evaluationsFiltrees.length > 0 ? evaluationsFiltrees.map((e, index) => (
              <div key={e.id} style={{ padding: '20px 24px', borderBottom: index !== evaluationsFiltrees.length - 1 ? '1px solid #f0f0f0' : 'none', display: 'flex', gap: '16px' }}>
                <AvatarInitiales prenom={e.prenom} nom={e.nom} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
                    <div style={{ fontWeight: 600, fontSize: '14px' }}>{e.prenom} {e.nom}</div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                      <Stars count={Math.round(e.note || 0)} />
                      <span style={{ fontSize: '11px', color: '#888', marginTop: '4px' }}>{formatDate(e.date)}</span>
                    </div>
                  </div>
                  <div style={{ fontSize: '13px', color: '#444', lineHeight: 1.5 }}>
                    {e.commentaire || "Aucun commentaire laissé."}
                  </div>
                </div>
              </div>
            )) : (
              <div style={{ padding: '40px', textAlign: 'center', color: '#888', fontSize: '14px' }}>
                Aucun avis pour le moment.
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}