import React, { useEffect, useState } from 'react';
import { dietAPI, userAPI } from '../../api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export default function DietPlansPage() {
  const { user, isAdmin, isTrainer, isMember } = useAuth();
  const [plans, setPlans] = useState([]);
  const [members, setMembers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ title:'', description:'', goal:'MUSCLE_GAIN', totalCalories:'', protein:'', carbs:'', fats:'', meals:[] });

  useEffect(() => { load(); }, []);
  const load = async () => {
    try {
      let r;
      if (isAdmin()) r = await dietAPI.getAll();
      else if (isTrainer()) r = await dietAPI.getByTrainer(user.userId);
      else r = await dietAPI.getByMember(user.userId);
      setPlans(r.data);
      if (isAdmin() || isTrainer()) { const m = await userAPI.getMembers(); setMembers(m.data); }
    } catch {}
  };

  const addMeal = () => setForm(f => ({ ...f, meals: [...f.meals, { mealType:'BREAKFAST', name:'', foodItems:'', calories:'', protein:'', carbs:'', fats:'', timing:'', dayOfWeek:'' }] }));
  const updateMeal = (i, k, v) => setForm(f => { const meals = [...f.meals]; meals[i] = {...meals[i],[k]:v}; return {...f,meals}; });
  const removeMeal = (i) => setForm(f => ({ ...f, meals: f.meals.filter((_,idx)=>idx!==i) }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await dietAPI.create(form, isAdmin() || isTrainer() ? user.userId : null, selected || null);
      toast.success('Diet plan created!'); setShowModal(false); load();
    } catch(err) { toast.error(err.response?.data?.error || 'Failed'); }
  };

  const MEAL_TYPES = ['BREAKFAST','LUNCH','DINNER','SNACK','PRE_WORKOUT','POST_WORKOUT'];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="page-title">DIET PLANS</h1><p className="page-subtitle">{plans.length} plans</p></div>
        {(isAdmin() || isTrainer()) && <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ New Plan</button>}
      </div>

      <div className="grid-2 gap-4">
        {plans.map(p => (
          <div key={p.id} className="card">
            <div className="flex items-center justify-between mb-3">
              <h3 style={{fontWeight:700}}>{p.title}</h3>
              <span className="badge badge-orange">{p.goal}</span>
            </div>
            {p.description && <p style={{fontSize:'0.85rem',color:'var(--text-muted)',marginBottom:12}}>{p.description}</p>}
            <div className="grid-4 gap-2 mb-3">
              {[['🔥',p.totalCalories,'kcal'],['🥩',p.protein,'g protein'],['🌾',p.carbs,'g carbs'],['🧈',p.fats,'g fat']].map(([icon,val,unit],i) => (
                <div key={i} style={{textAlign:'center',background:'var(--bg-secondary)',borderRadius:8,padding:'8px 4px'}}>
                  <div style={{fontSize:'1.2rem'}}>{icon}</div>
                  <div style={{fontWeight:700,fontSize:'1rem'}}>{val||'—'}</div>
                  <div style={{fontSize:'0.7rem',color:'var(--text-muted)'}}>{unit}</div>
                </div>
              ))}
            </div>
            {p.meals && p.meals.length > 0 && (
              <div style={{fontSize:'0.8rem'}}>
                <div style={{color:'var(--text-muted)',marginBottom:6,fontWeight:600}}>MEALS ({p.meals.length})</div>
                {p.meals.map((m,i) => (
                  <div key={i} style={{display:'flex',justifyContent:'space-between',padding:'4px 0',borderBottom:'1px solid var(--border)'}}>
                    <span style={{color:'var(--accent)'}}>{m.mealType}</span>
                    <span style={{color:'var(--text-secondary)'}}>{m.name}</span>
                    <span style={{color:'var(--text-muted)'}}>{m.calories} kcal</span>
                  </div>
                ))}
              </div>
            )}
            {p.trainer && <div style={{fontSize:'0.78rem',color:'var(--text-muted)',marginTop:8}}>Trainer: {p.trainer.firstName} {p.trainer.lastName}</div>}
          </div>
        ))}
        {plans.length === 0 && <div className="empty-state" style={{gridColumn:'1/-1'}}><h3>No diet plans yet</h3></div>}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" style={{maxWidth:640}} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">NEW DIET PLAN</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="flex flex-col gap-3 mb-4">
                <div className="grid-2 gap-3">
                  <div className="form-group"><label className="form-label">Title</label><input className="form-input" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required /></div>
                  <div className="form-group"><label className="form-label">Goal</label>
                    <select className="form-input" value={form.goal} onChange={e=>setForm({...form,goal:e.target.value})}>
                      {['WEIGHT_LOSS','MUSCLE_GAIN','MAINTENANCE','ENDURANCE'].map(g=><option key={g}>{g}</option>)}
                    </select>
                  </div>
                </div>
                <div className="form-group"><label className="form-label">Description</label><textarea className="form-input" rows={2} value={form.description} onChange={e=>setForm({...form,description:e.target.value})} /></div>
                <div className="grid-4 gap-2">
                  {[['totalCalories','Calories'],['protein','Protein(g)'],['carbs','Carbs(g)'],['fats','Fats(g)']].map(([k,l])=>(
                    <div className="form-group" key={k}><label className="form-label">{l}</label><input type="number" className="form-input" value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})} /></div>
                  ))}
                </div>
                {(isAdmin() || isTrainer()) && (
                  <div className="form-group"><label className="form-label">Assign to Member</label>
                    <select className="form-input" value={selected||''} onChange={e=>setSelected(e.target.value||null)}>
                      <option value="">None</option>
                      {members.map(m=><option key={m.id} value={m.id}>{m.firstName} {m.lastName}</option>)}
                    </select>
                  </div>
                )}
                <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
                  <label className="form-label">MEALS</label>
                  <button type="button" className="btn btn-sm btn-secondary" onClick={addMeal}>+ Add Meal</button>
                </div>
                {form.meals.map((meal,i) => (
                  <div key={i} style={{background:'var(--bg-secondary)',borderRadius:8,padding:12,display:'flex',flexDirection:'column',gap:8}}>
                    <div className="grid-2 gap-2">
                      <div className="form-group"><label className="form-label">Type</label>
                        <select className="form-input" value={meal.mealType} onChange={e=>updateMeal(i,'mealType',e.target.value)}>
                          {MEAL_TYPES.map(t=><option key={t}>{t}</option>)}
                        </select>
                      </div>
                      <div className="form-group"><label className="form-label">Name</label><input className="form-input" value={meal.name} onChange={e=>updateMeal(i,'name',e.target.value)} /></div>
                    </div>
                    <div className="form-group"><label className="form-label">Food Items</label><input className="form-input" value={meal.foodItems} onChange={e=>updateMeal(i,'foodItems',e.target.value)} placeholder="e.g. Oats, Banana, Milk" /></div>
                    <div className="grid-4 gap-2">
                      {[['calories','kcal'],['protein','g pro'],['carbs','g carb'],['fats','g fat']].map(([k,l])=>(
                        <div className="form-group" key={k}><label className="form-label">{l}</label><input type="number" className="form-input" value={meal[k]} onChange={e=>updateMeal(i,k,e.target.value)} /></div>
                      ))}
                    </div>
                    <button type="button" className="btn btn-sm btn-danger" style={{alignSelf:'flex-end'}} onClick={()=>removeMeal(i)}>Remove</button>
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <button type="submit" className="btn btn-primary" style={{flex:1}}>Create Diet Plan</button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
