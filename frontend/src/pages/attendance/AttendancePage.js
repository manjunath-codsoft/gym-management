import React, { useEffect, useState } from 'react';
import { attendanceAPI, userAPI } from '../../api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export default function AttendancePage() {
  const { user, isAdmin, isTrainer, isMember } = useAuth();
  const [today, setToday] = useState([]);
  const [myAttendance, setMyAttendance] = useState([]);
  const [members, setMembers] = useState([]);
  const [selectedMember, setSelectedMember] = useState('');

  useEffect(() => { load(); }, []);

  const load = async () => {
    try {
      if (isAdmin() || isTrainer()) {
        const [t, m] = await Promise.all([attendanceAPI.getToday(), userAPI.getMembers()]);
        setToday(t.data); setMembers(m.data);
      } else {
        const a = await attendanceAPI.getByMember(user.userId);
        setMyAttendance(a.data);
      }
    } catch {}
  };

  const checkIn = async (memberId) => {
    try { await attendanceAPI.checkIn(memberId); toast.success('Checked in!'); load(); }
    catch(err) { toast.error(err.response?.data?.error || 'Failed'); }
  };

  const checkOut = async (memberId) => {
    try { await attendanceAPI.checkOut(memberId); toast.success('Checked out!'); load(); }
    catch(err) { toast.error(err.response?.data?.error || 'Failed'); }
  };

  const checkedInIds = new Set(today.map(a => a.member?.id));

  return (
    <div>
      <div className="mb-6">
        <h1 className="page-title">ATTENDANCE</h1>
        <p className="page-subtitle">{isAdmin() || isTrainer() ? `${today.length} checked in today` : 'Your attendance history'}</p>
      </div>

      {isMember() && (
        <>
          <div className="card mb-4">
            <h3 style={{fontWeight:700,marginBottom:16}}>Today's Actions</h3>
            <div className="flex gap-3">
              <button className="btn btn-primary" onClick={() => checkIn(user.userId)}>✅ Check In</button>
              <button className="btn btn-secondary" onClick={() => checkOut(user.userId)}>🚪 Check Out</button>
            </div>
          </div>
          <div className="card">
            <h3 style={{fontWeight:700,marginBottom:16}}>Attendance History</h3>
            <div className="table-wrapper">
              <table>
                <thead><tr><th>Date</th><th>Check In</th><th>Check Out</th></tr></thead>
                <tbody>
                  {myAttendance.map(a => (
                    <tr key={a.id}>
                      <td>{a.date}</td>
                      <td>{a.checkIn || '—'}</td>
                      <td>{a.checkOut || '—'}</td>
                    </tr>
                  ))}
                  {myAttendance.length === 0 && <tr><td colSpan={3} style={{textAlign:'center',color:'var(--text-muted)',padding:'40px'}}>No attendance records</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {(isAdmin() || isTrainer()) && (
        <>
          <div className="card mb-4">
            <h3 style={{fontWeight:700,marginBottom:16}}>Manual Check-In/Out</h3>
            <div className="flex gap-3 items-center">
              <select className="form-input" style={{maxWidth:300}} value={selectedMember} onChange={e => setSelectedMember(e.target.value)}>
                <option value="">Select member...</option>
                {members.map(m => <option key={m.id} value={m.id}>{m.firstName} {m.lastName}</option>)}
              </select>
              <button className="btn btn-primary" disabled={!selectedMember} onClick={() => checkIn(selectedMember)}>Check In</button>
              <button className="btn btn-secondary" disabled={!selectedMember} onClick={() => checkOut(selectedMember)}>Check Out</button>
            </div>
          </div>

          <div className="card">
            <h3 style={{fontWeight:700,marginBottom:16}}>Today's Attendance ({today.length})</h3>
            <div className="table-wrapper">
              <table>
                <thead><tr><th>Member</th><th>Check In</th><th>Check Out</th><th>Duration</th></tr></thead>
                <tbody>
                  {today.map(a => {
                    let duration = '—';
                    if (a.checkIn && a.checkOut) {
                      const [ih,im] = a.checkIn.split(':').map(Number);
                      const [oh,om] = a.checkOut.split(':').map(Number);
                      const mins = (oh*60+om)-(ih*60+im);
                      duration = `${Math.floor(mins/60)}h ${mins%60}m`;
                    }
                    return (
                      <tr key={a.id}>
                        <td>{a.member?.firstName} {a.member?.lastName}</td>
                        <td>{a.checkIn || '—'}</td>
                        <td>{a.checkOut || <span className="badge badge-green">Present</span>}</td>
                        <td>{duration}</td>
                      </tr>
                    );
                  })}
                  {today.length === 0 && <tr><td colSpan={4} style={{textAlign:'center',color:'var(--text-muted)',padding:'40px'}}>No check-ins today</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
