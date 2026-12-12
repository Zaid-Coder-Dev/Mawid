import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Mail, Phone, MapPin, Briefcase } from 'lucide-react';

import SidebarOrganisateur from '../../layouts/SidebarOrganisateur';
import PageTitle from '../../components/titles';
import { PrimaryButton, SecondaryButton } from '../../components/buttons';
import { TextInput } from '../../components/inputs';
// ✅ On importe l'action depuis evenements_slice (et non auth_slice)
import { updateUser } from '../../store/slices/evenements_slice'; 

export default function OrganisateurProfil() {
  const dispatch = useDispatch();
  
  // ✅ On lit l'utilisateur depuis state.evenements (la source de vérité de votre app)
  const currentUser = useSelector((state) => state.evenements?.currentUser);

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    prenom: '', nom: '', email: '', telephone: '', ville: '', bio: '',
  });

  useEffect(() => {
    if (currentUser) {
      setFormData({
        prenom: currentUser.prenom || '',
        nom: currentUser.nom || '',
        email: currentUser.email || '',
        telephone: currentUser.telephone || '',
        ville: currentUser.ville || '',
        bio: currentUser.bio || '',
      });
    }
  }, [currentUser]);

  if (!currentUser) {
    return (
      <SidebarOrganisateur role="organisateur">
        <div style={{ padding: '40px', textAlign: 'center' }}>
          <h2>Chargement du profil...</h2>
        </div>
      </SidebarOrganisateur>
    );
  }

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = (e) => {
    if (e) e.preventDefault();
    
    // ✅ Envoi de l'action Redux
    dispatch(updateUser({ 
      userId: currentUser.id, 
      updates: formData 
    }));
    
    setIsEditing(false);
  };

  const initials = `${currentUser.prenom?.[0] || ''}${currentUser.nom?.[0] || ''}`.toUpperCase();

  return (
    <SidebarOrganisateur role="organisateur">
      <div style={{ padding: '24px 32px', maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <PageTitle title="Mon Profil" subtitle="Gérez vos informations personnelles." />
          {!isEditing && <PrimaryButton text="Modifier le profil" onClick={() => setIsEditing(true)} />}
        </div>

        <div style={{ background: '#fff', borderRadius: '24px', border: '1px solid #eaeaea', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.02)' }}>
          
          <div style={{ height: '120px', background: 'linear-gradient(135deg, #4f46e5 0%, #818cf8 100%)', position: 'relative' }}>
            <div style={{ position: 'absolute', bottom: '-40px', left: '40px', width: '100px', height: '100px', borderRadius: '50%', background: '#ef4444', border: '4px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px', fontWeight: 'bold', color: '#fff', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
              {initials}
            </div>
          </div>

          <div style={{ padding: '60px 40px 40px 40px' }}>
            {!isEditing ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div>
                  <h2 style={{ margin: 0, fontSize: '24px', fontWeight: 700, color: '#111' }}>{currentUser.prenom} {currentUser.nom}</h2>
                  <div style={{ fontSize: '14px', color: '#888', display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}><Briefcase size={14} /> Organisateur d'événements</div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', borderTop: '1px solid #f0f0f0', paddingTop: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '40px', height: '40px', background: '#f3f4f6', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Mail size={18} color="#4f46e5" /></div>
                    <div><div style={{ fontSize: '12px', color: '#888', fontWeight: 500 }}>Email</div><div style={{ fontSize: '14px', fontWeight: 500 }}>{currentUser.email}</div></div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '40px', height: '40px', background: '#f3f4f6', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Phone size={18} color="#4f46e5" /></div>
                    <div><div style={{ fontSize: '12px', color: '#888', fontWeight: 500 }}>Téléphone</div><div style={{ fontSize: '14px', fontWeight: 500 }}>{currentUser.telephone || 'Non renseigné'}</div></div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '40px', height: '40px', background: '#f3f4f6', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><MapPin size={18} color="#4f46e5" /></div>
                    <div><div style={{ fontSize: '12px', color: '#888', fontWeight: 500 }}>Ville</div><div style={{ fontSize: '14px', fontWeight: 500 }}>{currentUser.ville || 'Non renseignée'}</div></div>
                  </div>
                </div>

                <div style={{ borderTop: '1px solid #f0f0f0', paddingTop: '24px' }}>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: '#333', marginBottom: '8px' }}>À propos</div>
                  <p style={{ fontSize: '14px', color: '#666', lineHeight: 1.6, margin: 0 }}>{currentUser.bio || "Aucune biographie ajoutée."}</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <TextInput label="Prénom" value={formData.prenom} onChange={(e) => handleChange('prenom', e.target.value)} />
                  <TextInput label="Nom" value={formData.nom} onChange={(e) => handleChange('nom', e.target.value)} />
                </div>
                
                <TextInput label="Email" value={formData.email} onChange={(e) => handleChange('email', e.target.value)} />
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <TextInput label="Téléphone" value={formData.telephone} onChange={(e) => handleChange('telephone', e.target.value)} />
                  <TextInput label="Ville" value={formData.ville} onChange={(e) => handleChange('ville', e.target.value)} />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '14px', fontWeight: 500, color: '#444' }}>Biographie</label>
                  <textarea value={formData.bio} onChange={(e) => handleChange('bio', e.target.value)} rows={4} placeholder="Parlez-nous de vous..." style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontFamily: 'inherit', fontSize: '14px', outline: 'none', resize: 'vertical' }} />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px', paddingTop: '24px', borderTop: '1px solid #f0f0f0' }}>
                  <SecondaryButton text="Annuler" onClick={() => setIsEditing(false)} />
                  <PrimaryButton text="Enregistrer les modifications" onClick={handleSave} />
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </SidebarOrganisateur>
  );
}