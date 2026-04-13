import { C, T } from "../../theme";
import { TIMETABLE } from "../../data/mockData";
export default function StudentTimetable() {
  return (
    <div>
      <h2 style={T.pageTitle}>Timetable / Schedule</h2>
      <p style={T.pageSub}>Your weekly class schedule.</p>
      <div style={{ display:'flex', flexDirection:'column', gap:'12px' }}>
        {TIMETABLE.map((row,i)=>(
          <div key={i} style={{ ...T.card, display:'flex', alignItems:'center', gap:'20px', padding:'16px 22px' }}>
            <div style={{ width:'90px', flexShrink:0 }}>
              <span style={{ fontFamily:"'Courier New',monospace", fontSize:'13px', color:C.accent }}>{row.day}</span>
            </div>
            <div style={{ display:'flex', gap:'10px', flexWrap:'wrap' }}>
              {row.subjects.map((sub,j)=>(
                <span key={j} style={{ padding:'6px 12px', background:C.accentSoft, border:`1px solid ${C.accent}44`, borderRadius:'6px', fontSize:'12px', color:C.textDim }}>{sub}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}