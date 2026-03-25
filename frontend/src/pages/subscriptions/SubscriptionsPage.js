import React, { useEffect, useState } from 'react';
import { subscriptionAPI, userAPI } from '../../api';
import toast from 'react-hot-toast';

export default function SubscriptionsPage() {
  const [subs, setSubs] = useState([]);
  const [members, setMembers] = useState([]);
  const [plans, setPlans] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ memberId:'', planId:'', startDate: new Date().toISOString().split('T')[0], amountPaid:'', paymentMethod:'CASH', transactionId:'', notes:'' });

  useEffect(() => { load(); }, []);
  const load = async () => {
    try {
      const [s, m, p] = await Promise.all([subscriptionAPI.getAll(), userAPI.getMembers(), subscriptionAPI.getActivePlans()]);
      setSubs(s.data); setMembers(m.data); setPlans(p.data);
    } catch {}
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await subscriptionAPI.subscribe(form);
      toast.success('Subscription created!'); setShowModal(false); load();
    } catch(err) { toast.error(err.response?.data?.error || 'Failed'); }
  };

  const cancel = async (id) => {
    if (!window.confirm('Cancel this subscription?')) return;
    try { await subscriptionAPI.cancel(id); toast.success('Cancelled'); load(); } catch {}
  };

  const getBadge = (status) => {
    const map = { ACTIVE:'badge-green', EXPIRED:'badge-red', CANCELLED:'badge-red', PAUSED:'badge-yellow' };
    return map[status] || 'badge-blue';
  };

  const filtered = subs.filter(s => {
    const name = `${s.member?.firstName} ${s.member?.lastName} ${s.member?.email}`.toLowerCase();
    return name.includes(search.toLowerCase());
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="page-title">SUBSCRIPTIONS</h1><p className="page-subtitle">{subs.length} total subscriptions</p></div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ New Subscription</button>
      </div>

      <div className="card">
        <div className="search-bar mb-4">
          <span className="search-icon">🔍</span>
          <input className="form-input" placeholder="Search by member..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>Member</th><th>Plan</th><th>Start</th><th>End</th><th>Amount</th><th>Payment</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map(s => (
                <tr key={s.id}>
                  <td>{s.member?.firstName} {s.member?.lastName}</td>
                  <td>{s.plan?.name}</td>
                  <td>{s.startDate}</td>
                  <td>{s.endDate}</td>
                  <td>₹{s.amountPaid}</td>
                  <td><span className="badge badge-blue">{s.paymentMethod}</span></td>
                  <td><span className={`badge ${getBadge(s.status)}`}>{s.status}</span></td>
                  <td>
                    {s.status === 'ACTIVE' && <button className="btn btn-sm btn-danger" onClick={() => cancel(s.id)}>Cancel</button>}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={8} style={{textAlign:'center',color:'var(--text-muted)',padding:'40px'}}>No subscriptions found</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">NEW SUBSCRIPTION</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="flex flex-col gap-3 mb-4">
                <div className="form-group">
                  <label className="form-label">Member</label>
                  <select className="form-input" value={form.memberId} onChange={e => setForm({...form,memberId:e.target.value})} required>
                    <option value="">Select member...</option>
                    {members.map(m => <option key={m.id} value={m.id}>{m.firstName} {m.lastName} ({m.email})</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Plan</label>
                  <select className="form-input" value={form.planId} onChange={e => setForm({...form,planId:e.target.value})} required>
                    <option value="">Select plan...</option>
                    {plans.map(p => <option key={p.id} value={p.id}>{p.name} — ₹{p.discountedPrice || p.price}</option>)}
                  </select>
                </div>
                <div className="grid-2 gap-3">
                  <div className="form-group"><label className="form-label">Start Date</label><input type="date" className="form-input" value={form.startDate} onChange={e => setForm({...form,startDate:e.target.value})} required /></div>
                  <div className="form-group"><label className="form-label">Amount Paid (₹)</label><input type="number" className="form-input" value={form.amountPaid} onChange={e => setForm({...form,amountPaid:e.target.value})} /></div>
                  <div className="form-group">
                    <label className="form-label">Payment Method</label>
                    <select className="form-input" value={form.paymentMethod} onChange={e => setForm({...form,paymentMethod:e.target.value})}>
                      {['CASH','CARD','UPI','BANK_TRANSFER'].map(m => <option key={m}>{m}</option>)}
                    </select>
                  </div>
                  <div className="form-group"><label className="form-label">Transaction ID</label><input className="form-input" value={form.transactionId} onChange={e => setForm({...form,transactionId:e.target.value})} /></div>
                </div>
                <div className="form-group"><label className="form-label">Notes</label><textarea className="form-input" rows={2} value={form.notes} onChange={e => setForm({...form,notes:e.target.value})} /></div>
              </div>
              <div className="flex gap-3">
                <button type="submit" className="btn btn-primary" style={{flex:1}}>Create Subscription</button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
