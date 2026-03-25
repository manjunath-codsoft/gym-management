import React, { useEffect, useState } from 'react';
import { workoutAPI, userAPI } from '../../api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const MUSCLE_GROUPS = ['CHEST','BACK','LEGS','SHOULDERS','ARMS','CORE','FULL_BODY'];
const CATEGORIES = ['STRENGTH','CARDIO','FLEXIBILITY','BALANCE'];
const DAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];

export default function WorkoutPage() {
  const { user, isAdmin, isTrainer } = useAuth();
  const [routines, setRoutines] = useState([]);
  const [members, setMembers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ title:'', description:'', difficulty:'BEGINNER', goal:'MUSCLE_GAIN', durationWeeks:4, exercises:[] });

  useEffect(() => { load(); }, []);
  const load = async () => {
    try {
      let r;
      if (isAdmin()) r = await workoutAPI.getAll();
      else if (isTrainer()) r = await workoutAPI.getByTrainer(user.userId);
      else r = await workoutAPI.getByMember(user.userId);
      setRoutines(r.data);
      if (isAdmin() || isTrainer()) { const m = await userAPI.getMembers(); setMembers(m.data); }
    } catch {}
  };

  const addEx = () => setForm(f => ({ ...f, exercises: [...f.exercises, { name:'', muscleGroup:'CHEST', category:'STRENGTH', sets:3, reps:12, weight:'', unit:'KG', restSeconds:60, dayOfWeek:1, instructions:'' }] }));
  const updateEx = (i, k, v) => setForm(f => { const ex = [...f.exercises]; ex[i]={...ex[i],[k]:v}; return {...f,exercises:ex}; });
  const removeEx = (i) => setForm(f => ({ ...f, exercises: f.exercises.filter((_,idx)=>idx!==i) }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await workoutAPI.create(form, isAdmin()||isTrainer() ? user.userId : null, selected||null);
      toast.success('Workout routine created!'); setShowModal(false); load();
    } catch(err) { toast.error(err.response?.data?.error || 'Failed'); }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="page-title">WORKOUT ROUTINES</h1><p className="page-subtitle">{routines.length} routines</p></div>
        {(isAdmin() || isTrainer()) && <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ New Routine</button>}
      </div>

      <div className="grid-2 gap-4">
        {routines.map(r => (
          <div key={r.id} className="card">
            <div className="flex items-center justify-between mb-3">
              <h3 style={{fontWeight:700}}>{r.title}</h3>
              <div className="flex gap-2">
                <span className="badge badge-purple">{r.difficulty}</span>
                <span className="badge badge-orange">{r.goal}</span>
              </div>
            </div>
            {r.description && <p style={{fontSize:'0.85rem',color:'var(--text-muted)',marginBottom:12}}>{r.description}</p>}
            <div style={{fontSize:'0.8rem',color:'var(--text-muted)',marginBottom:12}}>{r.durationWeeks} weeks</div>
            {r.exercises && r.exercises.length > 0 && (
              <div>
                <div style={{color:'var(--text-muted)',fontSize:'0.75rem',fontWeight:600,marginBottom:6}}>EXERCISES ({r.exercises.length})</div>
                {r.exercises.slice(0,4).map((ex,i) => (
                  <div key={i} style={{display:'flex',justifyContent:'space-between',padding:'5px 0',borderBottom:'1px solid var(--border)',fontSize:'0.82rem'}}>
                    <span style={{color:'var(--text-primary)'}}>{ex.name}</span>
                    <span style={{color:'var(--accent)'}}>{ex.muscleGroup}</span>
                    <span style={{color:'var(--text-muted)'}}>{ex.sets}×{ex.reps} {ex.weight ? `@${ex.weight}${ex.unit}` : ''}</span>
                    <span style={{color:'var(--text-muted)'}}>Day {ex.dayOfWeek}</span>
                  </div>
                ))}
                {r.exercises.length > 4 && <div style={{fontSize:'0.75rem',color:'var(--text-muted)',marginTop:4}}>+{r.exercises.length-4} more</div>}
              </div>
            )}
            {r.trainer && <div style={{fontSize:'0.78rem',color:'var(--text-muted)',marginTop:8}}>Trainer: {r.trainer.firstName} {r.trainer.lastName}</div>}
          </div>
        ))}
        {routines.length === 0 && <div className="empty-state" style={{gridColumn:'1/-1'}}><h3>No workout routines yet</h3></div>}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" style={{maxWidth:680}} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">NEW ROUTINE</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="flex flex-col gap-3 mb-4">
                <div className="grid-2 gap-3">
                  <div className="form-group"><label className="form-label">Title</label><input className="form-input" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required /></div>
                  <div className="form-group"><label className="form-label">Difficulty</label>
                    <select className="form-input" value={form.difficulty} onChange={e=>setForm({...form,difficulty:e.target.value})}>
                      {['BEGINNER','INTERMEDIATE','ADVANCED'].map(d=><option key={d}>{d}</option>)}
                    </select>
                  </div>
                  <div className="form-group"><label className="form-label">Goal</label>
                    <select className="form-input" value={form.goal} onChange={e=>setForm({...form,goal:e.target.value})}>
                      {['WEIGHT_LOSS','MUSCLE_GAIN','ENDURANCE','FLEXIBILITY'].map(g=><option key={g}>{g}</option>)}
                    </select>
                  </div>
                  <div className="form-group"><label className="form-label">Duration (weeks)</label><input type="number" className="form-input" value={form.durationWeeks} onChange={e=>setForm({...form,durationWeeks:e.target.value})} /></div>
                </div>
                <div className="form-group"><label className="form-label">Description</label><textarea className="form-input" rows={2} value={form.description} onChange={e=>setForm({...form,description:e.target.value})} /></div>
                {(isAdmin()||isTrainer()) && (
                  <div className="form-group"><label className="form-label">Assign to Member</label>
                    <select className="form-input" value={selected||''} onChange={e=>setSelected(e.target.value||null)}>
                      <option value="">None</option>
                      {members.map(m=><option key={m.id} value={m.id}>{m.firstName} {m.lastName}</option>)}
                    </select>
                  </div>
                )}
                <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
                  <label className="form-label">EXERCISES</label>
                  <button type="button" className="btn btn-sm btn-secondary" onClick={addEx}>+ Add Exercise</button>
                </div>
                {form.exercises.map((ex,i) => (
                  <div key={i} style={{background:'var(--bg-secondary)',borderRadius:8,padding:12,display:'flex',flexDirection:'column',gap:8}}>
                    <div className="grid-2 gap-2">
                      <div className="form-group"><label className="form-label">Name</label><input className="form-input" value={ex.name} onChange={e=>updateEx(i,'name',e.target.value)} required /></div>
                      <div className="form-group"><label className="form-label">Muscle Group</label>
                        <select className="form-input" value={ex.muscleGroup} onChange={e=>updateEx(i,'muscleGroup',e.target.value)}>
                          {MUSCLE_GROUPS.map(m=><option key={m}>{m}</option>)}
                        </select>
                      </div>
                      <div className="form-group"><label className="form-label">Category</label>
                        <select className="form-input" value={ex.category} onChange={e=>updateEx(i,'category',e.target.value)}>
                          {CATEGORIES.map(c=><option key={c}>{c}</option>)}
                        </select>
                      </div>
                      <div className="form-group"><label className="form-label">Day of Week</label>
                        <select className="form-input" value={ex.dayOfWeek} onChange={e=>updateEx(i,'dayOfWeek',parseInt(e.target.value))}>
                          {DAYS.map((d,idx)=><option key={idx+1} value={idx+1}>{d}</option>)}
                        </select>
                      </div>
                    </div>
                    <div style={{display:'flex',gap:8}}>
                      {[['sets','Sets'],['reps','Reps'],['weight','Weight'],['restSeconds','Rest(s)']].map(([k,l])=>(
                        <div className="form-group" key={k} style={{flex:1}}><label className="form-label">{l}</label><input type="number" className="form-input" value={ex[k]} onChange={e=>updateEx(i,k,e.target.value)} /></div>
                      ))}
                      <div className="form-group" style={{flex:1}}><label className="form-label">Unit</label>
                        <select className="form-input" value={ex.unit} onChange={e=>updateEx(i,'unit',e.target.value)}>
                          {['KG','LBS','BODYWEIGHT'].map(u=><option key={u}>{u}</option>)}
                        </select>
                      </div>
                    </div>
                    <button type="button" className="btn btn-sm btn-danger" style={{alignSelf:'flex-end'}} onClick={()=>removeEx(i)}>Remove</button>
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <button type="submit" className="btn btn-primary" style={{flex:1}}>Create Routine</button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
