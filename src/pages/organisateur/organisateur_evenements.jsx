import React, { useState, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';

import SidebarOrganisateur from '../../layouts/SidebarOrganisateur';
import PageTitle from '../../components/titles';
import { EventCard } from '../../components/cards';
import { StatusTag } from '../../components/tags';
import { PrimaryButton, SecondaryButton } from '../../components/buttons';
import { Segmented } from '../../components/inputs';

export default function OrganisateurEvenements() {
  const navigate = useNavigate();
  const evenements = useSelector((state) => state.evenements.evenements || []);
  const currentUser = useSelector((state) => state.auth.utilisateur);

  // Filtrage par organisateur
  const mesEvenements = currentUser 
    ? evenements.filter(e => e.organisateurId === currentUser.id || !e.organisateurId) 
    : evenements;

  // États locaux
  const [vue, setVue] = useState('calendrier'); // 'cartes' | 'calendrier'
  const [sousVueCal, setSousVueCal] = useState('mois'); // 'mois' | 'semaine' | 'jour'
  const [filtreStatut, setFiltreStatut] = useState('tous');
  const [recherche, setRecherche] = useState('');

  // État de la date courante pour la navigation
  const [dateCourante, setDateCourante] = useState(new Date(2025, 9, 14)); // Octobre 2025 par défaut

  // Filtres
  const statuts = ['tous', 'brouillon', 'publie', 'complet', 'encours', 'termine', 'annule'];
  const labelsStatuts = {
    tous: 'Tous', brouillon: 'Brouillon', publie: 'Publié',
    complet: 'Complet', encours: 'En cours', termine: 'Terminé', annule: 'Annulé'
  };

  const evenementsFiltres = useMemo(() => {
    return mesEvenements.filter(e => {
      const matchStatut = filtreStatut === 'tous' || e.statut === filtreStatut;
      const matchRecherche = e.titre.toLowerCase().includes(recherche.toLowerCase());
      return matchStatut && matchRecherche;
    });
  }, [mesEvenements, filtreStatut, recherche]);

  // Navigation temporelle
  const handlePrecedent = () => {
    const d = new Date(dateCourante);
    if (sousVueCal === 'mois') d.setMonth(d.getMonth() - 1);
    if (sousVueCal === 'semaine') d.setDate(d.getDate() - 7);
    if (sousVueCal === 'jour') d.setDate(d.getDate() - 1);
    setDateCourante(d);
  };

  const handleSuivant = () => {
    const d = new Date(dateCourante);
    if (sousVueCal === 'mois') d.setMonth(d.getMonth() + 1);
    if (sousVueCal === 'semaine') d.setDate(d.getDate() + 7);
    if (sousVueCal === 'jour') d.setDate(d.getDate() + 1);
    setDateCourante(d);
  };

  const handleAujourdhui = () => {
    setDateCourante(new Date());
  };

  // -----------------------------------------
  // VUE CALENDRIER : MOIS
  // -----------------------------------------
  const renderMois = () => {
    const year = dateCourante.getFullYear();
    const month = dateCourante.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startingDayOfWeek = (firstDay.getDay() + 6) % 7; 
    const daysInMonth = lastDay.getDate();
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    
    const days = [];
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      days.push({ day: prevMonthLastDay - i, month: 'prev', dateObj: new Date(year, month - 1, prevMonthLastDay - i) });
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({ day: i, month: 'current', dateObj: new Date(year, month, i) });
    }
    const remainingCells = 42 - days.length;
    for (let i = 1; i <= remainingCells; i++) {
      days.push({ day: i, month: 'next', dateObj: new Date(year, month + 1, i) });
    }

    const monthNames = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];

    return (
      <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
        <div style={{ flex: 1, background: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #eaeaea', overflowX: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <h2 style={{ fontSize: '20px', margin: 0 }}>{monthNames[month]} {year}</h2>
              <Segmented options={[{value: 'mois', label: 'Mois'}, {value: 'semaine', label: 'Semaine'}, {value: 'jour', label: 'Jour'}]} value={sousVueCal} onChange={setSousVueCal} />
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={handlePrecedent} style={{ border: '1px solid #ddd', background: '#fff', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer' }}>←</button>
              <button onClick={handleAujourdhui} style={{ border: '1px solid #ddd', background: '#fff', borderRadius: '20px', padding: '0 16px', cursor: 'pointer' }}>Aujourd'hui</button>
              <button onClick={handleSuivant} style={{ border: '1px solid #ddd', background: '#fff', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer' }}>→</button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', textAlign: 'center', fontWeight: 'bold', color: '#888', marginBottom: '12px', fontSize: '12px' }}>
            <div>LUN</div><div>MAR</div><div>MER</div><div>JEU</div><div>VEN</div><div>SAM</div><div>DIM</div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '1px', background: '#eaeaea', border: '1px solid #eaeaea', borderRadius: '8px', overflow: 'hidden' }}>
            {days.map((j, idx) => {
              const isToday = j.dateObj.toDateString() === new Date().toDateString();
              const eventsDuJour = evenementsFiltres.filter(e => {
                if (!e.dateDebut) return false;
                const d = new Date(e.dateDebut);
                return d.toDateString() === j.dateObj.toDateString();
              });

              return (
                <div key={idx} style={{ background: j.month === 'current' ? '#fff' : '#fafafa', minHeight: '110px', padding: '8px', position: 'relative', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ display: 'inline-block', width: '24px', height: '24px', borderRadius: '50%', background: isToday ? '#4f46e5' : 'transparent', color: isToday ? '#fff' : j.month === 'current' ? '#333' : '#ccc', textAlign: 'center', lineHeight: '24px', fontSize: '14px', flexShrink: 0 }}>
                    {j.day}
                  </span>
                  
                  <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '4px', maxHeight: '80px' }}>
                    {eventsDuJour.map(evt => (
                      <div 
                        key={evt.id} 
                        title={evt.titre} 
                        onClick={() => navigate(`/organisateur/evenements/${evt.id}`)}
                        style={{ background: evt.statut === 'encours' ? '#e0e7ff' : '#f3f4f6', padding: '4px 6px', borderRadius: '4px', fontSize: '11px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', cursor: 'pointer' }}
                      >
                        {evt.titre}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ width: '300px', background: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #eaeaea', height: 'fit-content' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '16px' }}>Ce mois-ci</h3>
          {evenementsFiltres.filter(e => {
            const d = new Date(e.dateDebut);
            return d.getMonth() === month && d.getFullYear() === year;
          }).map(evt => (
            <div 
              key={evt.id} 
              onClick={() => navigate(`/organisateur/evenements/${evt.id}`)}
              style={{ marginBottom: '20px', borderBottom: '1px solid #f0f0f0', paddingBottom: '16px', cursor: 'pointer' }}
            >
              <div style={{ fontSize: '12px', color: '#888', marginBottom: '4px' }}>
                {new Date(evt.dateDebut).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}
              </div>
              <div style={{ fontWeight: 600, fontSize: '14px', marginBottom: '8px' }}>{evt.titre}</div>
              <StatusTag status={evt.statut} />
            </div>
          ))}
          {evenementsFiltres.length === 0 && <div style={{ color: '#888', fontSize: '13px' }}>Aucun événement ce mois-ci.</div>}
        </div>
      </div>
    );
  };

  // -----------------------------------------
  // VUE CALENDRIER : SEMAINE
  // -----------------------------------------
  const renderSemaine = () => {
    const currentDay = dateCourante.getDay();
    const distanceToMonday = (currentDay + 6) % 7;
    const startOfWeek = new Date(dateCourante);
    startOfWeek.setDate(dateCourante.getDate() - distanceToMonday);

    const joursSemaine = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(startOfWeek);
      d.setDate(startOfWeek.getDate() + i);
      joursSemaine.push(d);
    }

    const monthNames = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
    const endOfWeek = joursSemaine[6];
    
    return (
      <div style={{ background: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #eaeaea' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <h2 style={{ fontSize: '20px', margin: 0 }}>
              {startOfWeek.getDate()} – {endOfWeek.getDate()} {monthNames[endOfWeek.getMonth()]} {endOfWeek.getFullYear()}
            </h2>
            <Segmented options={[{value: 'mois', label: 'Mois'}, {value: 'semaine', label: 'Semaine'}, {value: 'jour', label: 'Jour'}]} value={sousVueCal} onChange={setSousVueCal} />
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={handlePrecedent} style={{ border: '1px solid #ddd', background: '#fff', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer' }}>←</button>
            <button onClick={handleAujourdhui} style={{ border: '1px solid #ddd', background: '#fff', borderRadius: '20px', padding: '0 16px', cursor: 'pointer' }}>Aujourd'hui</button>
            <button onClick={handleSuivant} style={{ border: '1px solid #ddd', background: '#fff', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer' }}>→</button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '1px', background: '#eaeaea', border: '1px solid #eaeaea', borderRadius: '8px', overflow: 'hidden' }}>
          {joursSemaine.map((d, idx) => {
            const isToday = d.toDateString() === new Date().toDateString();
            const dayLabels = ['LUN', 'MAR', 'MER', 'JEU', 'VEN', 'SAM', 'DIM'];
            
            const evts = evenementsFiltres.filter(e => {
              if (!e.dateDebut) return false;
              return new Date(e.dateDebut).toDateString() === d.toDateString();
            });

            return (
              <div key={idx} style={{ background: '#fff', minHeight: '400px', display: 'flex', flexDirection: 'column' }}>
                <div style={{ padding: '12px', borderBottom: '1px solid #eaeaea', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '12px', color: '#888', fontWeight: 'bold' }}>{dayLabels[idx]}</span>
                  <span style={{ display: 'inline-block', width: '24px', height: '24px', borderRadius: '50%', background: isToday ? '#4f46e5' : 'transparent', color: isToday ? '#fff' : '#333', textAlign: 'center', lineHeight: '24px', fontSize: '14px' }}>{d.getDate()}</span>
                </div>
                <div style={{ padding: '8px', flex: 1, display: 'flex', flexDirection: 'column', gap: '8px', overflowY: 'auto' }}>
                  {evts.length > 0 ? evts.map(evt => (
                    <div 
                      key={evt.id} 
                      onClick={() => navigate(`/organisateur/evenements/${evt.id}`)}
                      style={{ background: evt.statut === 'encours' ? '#e0e7ff' : '#f3f4f6', padding: '12px', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '8px', cursor: 'pointer' }}
                    >
                      <div style={{ fontSize: '11px', color: '#4f46e5', fontWeight: 'bold' }}>{evt.categorie}</div>
                      <div style={{ fontWeight: 600, fontSize: '13px', lineHeight: 1.2 }}>{evt.titre}</div>
                      <div style={{ fontSize: '11px', color: '#888' }}>{evt.ville} · {evt.lieu || 'Amphi A'}</div>
                      <StatusTag status={evt.statut} />
                      <div style={{ fontSize: '11px', color: '#888', marginTop: '4px' }}>{evt.inscrits} / {evt.capaciteMax} inscrits</div>
                    </div>
                  )) : (
                    <div style={{ fontSize: '12px', color: '#ccc', textAlign: 'center', marginTop: '20px' }}>Aucun événement</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // -----------------------------------------
  // VUE CALENDRIER : JOUR
  // -----------------------------------------
  const renderJour = () => {
    const evts = evenementsFiltres.filter(e => {
      if (!e.dateDebut) return false;
      return new Date(e.dateDebut).toDateString() === dateCourante.toDateString();
    });

    const dateStr = dateCourante.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

    return (
      <div style={{ background: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #eaeaea' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div>
              <h2 style={{ fontSize: '20px', margin: 0, textTransform: 'capitalize' }}>{dateStr}</h2>
              <div style={{ fontSize: '13px', color: '#888' }}>{evts.length} événement(s)</div>
            </div>
            <Segmented options={[{value: 'mois', label: 'Mois'}, {value: 'semaine', label: 'Semaine'}, {value: 'jour', label: 'Jour'}]} value={sousVueCal} onChange={setSousVueCal} />
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={handlePrecedent} style={{ border: '1px solid #ddd', background: '#fff', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer' }}>←</button>
            <button onClick={handleAujourdhui} style={{ border: '1px solid #ddd', background: '#fff', borderRadius: '20px', padding: '0 16px', cursor: 'pointer' }}>Aujourd'hui</button>
            <button onClick={handleSuivant} style={{ border: '1px solid #ddd', background: '#fff', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer' }}>→</button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {evts.map(evt => (
             <div key={evt.id} style={{ border: '1px solid #eaeaea', borderRadius: '12px', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
               <div style={{ background: 'linear-gradient(135deg, #a7f3d0 0%, #6ee7b7 100%)', padding: '16px', position: 'relative' }}>
                  <span style={{ fontSize: '12px', background: '#fff', padding: '4px 8px', borderRadius: '12px', fontWeight: 600 }}>{evt.categorie || 'Atelier'}</span>
                  <div style={{ marginTop: '16px', fontSize: '20px', fontWeight: 'bold' }}>
                    {new Date(evt.dateDebut).getDate()} {new Date(evt.dateDebut).toLocaleDateString('fr-FR', { month: 'short' }).toUpperCase()}
                  </div>
                  <div style={{ position: 'absolute', top: '16px', right: '16px' }}><StatusTag status={evt.statut} /></div>
               </div>
               <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                 <div style={{ fontWeight: 600, fontSize: '16px' }}>{evt.titre}</div>
                 <div style={{ fontSize: '13px', color: '#888' }}>{evt.ville} · {evt.lieu || 'Salle 3'}</div>
                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 'bold' }}>{evt.inscrits} / {evt.capaciteMax} inscrits</div>
                      <div style={{ fontSize: '12px', color: '#888' }}>{evt.prix === 0 ? 'Gratuit' : evt.prix + ' MAD'}</div>
                    </div>
                    <SecondaryButton text="Gérer" onClick={() => navigate(`/organisateur/evenements/${evt.id}`)} />
                 </div>
               </div>
             </div>
          ))}
          {evts.length === 0 && <div style={{ color: '#888' }}>Aucun événement pour cette journée.</div>}
        </div>
      </div>
    );
  };

  // -----------------------------------------
  // RENDU PRINCIPAL
  // -----------------------------------------
  return (
    <SidebarOrganisateur role="organisateur">
      <div style={{ padding: '24px 32px', maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
          <PageTitle title="Mes événements" subtitle={`${mesEvenements.length} événements`} />
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <Segmented 
              options={[{value: 'cartes', label: 'Cartes'}, {value: 'calendrier', label: 'Calendrier'}]} 
              value={vue} 
              onChange={setVue} 
            />
            {/* ✅ Correction : Retrait de /organisateur/ */}
            <PrimaryButton text="+ Créer un événement" onClick={() => navigate('/organisateur/evenements/nouveau')} />
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {statuts.map(s => (
              <button
                key={s}
                onClick={() => setFiltreStatut(s)}
                style={{
                  padding: '6px 14px', borderRadius: '20px', border: '1px solid',
                  borderColor: filtreStatut === s ? '#1e1b4b' : '#eaeaea',
                  background: filtreStatut === s ? '#1e1b4b' : '#fff',
                  color: filtreStatut === s ? '#fff' : '#333',
                  cursor: 'pointer', fontSize: '13px', fontWeight: 500
                }}
              >
                {labelsStatuts[s]} {s === 'tous' ? mesEvenements.length : mesEvenements.filter(e => e.statut === s).length}
              </button>
            ))}
          </div>
          <input 
            type="text" placeholder="Rechercher..." value={recherche} onChange={(e) => setRecherche(e.target.value)}
            style={{ padding: '8px 16px', borderRadius: '20px', border: '1px solid #ddd', width: '250px', outline: 'none' }}
          />
        </div>

        {vue === 'cartes' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
            {evenementsFiltres.map(evt => (
              <div key={evt.id} onClick={() => navigate(`/organisateur/evenements/${evt.id}`)} style={{ cursor: 'pointer' }}>
                <EventCard event={evt} showStatus={true} />
              </div>
            ))}
            <div 
              onClick={() => navigate('/evenements/nouveau')}
              style={{ border: '2px dashed #ddd', borderRadius: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', cursor: 'pointer', color: '#888', minHeight: '300px', background: '#fafafa' }}
            >
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#e0e7ff', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px' }}>
                <Plus size={24} color="#4f46e5" />
              </div>
              <span style={{ fontWeight: 500 }}>Créer un événement</span>
            </div>
          </div>
        )}

        {vue === 'calendrier' && (
          <>
            {sousVueCal === 'mois' && renderMois()}
            {sousVueCal === 'semaine' && renderSemaine()}
            {sousVueCal === 'jour' && renderJour()}
          </>
        )}

      </div>
    </SidebarOrganisateur>
  );
}