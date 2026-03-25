import React, { useEffect, useState } from 'react';
import { announcementAPI } from '../../api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export default function AnnouncementsPage() {
  const { isAdmin } = useAuth();
  const [announcements, setAnnouncements] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title:'', content:'', targetAudience:'ALL', active:true, expiresAt:'' });

  useEffect(() => { load(); }, []);
  const load = async () => {
    try {
      const r = isAdmin() ? await announcementAPI.getAll() : await announcementAPI.getActive();
      setAnnouncements(r.data);
    } catch {}
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await announcementAPI.create({ ...form, expiresAt: form.expiresAt || null });
      toast.success('Announcement posted!'); setShowModal(false);
      setForm({ title:'', content:'', targetAudience:'ALL', active:true, expiresAt:'' });
      load();
    } catch(err) { toast.error(err.response?.data?.error || 'Failed'); }
  };

  const deleteAnn = async (id) => {
    if (!window.confirm('Delete this announcement?')) return;
    try { await announcementAPI.delete(id); toast.success('Deleted'); load(); } catch {}
  };

  const audienceColor = { ALL:'badge-orange', MEMBERS:'badge-blue', TRAINERS:'badge-purple' };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="page-title">ANNOUNCEMENTS</h1><p className="page-subtitle">{announcements.length} announcements</p></div>
        {isAdmin() && <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Post Announcement</button>}
      </div>

      <div className="flex flex-col gap-4">
        {announcements.map(a => (
          <div key={a.id} className="card" style={{borderLeft:'3px solid var(--accent)'}}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <h3 style={{fontWeight:700}}>{a.title}</h3>
                <span className={`badge ${audienceColor[a.targetAudience] || 'badge-blue'}`}>{a.targetAudience}</span>
                {!a.active && <span className="badge badge-red">Inactive</span>}
              </div>
              {isAdmin() && <button className="btn btn-sm btn-danger" onClick={() => deleteAnn(a.id)}>Delete</button>}
            </div>
            <p style={{color:'var(--text-secondary)',lineHeight:1.6}}>{a.content}</p>
            <div style={{fontSize:'0.75rem',color:'var(--text-muted)',marginTop:8}}>
              Posted by {a.createdBy?.firstName} {a.createdBy?.lastName}
              {a.expiresAt && ` · Expires ${new Date(a.expiresAt).toLocaleDateString()}`}
            </div>
          </div>
        ))}
        {announcements.length === 0 && <div className="empty-state"><h3>No announcements</h3></div>}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">NEW ANNOUNCEMENT</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="flex flex-col gap-3 mb-4">
                <div className="form-group"><label className="form-label">Title</label><input className="form-input" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required /></div>
                <div className="form-group"><label className="form-label">Content</label><textarea className="form-input" rows={4} value={form.content} onChange={e=>setForm({...form,content:e.target.value})} required /></div>
                <div className="grid-2 gap-3">
                  <div className="form-group"><label className="form-label">Target Audience</label>
                    <select className="form-input" value={form.targetAudience} onChange={e=>setForm({...form,targetAudience:e.target.value})}>
                      {['ALL','MEMBERS','TRAINERS'].map(t=><option key={t}>{t}</option>)}
                    </select>
                  </div>
                  <div className="form-group"><label className="form-label">Expires At (optional)</label><input type="datetime-local" className="form-input" value={form.expiresAt} onChange={e=>setForm({...form,expiresAt:e.target.value})} /></div>
                </div>
              </div>
              <div className="flex gap-3">
                <button type="submit" className="btn btn-primary" style={{flex:1}}>Post Announcement</button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
