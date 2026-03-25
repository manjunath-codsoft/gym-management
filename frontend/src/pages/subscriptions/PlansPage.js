import React, { useEffect, useState } from 'react';
import { subscriptionAPI } from '../../api';
import toast from 'react-hot-toast';

const PLAN_TYPES = ['MONTHLY','QUARTERLY','HALF_YEARLY','YEARLY','CUSTOM'];

export default function PlansPage() {
  const [plans, setPlans] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name:'', description:'', planType:'MONTHLY', durationDays:30, price:'', discountedPrice:'', features:'', active:true });

  useEffect(() => { load(); }, []);
  const load = async () => {
    try { const r = await subscriptionAPI.getAllPlans(); setPlans(r.data); } catch {}
  };

  const openEdit = (plan) => {
    setEditing(plan);
    setForm({ name:plan.name, description:plan.description||'', planType:plan.planType, durationDays:plan.durationDays, price:plan.price, discountedPrice:plan.discountedPrice||'', features:plan.features||'', active:plan.active });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) { await subscriptionAPI.updatePlan(editing.id, form); toast.success('Plan updated!'); }
      else { await subscriptionAPI.createPlan(form); toast.success('Plan created!'); }
      setShowModal(false); setEditing(null); load();
    } catch(err) { toast.error(err.response?.data?.error || 'Failed'); }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="page-title">PLANS</h1><p className="page-subtitle">Subscription plan management</p></div>
        <button className="btn btn-primary" onClick={() => { setEditing(null); setForm({ name:'', description:'', planType:'MONTHLY', durationDays:30, price:'', discountedPrice:'', features:'', active:true }); setShowModal(true); }}>+ New Plan</button>
      </div>

      <div className="grid-3 gap-4">
        {plans.map(p => (
          <div key={p.id} className="card plan-card">
            <div className="flex items-center justify-between mb-4">
              <span className={`badge ${p.active ? 'badge-green' : 'badge-red'}`}>{p.planType}</span>
              <button className="btn btn-sm btn-secondary" onClick={() => openEdit(p)}>Edit</button>
            </div>
            <h3 style={{ fontSize:'1.2rem', fontWeight:700, marginBottom:8 }}>{p.name}</h3>
            <p style={{ fontSize:'0.85rem', color:'var(--text-muted)', marginBottom:16 }}>{p.description}</p>
            <div style={{ marginBottom:8 }}>
              {p.discountedPrice ? (
                <>
                  <span style={{ textDecoration:'line-through', color:'var(--text-muted)', marginRight:8 }}>₹{p.price}</span>
                  <span style={{ fontSize:'1.5rem', fontWeight:700, color:'var(--accent)' }}>₹{p.discountedPrice}</span>
                </>
              ) : (
                <span style={{ fontSize:'1.5rem', fontWeight:700, color:'var(--accent)' }}>₹{p.price}</span>
              )}
            </div>
            <div style={{ fontSize:'0.8rem', color:'var(--text-muted)' }}>{p.durationDays} days</div>
            {p.features && (
              <div style={{ marginTop:12, display:'flex', flexWrap:'wrap', gap:6 }}>
                {p.features.split(',').map((f,i) => <span key={i} className="badge badge-blue">{f.trim()}</span>)}
              </div>
            )}
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">{editing ? 'EDIT PLAN' : 'NEW PLAN'}</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="flex flex-col gap-3 mb-4">
                <div className="form-group"><label className="form-label">Name</label><input className="form-input" value={form.name} onChange={e => setForm({...form,name:e.target.value})} required /></div>
                <div className="form-group"><label className="form-label">Description</label><textarea className="form-input" rows={2} value={form.description} onChange={e => setForm({...form,description:e.target.value})} /></div>
                <div className="grid-2 gap-3">
                  <div className="form-group"><label className="form-label">Plan Type</label>
                    <select className="form-input" value={form.planType} onChange={e => setForm({...form,planType:e.target.value})}>
                      {PLAN_TYPES.map(t => <option key={t}>{t}</option>)}
                    </select>
                  </div>
                  <div className="form-group"><label className="form-label">Duration (days)</label><input type="number" className="form-input" value={form.durationDays} onChange={e => setForm({...form,durationDays:e.target.value})} required /></div>
                  <div className="form-group"><label className="form-label">Price (₹)</label><input type="number" className="form-input" value={form.price} onChange={e => setForm({...form,price:e.target.value})} required /></div>
                  <div className="form-group"><label className="form-label">Discounted Price</label><input type="number" className="form-input" value={form.discountedPrice} onChange={e => setForm({...form,discountedPrice:e.target.value})} /></div>
                </div>
                <div className="form-group"><label className="form-label">Features (comma-separated)</label><input className="form-input" value={form.features} onChange={e => setForm({...form,features:e.target.value})} placeholder="WiFi,Locker,Trainer" /></div>
                <label style={{display:'flex',alignItems:'center',gap:8,cursor:'pointer',fontSize:'0.875rem'}}>
                  <input type="checkbox" checked={form.active} onChange={e => setForm({...form,active:e.target.checked})} /> Active
                </label>
              </div>
              <div className="flex gap-3">
                <button type="submit" className="btn btn-primary" style={{flex:1}}>{editing ? 'Update' : 'Create'} Plan</button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
