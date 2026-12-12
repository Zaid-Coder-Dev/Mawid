import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { 
  ArrowLeft, Save, X, Calendar, MapPin, 
  Tag, Users, Banknote 
} from 'lucide-react';

import SidebarOrganisateur from '../../layouts/SidebarOrganisateur';
import PageTitle from '../../components/titles';
import { PrimaryButton, SecondaryButton } from '../../components/buttons';
import { TextInput, NumberInput, TextArea, Select, DateInput, TimeInput } from '../../components/inputs';
import { updateEvent } from '../../store/slices/evenements_slice'; 

export default function ModifierEvenement() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const evenements = useSelector((state) => state.evenements.evenements || []);
  const eventToEdit = evenements.find((e) => Number(e.id) === Number(id));

  const [formData, setFormData] = useState(null);

  useEffect(() => {
    if (eventToEdit) {
      setFormData({
        titre: eventToEdit.titre || '',
        categorie: eventToEdit.categorie || 'Atelier',
        lieu: eventToEdit.lieu || '',
        description: eventToEdit.description || '',
        dateDebut: eventToEdit.dateDebut || '',
        heureDebut: eventToEdit.heureDebut || '09:00',
        dateFin: eventToEdit.dateFin || '',
        heureFin: eventToEdit.heureFin || '17:00',
        prix: eventToEdit.prix || 0,
        capaciteMax: eventToEdit.capaciteMax || 30,
      });
    }
  }, [eventToEdit]);

  if (!eventToEdit || !formData) {
    return (
      <SidebarOrganisateur role="organisateur">
        <div style={{ padding: '60px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '24px', color: '#333', marginBottom: '16px' }}>Chargement ou événement introuvable</h2>
          <SecondaryButton text="Retour à la liste" onClick={() => navigate('/organisateur/evenements')} />
        </div>
      </SidebarOrganisateur>
    );
  }

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    
    dispatch(updateEvent({
      eventId: eventToEdit.id,
      updates: {
        ...formData,
        capaciteMax: Number(formData.capaciteMax),
        prix: Number(formData.prix)
      }
    }));

    navigate(`/organisateur/evenements/${eventToEdit.id}`);
  };

  return (
    <SidebarOrganisateur role="organisateur">
      <div style={{ padding: '40px', maxWidth: '1100px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '32px' }}>
        
        {/* En-tête */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <button 
            onClick={() => navigate(`/organisateur/evenements/${eventToEdit.id}`)} 
            style={{ 
              background: '#fff', border: '1px solid #eaeaea', borderRadius: '50%', 
              width: '40px', height: '40px', display: 'flex', alignItems: 'center', 
              justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s'
            }}
          >
            <ArrowLeft size={20} color="#666" />
          </button>
          <div>
            <div style={{ fontSize: '13px', color: '#888', fontWeight: 500, marginBottom: '4px' }}>ÉDITION DE L'ÉVÉNEMENT</div>
            <h1 style={{ margin: 0, fontSize: '32px', fontWeight: 700, color: '#111' }}>{formData.titre || 'Sans titre'}</h1>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px' }}>
          
          {/* COLONNE GAUCHE : Formulaire */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            {/* Section Infos */}
            <div style={{ background: '#fff', borderRadius: '20px', padding: '32px', border: '1px solid #eaeaea', boxShadow: '0 4px 20px rgba(0,0,0,0.02)' }}>
              <h2 style={{ fontSize: '18px', fontWeight: 600, margin: '0 0 24px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Tag size={20} color="#4f46e5" /> Informations générales
              </h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <TextInput 
                  label="Titre de l'événement *" 
                  value={formData.titre} 
                  onChange={(e) => handleChange('titre', e.target.value)} 
                />
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <Select 
                    label="Catégorie *" 
                    value={formData.categorie} 
                    onChange={(e) => handleChange('categorie', e.target.value)}
                    options={[
                      { value: 'Atelier', label: 'Atelier' },
                      { value: 'Conférence', label: 'Conférence' },
                      { value: 'Formation', label: 'Formation' },
                      { value: 'Salon', label: 'Salon' }
                    ]} 
                  />
                  <div style={{ position: 'relative' }}>
                    <TextInput 
                      label="Lieu ou adresse *" 
                      value={formData.lieu} 
                      onChange={(e) => handleChange('lieu', e.target.value)} 
                    />
                    <MapPin size={18} color="#888" style={{ position: 'absolute', right: '16px', top: '42px' }} />
                  </div>
                </div>

                <TextArea 
                  label="Description détaillée" 
                  value={formData.description} 
                  onChange={(e) => handleChange('description', e.target.value)} 
                  rows={5}
                />
              </div>
            </div>

            {/* Section Dates & Capacité */}
            <div style={{ background: '#fff', borderRadius: '20px', padding: '32px', border: '1px solid #eaeaea', boxShadow: '0 4px 20px rgba(0,0,0,0.02)' }}>
              <h2 style={{ fontSize: '18px', fontWeight: 600, margin: '0 0 24px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Calendar size={20} color="#4f46e5" /> Dates et tarification
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '16px' }}>
                  <DateInput label="Début *" value={formData.dateDebut} onChange={(e) => handleChange('dateDebut', e.target.value)} />
                  <TimeInput label="Heure" value={formData.heureDebut} onChange={(e) => handleChange('heureDebut', e.target.value)} />
                  <DateInput label="Fin *" value={formData.dateFin} onChange={(e) => handleChange('dateFin', e.target.value)} />
                  <TimeInput label="Heure" value={formData.heureFin} onChange={(e) => handleChange('heureFin', e.target.value)} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', borderTop: '1px solid #f0f0f0', paddingTop: '20px' }}>
                  <div style={{ position: 'relative' }}>
                    <NumberInput label="Prix par personne (MAD)" value={formData.prix} onChange={(e) => handleChange('prix', e.target.value)} />
                    <Banknote size={18} color="#888" style={{ position: 'absolute', right: '16px', top: '42px' }} />
                  </div>
                  <div style={{ position: 'relative' }}>
                    <NumberInput label="Capacité maximale" value={formData.capaciteMax} onChange={(e) => handleChange('capaciteMax', e.target.value)} />
                    <Users size={18} color="#888" style={{ position: 'absolute', right: '16px', top: '42px' }} />
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* COLONNE DROITE : Carte d'aperçu colorée */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            {/* ✅ COULEUR MODIFIÉE ICI : Dégradé violet lavande */}
            <div style={{ 
              background: 'linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 100%)', // Changement de couleur
              borderRadius: '20px', 
              padding: '32px', 
              color: '#1e1b4b', // Texte foncé pour contraster avec le fond clair
              position: 'sticky', 
              top: '24px',
              border: '1px solid #c7d2fe'
            }}>
              <div style={{ fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px', color: '#4f46e5', marginBottom: '12px' }}>
                Aperçu rapide
              </div>
              <h3 style={{ fontSize: '24px', fontWeight: 700, margin: '0 0 16px 0', lineHeight: 1.2, color: '#1e1b4b' }}>{formData.titre || "Titre de l'événement"}</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px', color: '#4338ca' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Calendar size={16} /> {formData.dateDebut ? new Date(formData.dateDebut).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Date non définie'}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <MapPin size={16} /> {formData.lieu || 'Lieu non défini'}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Users size={16} /> {formData.capaciteMax} places
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '18px', fontWeight: 700, marginTop: '12px', color: '#1e1b4b' }}>
                  {Number(formData.prix) === 0 ? 'Gratuit' : `${formData.prix} MAD`}
                </div>
              </div>

              <div style={{ marginTop: '32px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <button 
                  onClick={handleSubmit}
                  style={{ width: '100%', padding: '14px', borderRadius: '12px', background: '#4f46e5', color: '#fff', border: 'none', fontSize: '15px', fontWeight: 600, cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}
                >
                  <Save size={18} /> Enregistrer
                </button>
                <button 
                  type="button"
                  onClick={() => navigate(`/organisateur/evenements/${eventToEdit.id}`)}
                  style={{ width: '100%', padding: '14px', borderRadius: '12px', background: 'transparent', color: '#4f46e5', border: '1px solid #a5b4fc', fontSize: '15px', fontWeight: 500, cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}
                >
                  <X size={18} /> Annuler
                </button>
              </div>
            </div>

          </div>

        </form>
      </div>
    </SidebarOrganisateur>
  );
}