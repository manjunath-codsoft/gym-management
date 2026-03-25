import React, { useEffect, useState } from 'react';
import { userAPI, authAPI } from '../../api';
import toast from 'react-hot-toast';

export default function TrainersPage() {
  const [trainers, setTrainers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ firstName:'', lastName:'', email:'', password:'trainer123', phone:'', age:'', gender:'MALE' });
  const [loading, setLoading] = useState(true);

  useEffect(() => { load(); }, []);
  const load = async () => {
    try { const r = await userAPI.getTrainers(); setTrainers(r.data); } catch {}
    setLoading(false);
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await authAPI.register({ ...form, role: 'TRAINER' });
      toast.success('Trainer added!'); setShowModal(false); load();
    } catch(err) { toast.error(err.response?.data?.error || 'Failed'); }
  };

  const toggleStatus = async (id) => {
    try { await userAPI.toggleStatus(id); load(); } catch {}
  };

  if (loading) return <div className="loading-spinner" />;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="page-title">TRAINERS</h1><p className="page-subtitle">{trainers.length} trainers</p></div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Add Trainer</button>
      </div>
      <div className="card">
        <div className="table-wrapper">
          <table>
            <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {trainers.map(t => (
                <tr key={t.id}>
                  <td>{t.firstName} {t.lastName}</td>
                  <td>{t.email}</td>
                  <td>{t.phone || '—'}</td>
                  <td><span className={`badge ${t.active ? 'badge-green' : 'badge-red'}`}>{t.active ? 'Active' : 'Inactive'}</span></td>
                  <td><button className="btn btn-sm btn-secondary" onClick={() => toggleStatus(t.id)}>{t.active ? 'Deactivate' : 'Activate'}</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">ADD TRAINER</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <form onSubmit={handleAdd}>
              <div className="grid-2 gap-3 mb-4">
                {[['firstName','First Name'],['lastName','Last Name'],['email','Email'],['password','Password'],['phone','Phone'],['age','Age']].map(([k,l]) => (
                  <div className="form-group" key={k}>
                    <label className="form-label">{l}</label>
                    <input className="form-input" value={form[k]} onChange={e => setForm({...form,[k]:e.target.value})} required={['firstName','lastName','email','password'].includes(k)} />
                  </div>
                ))}
                <div className="form-group">
                  <label className="form-label">Gender</label>
                  <select className="form-input" value={form.gender} onChange={e => setForm({...form,gender:e.target.value})}>
                    <option value="MALE">Male</option><option value="FEMALE">Female</option><option value="OTHER">Other</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3">
                <button type="submit" className="btn btn-primary" style={{flex:1}}>Add Trainer</button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
