import { C, T } from "../../theme";
const months=['Oct','Nov','Dec','Jan','Feb','Mar'], vals=[210,340,290,420,380,460], max=Math.max(...vals);
export default function AdminReports() {
  return (
    <div>
      <h2 style={T.pageTitle}>View Reports</h2>
      <p style={T.pageSub}>College-wide analytics and performance data.</p>
      <div style={{ display:'flex', gap:'14px', marginBottom:'18px', flexWrap:'wrap' }}>
        {[{label:'Total Enrolled',val:'1,284',color:C.purple},{label:'Pass Rate',val:'94.2%',color:C.green},{label:'Fee Collection',val:'₹4.8Cr',color:C.accent},{label:'Avg Attendance',val:'87%',color:C.yellow}].map(r=>(
          <div key={r.label} style={T.statCard(r.color)}>
            <p style={{ fontSize:'10px', color:C.textMuted, textTransform:'uppercase', letterSpacing:'1px', margin:'0 0 8px' }}>{r.label}</p>
            <p style={{ fontFamily:"'Courier New',monospace", fontSize:'24px', color:r.color, margin:0 }}>{r.val}</p>
          </div>
        ))}
      </div>
      <div style={T.card}>
        <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'24px', alignItems:'center' }}>
          <h3 style={{ fontFamily:"'Courier New',monospace", fontSize:'13px', color:C.text, margin:0 }}>📈 Student Enrollment (Last 6 Months)</h3>
          <button style={{ ...T.btn(C.purple), padding:'9px 18px', fontSize:'12px' }}>Export PDF</button>
        </div>
        <div style={{ display:'flex', alignItems:'flex-end', gap:'14px', height:'150px', padding:'0 8px' }}>
          {months.map((m,i)=>(
            <div key={m} style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:'6px' }}>
              <span style={{ fontSize:'11px', color:C.purple, fontFamily:"'Courier New',monospace" }}>{vals[i]}</span>
              <div style={{ width:'100%', background:`linear-gradient(180deg,${C.purple},${C.accent})`, borderRadius:'6px 6px 0 0', height:`${(vals[i]/max)*120}px`, boxShadow:`0 4px 16px rgba(168,85,247,0.3)` }} />
              <span style={{ fontSize:'11px', color:C.textMuted }}>{m}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}