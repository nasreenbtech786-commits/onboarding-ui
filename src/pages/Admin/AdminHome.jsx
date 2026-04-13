import { C, T } from "../../theme";
export default function AdminHome() {
  const stats = [
    { label:'Total Students',    value:'1,284', color:C.accent, icon:'🎓' },
    { label:'Active Today',      value:'342',   color:C.green,  icon:'🟢' },
    { label:'Pending Fees',      value:'87',    color:C.red,    icon:'💰' },
    { label:'Events This Month', value:'6',     color:C.yellow, icon:'🎯' },
  ];
  const activity = [
    { msg:'New student registered',    time:'9:14 AM', color:C.green  },
    { msg:'Announcement posted',       time:'8:52 AM', color:C.accent },
    { msg:'Fee reminder sent (87)',    time:'8:30 AM', color:C.yellow },
    { msg:'Report exported by Admin',  time:'8:10 AM', color:C.purple },
  ];
  const depts = [
    { name:'Computer Science', count:320, pct:80 },
    { name:'Electronics',      count:280, pct:70 },
    { name:'Mechanical',       count:240, pct:60 },
    { name:'Civil',            count:180, pct:45 },
  ];
  return (
    <div>
      <h2 style={T.pageTitle}>Admin Dashboard 🛡</h2>
      <p style={T.pageSub}>College system overview and quick stats.</p>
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
          <h3 style={{ fontFamily:"'Courier New',monospace", fontSize:'13px', color:C.text, margin:'0 0 16px' }}>🕐 Recent Activity</h3>
          {activity.map((a,i)=>(
            <div key={i} style={{ display:'flex', gap:'12px', alignItems:'center', marginBottom:'14px' }}>
              <div style={{ width:'7px', height:'7px', borderRadius:'50%', background:a.color, flexShrink:0 }} />
              <div style={{ flex:1, fontSize:'12px', color:C.textDim }}>{a.msg}</div>
              <span style={{ fontSize:'11px', color:C.textMuted }}>{a.time}</span>
            </div>
          ))}
        </div>
        <div style={T.card}>
          <h3 style={{ fontFamily:"'Courier New',monospace", fontSize:'13px', color:C.text, margin:'0 0 16px' }}>📊 Dept. Breakdown</h3>
          {depts.map((d,i)=>(
            <div key={i} style={{ marginBottom:'14px' }}>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:'12px', marginBottom:'5px' }}>
                <span style={{ color:C.textDim }}>{d.name}</span>
                <span style={{ color:C.accent, fontFamily:"'Courier New',monospace" }}>{d.count}</span>
              </div>
              <div style={{ height:'5px', background:C.cardBorder, borderRadius:'999px' }}>
                <div style={{ width:`${d.pct}%`, height:'100%', background:C.purple, borderRadius:'999px' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}