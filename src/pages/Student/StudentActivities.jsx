import { useState } from "react";
import { C, T } from "../../theme";
import { ACTIVITIES } from "../../data/mockData";
const typeColor   = { Tech:C.accent, Cultural:C.purple, Academic:C.cyan, Sports:C.green };
const statusColor = { Registered:C.green, Interested:C.yellow, 'Not Registered':C.textMuted };
export default function StudentActivities() {
  const [activities, setActivities] = useState(ACTIVITIES);
  const register = (i) => setActivities(prev=>prev.map((a,idx)=>idx===i?{...a,status:'Registered'}:a));
  return (
    <div>
      <h2 style={T.pageTitle}>Activities & Events</h2>
      <p style={T.pageSub}>Upcoming college events and your registration status.</p>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'14px' }}>
        {activities.map((a,i)=>(
          <div key={i} style={{ ...T.card, borderTop:`3px solid ${typeColor[a.type]}` }}>
            <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'10px' }}>
              <span style={T.badge(typeColor[a.type])}>{a.type}</span>
              <span style={{ fontSize:'11px', color:C.textMuted }}>📅 {a.date}</span>
            </div>
            <h3 style={{ fontSize:'14px', color:C.text, margin:'0 0 12px' }}>{a.name}</h3>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
              <span style={T.badge(statusColor[a.status])}>{a.status}</span>
              {a.status==='Not Registered' && <button style={{ ...T.btn(C.accent), padding:'6px 14px', fontSize:'11px' }} onClick={()=>register(i)}>Register</button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}