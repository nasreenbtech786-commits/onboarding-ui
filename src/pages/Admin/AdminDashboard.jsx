import { useState } from "react";
import { C, T } from "../../theme";
import AdminHome          from "./AdminHome";
import AdminStudents      from "./AdminStudents";
import AdminAddUser       from "./AdminAddUser";
import AdminReports       from "./AdminReports";
import AdminAnnouncements from "./AdminAnnouncements";
import AdminSettings      from "./AdminSettings";

const NAV = [
  { id:'home',          icon:'🏠', label:'Dashboard'        },
  { id:'students',      icon:'🎓', label:'Manage Students'  },
  { id:'adduser',       icon:'➕', label:'Add / Remove Users'},
  { id:'reports',       icon:'📊', label:'View Reports'     },
  { id:'announcements', icon:'📢', label:'Announcements'    },
  { id:'settings',      icon:'⚙️', label:'System Settings'  },
];

export default function AdminDashboard({ user, onLogout }) {
  const [page, setPage] = useState('home');
  const pages = { home:<AdminHome/>, students:<AdminStudents/>, adduser:<AdminAddUser/>, reports:<AdminReports/>, announcements:<AdminAnnouncements/>, settings:<AdminSettings/> };
  return (
    <div style={{ display:'flex', minHeight:'100vh', background:C.bg }}>
      <div style={T.sidebar}>
        <div style={{ padding:'24px 20px 18px', borderBottom:`1px solid ${C.cardBorder}` }}>
          <div style={{ fontFamily:"'Courier New',monospace", fontSize:'16px', color:C.purple, fontWeight:'bold' }}>🛡 CAMPUS</div>
          <div style={{ fontSize:'10px', color:C.textMuted, letterSpacing:'2px', marginTop:'2px' }}>ADMIN CONTROL</div>
        </div>
        <div style={{ padding:'10px 0', flex:1 }}>
          {NAV.map(n=>(
            <div key={n.id} style={T.navItem(page===n.id, C.purple)} onClick={()=>setPage(n.id)}>
              <span>{n.icon}</span><span>{n.label}</span>
            </div>
          ))}
        </div>
        <div style={{ padding:'14px', borderTop:`1px solid ${C.cardBorder}` }}>
          <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'10px' }}>
            <div style={{ width:'36px', height:'36px', borderRadius:'50%', background:`linear-gradient(135deg,${C.purple},${C.red})`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'15px', flexShrink:0 }}>A</div>
            <div>
              <div style={{ fontSize:'12px', color:C.text, fontWeight:'600' }}>Super Admin</div>
              <div style={{ fontSize:'10px', color:C.textMuted }}>admin@college.com</div>
            </div>
          </div>
          <button style={{ ...T.btnGhost, width:'100%', fontSize:'12px', padding:'8px' }} onClick={onLogout}>Sign Out</button>
        </div>
      </div>
      <div style={{ flex:1, display:'flex', flexDirection:'column' }}>
        <div style={T.topbar}>
          <span style={{ fontFamily:"'Courier New',monospace", fontSize:'13px', color:C.text }}>{NAV.find(n=>n.id===page)?.label}</span>
          <div style={{ display:'flex', gap:'14px', alignItems:'center' }}>
            <span style={T.badge(C.purple)}>🛡 Admin</span>
            <span style={{ fontSize:'12px', color:C.textMuted }}>Full Access</span>
          </div>
        </div>
        <div style={{ flex:1, padding:'26px', overflowY:'auto' }}>{pages[page]}</div>
      </div>
    </div>
  );
}