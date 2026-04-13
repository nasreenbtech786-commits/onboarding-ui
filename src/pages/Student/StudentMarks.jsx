import { C, T } from "../../theme";
import { MARKS } from "../../data/mockData";
export default function StudentMarks() {
  return (
    <div>
      <h2 style={T.pageTitle}>Marks & Grades</h2>
      <p style={T.pageSub}>Your academic performance this semester.</p>
      <div style={T.card}>
        <table style={{ width:'100%', borderCollapse:'collapse' }}>
          <thead><tr>{['Subject','Mid /50','End /100','Total /150','Grade'].map(h=><th key={h} style={T.th}>{h}</th>)}</tr></thead>
          <tbody>
            {MARKS.map((m,i)=>(
              <tr key={i}>
                <td style={{ ...T.td, color:C.text, fontWeight:'500' }}>{m.subject}</td>
                <td style={T.td}>{m.mid}</td>
                <td style={T.td}>{m.end}</td>
                <td style={T.td}>
                  <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
                    <span>{m.total}</span>
                    <div style={{ flex:1, height:'5px', background:C.cardBorder, borderRadius:'999px' }}>
                      <div style={{ width:`${(m.total/150)*100}%`, height:'100%', background:C.accent, borderRadius:'999px' }} />
                    </div>
                  </div>
                </td>
                <td style={T.td}><span style={T.badge(m.grade.startsWith('A')?C.green:C.yellow)}>{m.grade}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={{ marginTop:'20px', padding:'16px', background:C.inputBg, borderRadius:'10px', display:'flex', gap:'32px' }}>
          {[{label:'CGPA',val:'8.6'},{label:'Rank',val:'#12/120'},{label:'Backlogs',val:'None'}].map(i=>(
            <div key={i.label}>
              <p style={{ fontSize:'10px', color:C.textMuted, textTransform:'uppercase', letterSpacing:'1px', margin:'0 0 4px' }}>{i.label}</p>
              <p style={{ fontFamily:"'Courier New',monospace", fontSize:'18px', color:C.accent, margin:0 }}>{i.val}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}