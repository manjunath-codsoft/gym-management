import React, { useEffect, useState } from 'react';
import { userAPI, authAPI } from '../../api';
import toast from 'react-hot-toast';

export default function MembersPage() {
  const [members, setMembers] = useState([]);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ firstName:'', lastName:'', email:'', password:'', phone:'', age:'', gender:'MALE', weight:'', height:'', bloodGroup:'', address:'' });
  const [loading, setLoading] = useState(true);

  useEffect(() => { load(); }, []);

  const load = async () => {
    try { const r = await userAPI.getMembers(); setMembers(r.data); }
    catch { toast.error('Failed to load members'); }
    setLoading(false);
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await authAPI.register({ ...form, role: 'MEMBER' });
      toast.success('Member added!');
      setShowModal(false);
      setForm({ firstName:'', lastName:'', email:'', password:'member123', phone:'', age:'', gender:'MALE', weight:'', height:'', bloodGroup:'', address:'' });
      load();
    } catch(err) { toast.error(err.response?.data?.error || 'Failed'); }
  };

  const toggleStatus = async (id) => {
    try { await userAPI.toggleStatus(id); toast.success('Status updated'); load(); }
    catch { toast.error('Failed'); }
  };

  const filtered = members.filter(m =>
    `${m.firstName} ${m.lastName} ${m.email}`.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="loading-spinner" />;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="page-title">MEMBERS</h1><p className="page-subtitle">{members.length} total members</p></div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Add Member</button>
      </div>

      <div className="card">
        <div className="search-bar mb-4">
          <span className="search-icon">🔍</span>
          <input className="form-input" placeholder="Search members..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Age</th><th>Gender</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map(m => (
                <tr key={m.id}>
                  <td>{m.firstName} {m.lastName}</td>
                  <td>{m.email}</td>
                  <td>{m.phone || '—'}</td>
                  <td>{m.age || '—'}</td>
                  <td>{m.gender || '—'}</td>
                  <td><span className={`badge ${m.active ? 'badge-green' : 'badge-red'}`}>{m.active ? 'Active' : 'Inactive'}</span></td>
                  <td>
                    <button className="btn btn-sm btn-secondary" onClick={() => toggleStatus(m.id)}>
                      {m.active ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={7} style={{ textAlign:'center', color:'var(--text-muted)', padding:'40px' }}>No members found</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">ADD MEMBER</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <form onSubmit={handleAdd}>
              <div className="grid-2 gap-3 mb-4">
                {[['firstName','First Name'],['lastName','Last Name'],['email','Email'],['password','Password'],['phone','Phone'],['age','Age'],['weight','Weight (kg)'],['height','Height (cm)'],['bloodGroup','Blood Group'],['address','Address']].map(([k,l]) => (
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
                <button type="submit" className="btn btn-primary" style={{flex:1}}>Add Member</button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
