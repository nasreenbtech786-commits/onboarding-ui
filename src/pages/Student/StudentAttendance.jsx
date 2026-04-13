import { C, T } from "../../theme";
const subjects = [
  { name:'Data Structures',   present:46, total:50 },
  { name:'DBMS',              present:41, total:48 },
  { name:'Operating Systems', present:44, total:46 },
  { name:'Computer Networks', present:38, total:50 },
  { name:'Mathematics',       present:45, total:48 },
];
export default function StudentAttendance() {
  return (
    <div>
      <h2 style={T.pageTitle}>Attendance</h2>
      <p style={T.pageSub}>Track your class attendance subject-wise.</p>
      <div style={T.card}>
        {subjects.map((sub,i)=>{
          const pct   = Math.round((sub.present/sub.total)*100);
          const color = pct>=85?C.green:pct>=75?C.yellow:C.red;
          return (
            <div key={i} style={{ marginBottom:'20px' }}>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'8px' }}>
                <span style={{ fontSize:'13px', color:C.text }}>{sub.name}</span>
                <div style={{ display:'flex', gap:'12px', alignItems:'center' }}>
                  <span style={{ fontSize:'12px', color:C.textMuted }}>{sub.present}/{sub.total}</span>
                  <span style={{ ...T.badge(color), fontFamily:"'Courier New',monospace" }}>{pct}%</span>
                </div>
              </div>
              <div style={{ height:'8px', background:C.cardBorder, borderRadius:'999px' }}>
                <div style={{ width:`${pct}%`, height:'100%', background:color, borderRadius:'999px' }} />
              </div>
            </div>
          );
        })}
        <div style={{ marginTop:'10px', padding:'14px', background:C.inputBg, borderRadius:'10px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <span style={{ fontSize:'13px', color:C.textDim }}>Overall Attendance</span>
          <span style={{ fontFamily:"'Courier New',monospace", fontSize:'20px', color:C.green }}>92%</span>
        </div>
      </div>
    </div>
  );
}