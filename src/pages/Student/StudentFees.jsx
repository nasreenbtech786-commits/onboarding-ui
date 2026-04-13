import { C, T } from "../../theme";
import { FEES } from "../../data/mockData";
export default function StudentFees() {
  return (
    <div>
      <h2 style={T.pageTitle}>Fee / Payment Status</h2>
      <p style={T.pageSub}>Track your fee payments and dues.</p>
      <div style={{ display:'flex', gap:'14px', marginBottom:'20px' }}>
        {[{label:'Total Fees',val:'₹82,500',color:C.accent},{label:'Paid',val:'₹80,000',color:C.green},{label:'Pending',val:'₹2,500',color:C.red}].map(f=>(
          <div key={f.label} style={T.statCard(f.color)}>
            <p style={{ fontSize:'10px', color:C.textMuted, textTransform:'uppercase', letterSpacing:'1px', margin:'0 0 8px' }}>{f.label}</p>
            <p style={{ fontFamily:"'Courier New',monospace", fontSize:'22px', color:f.color, margin:0 }}>{f.val}</p>
          </div>
        ))}
      </div>
      <div style={T.card}>
        <table style={{ width:'100%', borderCollapse:'collapse' }}>
          <thead><tr>{['Fee Type','Amount','Due Date','Status','Action'].map(h=><th key={h} style={T.th}>{h}</th>)}</tr></thead>
          <tbody>
            {FEES.map((f,i)=>(
              <tr key={i}>
                <td style={{ ...T.td, color:C.text }}>{f.label}</td>
                <td style={{ ...T.td, fontFamily:"'Courier New',monospace", color:C.accent }}>{f.amount}</td>
                <td style={T.td}>{f.due}</td>
                <td style={T.td}><span style={T.badge(f.status==='Paid'?C.green:C.red)}>{f.status}</span></td>
                <td style={T.td}>{f.status==='Pending'?<button style={{ ...T.btn(C.accent), padding:'6px 14px', fontSize:'11px' }}>Pay Now</button>:<span style={{ fontSize:'12px', color:C.green }}>✓ Done</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}