import React, { useEffect, useState } from 'react';
import { userAPI } from '../../api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});

  useEffect(() => { load(); }, []);

  const load = async () => {
    try { const r = await userAPI.getById(user.userId); setProfile(r.data); setForm(r.data); } catch {}
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try { await userAPI.update(user.userId, form); toast.success('Profile updated!'); setEditing(false); load(); }
    catch { toast.error('Failed to update'); }
  };

  if (!profile) return <div className="loading-spinner" />;

  const fields = [['firstName','First Name'],['lastName','Last Name'],['phone','Phone'],['age','Age'],['weight','Weight (kg)'],['height','Height (cm)'],['bloodGroup','Blood Group'],['emergencyContact','Emergency Contact'],['address','Address']];

  return (
    <div style={{ maxWidth: 640 }}>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="page-title">PROFILE</h1><p className="page-subtitle">{profile.role}</p></div>
        <button className="btn btn-secondary" onClick={() => setEditing(!editing)}>{editing ? 'Cancel' : '✏️ Edit'}</button>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div style={{ display:'flex', alignItems:'center', gap:20, marginBottom:24 }}>
          <div style={{ width:72, height:72, borderRadius:'50%', background:'var(--accent-dim)', border:'3px solid var(--accent)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.8rem', fontWeight:700, color:'var(--accent)', textTransform:'uppercase' }}>
            {profile.firstName?.[0]}{profile.lastName?.[0]}
          </div>
          <div>
            <div style={{ fontSize:'1.4rem', fontWeight:700 }}>{profile.firstName} {profile.lastName}</div>
            <div style={{ color:'var(--text-muted)', fontSize:'0.875rem' }}>{profile.email}</div>
            <span className={`badge ${profile.active ? 'badge-green' : 'badge-red'}`} style={{ marginTop:4 }}>{profile.active ? 'Active' : 'Inactive'}</span>
          </div>
        </div>

        {editing ? (
          <form onSubmit={handleSave}>
            <div className="grid-2 gap-3 mb-4">
              {fields.map(([k, l]) => (
                <div className="form-group" key={k}>
                  <label className="form-label">{l}</label>
                  <input className="form-input" value={form[k] || ''} onChange={e => setForm({...form,[k]:e.target.value})} />
                </div>
              ))}
              <div className="form-group">
                <label className="form-label">Gender</label>
                <select className="form-input" value={form.gender || ''} onChange={e => setForm({...form,gender:e.target.value})}>
                  <option value="">Select</option>
                  <option value="MALE">Male</option><option value="FEMALE">Female</option><option value="OTHER">Other</option>
                </select>
              </div>
            </div>
            <button type="submit" className="btn btn-primary">Save Changes</button>
          </form>
        ) : (
          <div className="grid-2 gap-4">
            {[['📧 Email', profile.email], ['📱 Phone', profile.phone], ['🎂 Age', profile.age], ['⚥ Gender', profile.gender],
              ['⚖️ Weight', profile.weight ? `${profile.weight} kg` : null], ['📏 Height', profile.height ? `${profile.height} cm` : null],
              ['🩸 Blood Group', profile.bloodGroup], ['🆘 Emergency Contact', profile.emergencyContact], ['📍 Address', profile.address]
            ].map(([label, value]) => value && (
              <div key={label}>
                <div style={{ fontSize:'0.75rem', color:'var(--text-muted)', marginBottom:2, textTransform:'uppercase', letterSpacing:'0.05em' }}>{label}</div>
                <div style={{ fontSize:'0.9rem', color:'var(--text-secondary)' }}>{value}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
