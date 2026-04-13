import { C, T } from "../../theme";
import { ANNOUNCEMENTS } from "../../data/mockData";
const pColor = { high:C.red, medium:C.yellow, low:C.green };

export default function StudentHome({ user }) {
  const stats = [
    { label:'Attendance', value:'92%',     color:C.green,  icon:'📅' },
    { label:'CGPA',       value:'8.6',     color:C.accent, icon:'📝' },
    { label:'Fee Status', value:'Paid',    color:C.green,  icon:'💰' },
    { label:'Activities', value:'2 Joined',color:C.yellow, icon:'🎯' },
  ];
  return (
    <div>
      <h2 style={T.pageTitle}>Welcome, {user.name} 👋</h2>
      <p style={T.pageSub}>Here's your academic overview for today.</p>
      <div style={{ display:'flex', gap:'14px', marginBottom:'20px', flexWrap:'wrap' }}>
        {stats.map(s=>(
          <div key={s.label} style={T.statCard(s.color)}>
            <div style={{ display:'flex', justifyContent:'space-between' }}>
              <div>
                <p style={{ fontSize:'10px', color:C.textMuted, textTransform:'uppercase', letterSpacing:'1px', margin:'0 0 8px' }}>{s.label}</p>
                <p style={{ fontFamily:"'Courier New',monospace", fontSize:'26px', color:C.text, margin:0 }}>{s.value}</p>
              </div>
              <span style={{ fontSize:'22px' }}>{s.icon}</span>
            </div>
          </div>
        ))}
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'16px' }}>
        <div style={T.card}>
          <h3 style={{ fontFamily:"'Courier New',monospace", fontSize:'13px', color:C.text, margin:'0 0 16px' }}>📢 Announcements</h3>
          {ANNOUNCEMENTS.map(a=>(
            <div key={a.id} style={{ marginBottom:'14px', paddingBottom:'14px', borderBottom:`1px solid ${C.cardBorder}` }}>
              <div style={{ display:'flex', justifyContent:'space-between', gap:'8px' }}>
                <p style={{ fontSize:'13px', color:C.text, margin:'0 0 4px' }}>{a.title}</p>
                <span style={T.badge(pColor[a.priority])}>{a.priority}</span>
              </div>
              <p style={{ fontSize:'11px', color:C.textMuted, margin:0 }}>{a.date}</p>
            </div>
          ))}
        </div>
        <div style={T.card}>
          <h3 style={{ fontFamily:"'Courier New',monospace", fontSize:'13px', color:C.text, margin:'0 0 16px' }}>📅 Today's Classes</h3>
          {['Data Structures — 9:00 AM','DBMS — 11:00 AM','OS Lab — 2:00 PM'].map((c,i)=>(
            <div key={i} style={{ display:'flex', alignItems:'center', gap:'12px', marginBottom:'16px' }}>
              <div style={{ width:'6px', height:'6px', borderRadius:'50%', background:C.accent, flexShrink:0 }} />
              <span style={{ fontSize:'13px', color:C.textDim }}>{c}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}