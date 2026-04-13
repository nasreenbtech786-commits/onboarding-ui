import { useState } from "react";
import { C, T } from "../../theme";
import { STUDENTS } from "../../data/mockData";
export default function AdminStudents() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const filtered = STUDENTS.filter(u=>(filter==='All'||u.status===filter)&&(u.name.toLowerCase().includes(search.toLowerCase())||u.id.includes(search)));
  const statusColor = { Active:C.green, Inactive:C.red };
  return (
    <div>
      <h2 style={T.pageTitle}>Manage Students</h2>
      <p style={T.pageSub}>View, search and manage all enrolled students.</p>
      <div style={{ ...T.card, marginBottom:'14px' }}>
        <div style={{ display:'flex', gap:'12px', flexWrap:'wrap', alignItems:'center' }}>
          <input style={{ ...T.input, maxWidth:'260px' }} placeholder="🔍 Search name or ID..." value={search} onChange={e=>setSearch(e.target.value)} />
          {['All','Active','Inactive'].map(f=>(
            <button key={f} onClick={()=>setFilter(f)} style={{ padding:'9px 16px', borderRadius:'8px', cursor:'pointer', fontSize:'12px', border:`1px solid ${filter===f?C.purple:C.cardBorder}`, background:filter===f?C.purpleSoft:'transparent', color:filter===f?C.purple:C.textMuted }}>{f}</button>
          ))}
          <span style={{ marginLeft:'auto', fontSize:'12px', color:C.textMuted }}>{filtered.length} students</span>
        </div>
      </div>
      <div style={T.card}>
        <table style={{ width:'100%', borderCollapse:'collapse' }}>
          <thead><tr>{['Roll No','Name','Department','Year','Attendance','Fee','Status','Actions'].map(h=><th key={h} style={T.th}>{h}</th>)}</tr></thead>
          <tbody>
            {filtered.map((u,i)=>(
              <tr key={i}>
                <td style={{ ...T.td, fontFamily:"'Courier New',monospace", fontSize:'12px', color:C.purple }}>{u.id}</td>
                <td style={{ ...T.td, color:C.text, fontWeight:'500' }}>{u.name}</td>
                <td style={T.td}>{u.dept}</td>
                <td style={T.td}>{u.year}</td>
                <td style={T.td}><span style={T.badge(parseInt(u.attendance)>=85?C.green:C.red)}>{u.attendance}</span></td>
                <td style={T.td}><span style={T.badge(u.fee==='Paid'?C.green:C.red)}>{u.fee}</span></td>
                <td style={T.td}><span style={T.badge(statusColor[u.status]||C.textMuted)}>{u.status}</span></td>
                <td style={T.td}>
                  <div style={{ display:'flex', gap:'6px' }}>
                    <button style={{ ...T.badge(C.accent), cursor:'pointer', border:'none' }}>Edit</button>
                    <button style={{ ...T.badge(C.red), cursor:'pointer', border:'none' }}>Del</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}