import { useState } from "react";
import { C, T } from "../../theme";
import StudentHome          from "./StudentHome";
import StudentMarks         from "./StudentMarks";
import StudentAttendance    from "./StudentAttendance";
import StudentTimetable     from "./StudentTimetable";
import StudentActivities    from "./StudentActivities";
import StudentFees          from "./StudentFees";
import StudentNotifications from "./StudentNotifications";

const NAV = [
  { id:'home',          icon:'🏠', label:'Home'           },
  { id:'marks',         icon:'📝', label:'Marks & Grades' },
  { id:'attendance',    icon:'📅', label:'Attendance'     },
  { id:'timetable',     icon:'🕐', label:'Timetable'      },
  { id:'activities',    icon:'🎯', label:'Activities'     },
  { id:'fees',          icon:'💰', label:'Fee Status'     },
  { id:'notifications', icon:'🔔', label:'Notifications'  },
];

export default function StudentDashboard({ user, onLogout }) {
  const [page, setPage] = useState('home');
  const pages = { home:<StudentHome user={user}/>, marks:<StudentMarks/>, attendance:<StudentAttendance/>, timetable:<StudentTimetable/>, activities:<StudentActivities/>, fees:<StudentFees/>, notifications:<StudentNotifications/> };

  return (
    <div style={{ display:'flex', minHeight:'100vh', background:C.bg }}>
      <div style={T.sidebar}>
        <div style={{ padding:'24px 20px 18px', borderBottom:`1px solid ${C.cardBorder}` }}>
          <div style={{ fontFamily:"'Courier New',monospace", fontSize:'16px', color:C.accent, fontWeight:'bold' }}>🎓 CAMPUS</div>
          <div style={{ fontSize:'10px', color:C.textMuted, letterSpacing:'2px', marginTop:'2px' }}>STUDENT PORTAL</div>
        </div>
        <div style={{ padding:'10px 0', flex:1 }}>
          {NAV.map(n=>(
            <div key={n.id} style={T.navItem(page===n.id, C.accent)} onClick={()=>setPage(n.id)}>
              <span>{n.icon}</span><span>{n.label}</span>
            </div>
          ))}
        </div>
        <div style={{ padding:'14px', borderTop:`1px solid ${C.cardBorder}` }}>
          <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'10px' }}>
            <div style={{ width:'36px', height:'36px', borderRadius:'50%', background:`linear-gradient(135deg,${C.accent},${C.purple})`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'15px', flexShrink:0 }}>{user.name[0]}</div>
            <div>
              <div style={{ fontSize:'12px', color:C.text, fontWeight:'600' }}>{user.name}</div>
              <div style={{ fontSize:'10px', color:C.textMuted }}>{user.rollNo}</div>
            </div>
          </div>
          <button style={{ ...T.btnGhost, width:'100%', fontSize:'12px', padding:'8px' }} onClick={onLogout}>Sign Out</button>
        </div>
      </div>
      <div style={{ flex:1, display:'flex', flexDirection:'column' }}>
        <div style={T.topbar}>
          <span style={{ fontFamily:"'Courier New',monospace", fontSize:'13px', color:C.text }}>{NAV.find(n=>n.id===page)?.label}</span>
          <div style={{ display:'flex', alignItems:'center', gap:'14px' }}>
            <span style={T.badge(C.green)}>🎓 Student</span>
            <span style={{ fontSize:'12px', color:C.textMuted }}>{user.dept} · {user.year}</span>
          </div>
        </div>
        <div style={{ flex:1, padding:'26px', overflowY:'auto' }}>{pages[page]}</div>
      </div>
    </div>
  );
}