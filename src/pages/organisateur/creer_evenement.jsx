import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';

// ✅ CORRECTION : Le nom du composant doit être utilisé exactement comme il est importé
import SidebarOrganisateur from '../../layouts/SidebarOrganisateur';
import PageTitle from '../../components/titles';
import { PrimaryButton, SecondaryButton } from '../../components/buttons';
import { TextInput, NumberInput, TextArea, Select, DateInput, TimeInput, Switch, FileInput } from '../../components/inputs';
import { createEvent } from '../../store/slices/evenements_slice';

// Composant pour la barre de progression
const Stepper = ({ currentStep, onClickStep }) => {
  const steps = [
    { num: 1, label: 'Infos' },
    { num: 2, label: 'Sessions' },
    { num: 3, label: 'Prix et capacité' },
    { num: 4, label: 'Aperçu' }
  ];

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px', position: 'relative' }}>
      <div style={{ position: 'absolute', top: '15px', left: '0', right: '0', height: '2px', background: '#eaeaea', zIndex: 0 }} />
      {steps.map((s) => {
        const isActive = s.num === currentStep;
        const isCompleted = s.num < currentStep;
        return (
          <div key={s.num} style={{ display: 'flex', alignItems: 'center', gap: '8px', zIndex: 1, cursor: 'pointer' }} onClick={() => onClickStep(s.num)}>
            <div style={{ 
              width: '32px', height: '32px', borderRadius: '50%', 
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: isActive || isCompleted ? '#4f46e5' : '#eaeaea',
              color: isActive || isCompleted ? '#fff' : '#888',
              fontWeight: 'bold', fontSize: '14px', transition: 'all 0.3s'
            }}>
              {s.num}
            </div>
            <span style={{ fontSize: '14px', fontWeight: isActive ? '600' : '400', color: isActive ? '#4f46e5' : '#888' }}>
              {s.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};

// Dictionnaire des couleurs et styles par catégorie pour l'aperçu
const categoryStyles = {
  Atelier: { bg: 'linear-gradient(135deg, #bae6fd 0%, #7dd3fc 100%)', text: '#0369a1' },
  Conférence: { bg: 'linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 100%)', text: '#4338ca' },
  Formation: { bg: 'linear-gradient(135deg, #fce7f3 0%, #fbcfe8 100%)', text: '#be185d' },
  Salon: { bg: 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)', text: '#15803d' }
};

export default function OrganisateurCreerEvenement() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.auth.utilisateur);

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    titre: '',
    categorie: 'Atelier',
    lieu: '',
    description: '',
    dateDebut: '',
    heureDebut: '09:00',
    dateFin: '',
    heureFin: '17:00',
    image: null,
    sessions: [],
    prix: 100,
    capacite: 30,
    estGratuit: false,
    validationManuelle: false,
  });

  const [newSession, setNewSession] = useState({
    debut: '',
    fin: '',
    salle: '',
    titre: '',
    intervenant: ''
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAddSession = () => {
    if (!newSession.titre || !newSession.debut || !newSession.fin) {
      alert("Veuillez remplir au moins le titre, l'heure de début et de fin de la session.");
      return;
    }
    setFormData(prev => ({
      ...prev,
      sessions: [...prev.sessions, { ...newSession, id: Date.now() }]
    }));
    setNewSession({ debut: '', fin: '', salle: '', titre: '', intervenant: '' });
  };

  const handleRemoveSession = (id) => {
    setFormData(prev => ({
      ...prev,
      sessions: prev.sessions.filter(s => s.id !== id)
    }));
  };

  const handleSubmit = () => {
    const eventToCreate = {
      ...formData,
      organisateurId: currentUser?.id || 1,
      inscrits: 0,
      capaciteMax: Number(formData.capacite),
      statut: 'publie',
      ville: formData.lieu.split(',')[0] || 'Ville',
    };
    
    if (dispatch && createEvent) {
      dispatch(createEvent(eventToCreate));
    } else {
      console.log("Événement à créer :", eventToCreate);
    }
    navigate('/organisateur/evenements');
  };

  // Rendu de l'aperçu en direct avec couleur dynamique
  const renderPreview = () => {
    const { titre, categorie, dateDebut, lieu, prix, estGratuit } = formData;
    const dateFormatted = dateDebut 
      ? new Date(dateDebut).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
      : 'Date à choisir';

    const styleActuel = categoryStyles[categorie] || categoryStyles['Atelier'];

    return (
      <div style={{ background: '#fff', borderRadius: '16px', overflow: 'hidden', border: '1px solid #eaeaea', position: 'sticky', top: '24px' }}>
        <div style={{ padding: '16px', color: '#888', fontSize: '12px', fontWeight: 'bold' }}>APERÇU EN DIRECT</div>
        
        {/* Image / Couleur de fond dynamique */}
        <div style={{ 
          margin: '0 16px', borderRadius: '12px', overflow: 'hidden', 
          background: styleActuel.bg, 
          padding: '24px 16px', position: 'relative', minHeight: '140px', 
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between' 
        }}>
          <span style={{ background: 'rgba(255,255,255,0.7)', padding: '4px 10px', borderRadius: '12px', fontSize: '12px', alignSelf: 'flex-start', fontWeight: 'bold', color: styleActuel.text }}>
            {categorie || 'Catégorie'}
          </span>
          <div style={{ fontSize: '14px', fontWeight: 'bold', color: styleActuel.text }}>{dateFormatted}</div>
        </div>

        <div style={{ padding: '16px' }}>
          <h3 style={{ margin: '0 0 8px 0', fontSize: '18px', color: '#111' }}>{titre || "Titre de l'événement"}</h3>
          <div style={{ fontSize: '13px', color: '#666', marginBottom: '12px' }}>{lieu || 'Lieu à renseigner'}</div>
          
          <div style={{ fontSize: '12px', color: '#888', borderTop: '1px solid #eee', paddingTop: '12px', marginTop: '12px' }}>
            Les champs marqués * sont obligatoires.<br/>
            Votre brouillon est enregistré automatiquement.
          </div>
          
          <div style={{ marginTop: '16px', fontSize: '14px', fontWeight: 'bold' }}>
            {estGratuit ? 'Gratuit' : (prix ? `${prix} MAD` : 'Prix à définir')}
          </div>
        </div>
      </div>
    );
  };

  return (
    // ✅ CORRECTION : Balise avec majuscule
    <SidebarOrganisateur role="organisateur">
      <div style={{ padding: '24px 32px', maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <button 
              onClick={() => navigate('/organisateur/evenements')} 
              style={{ 
                background: 'none', border: 'none', padding: 0, 
                fontSize: '13px', color: '#888', marginBottom: '8px', 
                cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' 
              }}
            >
              ← Mes événements
            </button>

            <PageTitle 
              title="Créer un événement" 
              subtitle={`Étape ${step} sur 4 : ${
                step === 1 ? 'les informations de base' : 
                step === 2 ? 'les sessions du programme' : 
                step === 3 ? 'le prix et la capacité' : 
                'vérifiez et publiez'
              }`} 
            />
          </div>
          <SecondaryButton text="Enregistrer et quitter" onClick={() => navigate('/organisateur/evenements')} />
        </div>

        {/* Barre de progression */}
        <Stepper currentStep={step} onClickStep={setStep} />

        {/* Contenu principal : 2 colonnes */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px', alignItems: 'flex-start' }}>
          
          {/* Colonne de gauche : Le formulaire dynamique */}
          <div style={{ background: '#fff', borderRadius: '16px', padding: '32px', border: '1px solid #eaeaea', minHeight: '500px', display: 'flex', flexDirection: 'column' }}>
            
            {/* ÉTAPE 1 : INFOS */}
            {step === 1 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', flex: 1 }}>
                <TextInput label="Titre *" placeholder="Ex. Atelier Design Thinking" value={formData.titre} onChange={(e) => handleChange('titre', e.target.value)} />
                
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
                  <TextInput label="Lieu ou adresse *" placeholder="Ex. ISMO Tétouan, Salle 3" value={formData.lieu} onChange={(e) => handleChange('lieu', e.target.value)} />
                </div>

                <TextArea label="Description" placeholder="Décrivez l'événement en quelques phrases" value={formData.description} onChange={(e) => handleChange('description', e.target.value)} />

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '12px' }}>
                  <DateInput label="Début *" value={formData.dateDebut} onChange={(e) => handleChange('dateDebut', e.target.value)} />
                  <TimeInput label="Heure" value={formData.heureDebut} onChange={(e) => handleChange('heureDebut', e.target.value)} />
                  <DateInput label="Fin *" value={formData.dateFin} onChange={(e) => handleChange('dateFin', e.target.value)} />
                  <TimeInput label="Heure" value={formData.heureFin} onChange={(e) => handleChange('heureFin', e.target.value)} />
                </div>

                <FileInput label="Affiche ou image" onChange={(e) => handleChange('image', e.target.files[0])} />
              </div>
            )}

            {/* ÉTAPE 2 : SESSIONS */}
            {step === 2 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ margin: 0, fontSize: '16px' }}>Programme</h3>
                  <span style={{ fontSize: '13px', color: '#888' }}>{formData.sessions.length} session(s)</span>
                </div>

                {formData.sessions.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {formData.sessions.map(s => (
                      <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', border: '1px solid #eaeaea', borderRadius: '8px', background: '#fafafa' }}>
                        <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flex: 1 }}>
                          <div style={{ fontWeight: 600, fontSize: '14px', width: '100px' }}>{s.debut} – {s.fin}</div>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: 500, fontSize: '14px' }}>{s.titre}</div>
                            <div style={{ fontSize: '12px', color: '#888' }}>{s.salle} · {s.intervenant}</div>
                          </div>
                        </div>
                        <button onClick={() => handleRemoveSession(s.id)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#ef4444' }}>
                          <Trash2 size={18} />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div style={{ padding: '24px', textAlign: 'center', border: '1px dashed #ddd', borderRadius: '8px', color: '#888', fontSize: '14px' }}>
                    Aucune session ajoutée pour le moment.
                  </div>
                )}

                <div style={{ background: '#f9fafb', padding: '20px', borderRadius: '12px', border: '1px solid #eaeaea', marginTop: 'auto' }}>
                  <h4 style={{ margin: '0 0 16px 0', fontSize: '14px' }}>NOUVELLE SESSION</h4>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                    <TimeInput label="Début" value={newSession.debut} onChange={(e) => setNewSession({...newSession, debut: e.target.value})} />
                    <TimeInput label="Fin" value={newSession.fin} onChange={(e) => setNewSession({...newSession, fin: e.target.value})} />
                    <TextInput label="Salle" placeholder="Ex. Salle 3" value={newSession.salle} onChange={(e) => setNewSession({...newSession, salle: e.target.value})} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <TextInput label="Titre *" placeholder="Ex. Base de données et requêtes" value={newSession.titre} onChange={(e) => setNewSession({...newSession, titre: e.target.value})} />
                    <TextInput label="Intervenant" placeholder="Nom de l'intervenant" value={newSession.intervenant} onChange={(e) => setNewSession({...newSession, intervenant: e.target.value})} />
                  </div>
                  <div style={{ marginTop: '16px' }}>
                    <SecondaryButton text="Ajouter la session" onClick={handleAddSession} />
                  </div>
                </div>
              </div>
            )}

            {/* ÉTAPE 3 : PRIX ET CAPACITÉ */}
            {step === 3 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', flex: 1 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <NumberInput label="Prix par personne (MAD)" value={formData.prix} onChange={(e) => handleChange('prix', e.target.value)} />
                  <NumberInput label="Capacité (places) *" value={formData.capacite} onChange={(e) => handleChange('capacite', e.target.value)} />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderTop: '1px solid #eaeaea', borderBottom: '1px solid #eaeaea' }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '14px' }}>Événement gratuit</div>
                    <div style={{ fontSize: '13px', color: '#888' }}>Aucun paiement demandé à l'inscription</div>
                  </div>
                  <Switch checked={formData.estGratuit} onChange={(e) => handleChange('estGratuit', e.target.checked)} />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0' }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '14px' }}>Valider chaque inscription</div>
                    <div style={{ fontSize: '13px', color: '#888' }}>Vous acceptez ou refusez chaque demande avant qu'elle soit confirmée</div>
                  </div>
                  <Switch checked={formData.validationManuelle} onChange={(e) => handleChange('validationManuelle', e.target.checked)} />
                </div>
              </div>
            )}

            {/* ÉTAPE 4 : APERÇU */}
            {step === 4 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', flex: 1 }}>
                <h3 style={{ margin: 0, fontSize: '16px' }}>Récapitulatif</h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                  {[
                    { label: 'INFOS', value: `${formData.titre} · ${formData.categorie} · ${formData.lieu}`, step: 1 },
                    { label: 'DATES', value: `${formData.dateDebut || 'Non défini'} · ${formData.heureDebut} – ${formData.heureFin}`, step: 1 },
                    { label: 'SESSIONS', value: `${formData.sessions.length} session(s) au programme`, step: 2 },
                    { label: 'PRIX', value: formData.estGratuit ? 'Gratuit' : `${formData.prix} MAD par personne`, step: 3 },
                    { label: 'CAPACITÉ', value: `${formData.capacite} places · ${formData.validationManuelle ? 'validation manuelle' : 'validation automatique'}`, step: 3 },
                  ].map((item, idx) => (
                    <div key={idx} style={{ display: 'grid', gridTemplateColumns: '120px 1fr 80px', padding: '16px 0', borderBottom: '1px solid #f0f0f0', alignItems: 'center' }}>
                      <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#888' }}>{item.label}</div>
                      <div style={{ fontSize: '14px' }}>{item.value || '-'}</div>
                      <button onClick={() => setStep(item.step)} style={{ background: 'none', border: 'none', color: '#4f46e5', cursor: 'pointer', fontSize: '13px', textAlign: 'right' }}>
                        Modifier
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Actions en bas */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '32px', paddingTop: '24px', borderTop: '1px solid #eaeaea' }}>
              <div>
                {step > 1 ? (
                  <button onClick={() => setStep(step - 1)} style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer', fontSize: '14px' }}>
                    ← Retour
                  </button>
                ) : (
                  <button onClick={() => navigate('/organisateur/evenements')} style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer', fontSize: '14px' }}>
                    Annuler
                  </button>
                )}
              </div>
              
              <div style={{ display: 'flex', gap: '12px' }}>
                {step === 4 && (
                  <SecondaryButton text="Enregistrer comme brouillon" onClick={() => { handleChange('statut', 'brouillon'); handleSubmit(); }} />
                )}
                
                {step < 4 ? (
                  <PrimaryButton 
                    text={`Continuer : ${
                      step === 1 ? 'Sessions' : 
                      step === 2 ? 'Prix et capacité' : 
                      'Aperçu'
                    } →`} 
                    onClick={() => setStep(step + 1)} 
                  />
                ) : (
                  <PrimaryButton text="Publier l'événement" onClick={handleSubmit} />
                )}
              </div>
            </div>

          </div>

          {/* Colonne de droite : Aperçu en direct */}
          <div>
            {renderPreview()}
          </div>

        </div>

      </div>
    </SidebarOrganisateur> // ✅ CORRECTION : Balise fermante avec majuscule
  );
}