import { useState } from "react";
import { C, T } from "../../theme";
import { ANNOUNCEMENTS } from "../../data/mockData";
const pColor = { high:C.red, medium:C.yellow, low:C.green };
export default function AdminAnnouncements() {
  const [form,   setForm]   = useState({ title:'', body:'', priority:'medium' });
  const [posted, setPosted] = useState(ANNOUNCEMENTS);
  const handlePost = () => {
    if (!form.title.trim()) return;
    setPosted(prev=>[{ id:Date.now(), title:form.title, date:'Just now', priority:form.priority }, ...prev]);
    setForm({ title:'', body:'', priority:'medium' });
  };
  return (
    <div>
      <h2 style={T.pageTitle}>Announcements</h2>
      <p style={T.pageSub}>Post and manage college-wide announcements.</p>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1.5fr', gap:'16px' }}>
        <div style={T.card}>
          <h3 style={{ fontFamily:"'Courier New',monospace", fontSize:'13px', color:C.text, margin:'0 0 18px' }}>📢 Post New</h3>
          <div style={{ marginBottom:'13px' }}><label style={T.label}>Title</label><input style={T.input} placeholder="Announcement title" value={form.title} onChange={e=>setForm(f=>({...f,title:e.target.value}))} /></div>
          <div style={{ marginBottom:'13px' }}><label style={T.label}>Message</label><textarea style={{ ...T.input, minHeight:'80px', resize:'vertical' }} placeholder="Message (optional)..." value={form.body} onChange={e=>setForm(f=>({...f,body:e.target.value}))} /></div>
          <div style={{ marginBottom:'20px' }}>
            <label style={T.label}>Priority</label>
            <div style={{ display:'flex', gap:'8px' }}>
              {['high','medium','low'].map(p=>(
                <button key={p} onClick={()=>setForm(f=>({...f,priority:p}))} style={{ flex:1, padding:'8px', borderRadius:'6px', cursor:'pointer', border:`1px solid ${form.priority===p?pColor[p]:C.cardBorder}`, background:form.priority===p?`${pColor[p]}22`:'transparent', color:form.priority===p?pColor[p]:C.textMuted, fontSize:'12px', textTransform:'capitalize' }}>{p}</button>
              ))}
            </div>
          </div>
          <button style={{ ...T.btn(C.purple), width:'100%' }} onClick={handlePost}>Post Announcement</button>
        </div>
        <div style={T.card}>
          <h3 style={{ fontFamily:"'Courier New',monospace", fontSize:'13px', color:C.text, margin:'0 0 18px' }}>📋 Recent</h3>
          {posted.map((a,i)=>(
            <div key={i} style={{ padding:'14px', borderRadius:'8px', background:C.inputBg, marginBottom:'10px', borderLeft:`3px solid ${pColor[a.priority]}` }}>
              <div style={{ display:'flex', justifyContent:'space-between', gap:'8px' }}>
                <p style={{ fontSize:'13px', color:C.text, margin:'0 0 4px', fontWeight:'500' }}>{a.title}</p>
                <span style={T.badge(pColor[a.priority])}>{a.priority}</span>
              </div>
              <p style={{ fontSize:'11px', color:C.textMuted, margin:0 }}>{a.date}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}