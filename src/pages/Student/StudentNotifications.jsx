import { C, T } from "../../theme";
import { NOTIFICATIONS } from "../../data/mockData";
const typeColor = { info:C.accent, success:C.green, warning:C.yellow };
export default function StudentNotifications() {
  return (
    <div>
      <h2 style={T.pageTitle}>Notifications</h2>
      <p style={T.pageSub}>All your recent alerts and updates.</p>
      <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
        {NOTIFICATIONS.map((n,i)=>(
          <div key={i} style={{ ...T.card, display:'flex', alignItems:'flex-start', gap:'16px', padding:'18px 20px', borderLeft:`3px solid ${n.read?C.cardBorder:typeColor[n.type]}`, opacity:n.read?0.7:1 }}>
            <span style={{ fontSize:'20px', flexShrink:0 }}>{n.icon}</span>
            <div style={{ flex:1 }}>
              <p style={{ fontSize:'13px', color:C.text, margin:'0 0 4px', fontWeight:n.read?'400':'600' }}>{n.title}</p>
              <p style={{ fontSize:'11px', color:C.textMuted, margin:0 }}>{n.time}</p>
            </div>
            {!n.read && <div style={{ width:'8px', height:'8px', borderRadius:'50%', background:typeColor[n.type], flexShrink:0, marginTop:'4px' }} />}
          </div>
        ))}
      </div>
    </div>
  );
}