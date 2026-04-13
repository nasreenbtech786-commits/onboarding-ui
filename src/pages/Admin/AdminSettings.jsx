import { useState } from "react";
import { C, T } from "../../theme";
function Toggle({ val, onChange }) {
  return (
    <div onClick={()=>onChange(!val)} style={{ width:'42px', height:'22px', borderRadius:'999px', cursor:'pointer', background:val?C.purple:C.cardBorder, padding:'3px', display:'flex', alignItems:'center', justifyContent:val?'flex-end':'flex-start', transition:'all 0.3s', boxSizing:'border-box' }}>
      <div style={{ width:'16px', height:'16px', borderRadius:'50%', background:'#fff' }} />
    </div>
  );
}
export default function AdminSettings() {
  const [notif,       setNotif]       = useState(true);
  const [backup,      setBackup]      = useState(true);
  const [maintenance, setMaintenance] = useState(false);
  return (
    <div>
      <h2 style={T.pageTitle}>System Settings</h2>
      <p style={T.pageSub}>Configure college system preferences.</p>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'16px' }}>
        <div style={T.card}>
          <h3 style={{ fontFamily:"'Courier New',monospace", fontSize:'13px', color:C.text, margin:'0 0 18px' }}>⚙️ System Controls</h3>
          {[{label:'Email Notifications',sub:'Send alerts to students',val:notif,set:setNotif},{label:'Auto Backup',sub:'Daily data backup at midnight',val:backup,set:setBackup},{label:'Maintenance Mode',sub:'Disable student portal',val:maintenance,set:setMaintenance}].map(item=>(
            <div key={item.label} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'20px' }}>
              <div><p style={{ fontSize:'13px', color:C.text, margin:'0 0 2px' }}>{item.label}</p><p style={{ fontSize:'11px', color:C.textMuted, margin:0 }}>{item.sub}</p></div>
              <Toggle val={item.val} onChange={item.set} />
            </div>
          ))}
        </div>
        <div style={T.card}>
          <h3 style={{ fontFamily:"'Courier New',monospace", fontSize:'13px', color:C.text, margin:'0 0 18px' }}>🏛 College Info</h3>
          <div style={{ marginBottom:'13px' }}><label style={T.label}>College Name</label><input style={T.input} defaultValue="National College of Engineering" /></div>
          <div style={{ marginBottom:'13px' }}><label style={T.label}>Admin Email</label><input style={T.input} defaultValue="admin@college.com" /></div>
          <div style={{ marginBottom:'20px' }}><label style={T.label}>Academic Year</label><input style={T.input} defaultValue="2025 – 2026" /></div>
          <button style={T.btn(C.purple)}>Save Settings</button>
        </div>
        <div style={{ ...T.card, border:`1px solid ${C.red}44`, gridColumn:'1/-1' }}>
          <h3 style={{ fontFamily:"'Courier New',monospace", fontSize:'13px', color:C.red, margin:'0 0 14px' }}>⚠ Danger Zone</h3>
          <p style={{ fontSize:'12px', color:C.textMuted, marginBottom:'16px' }}>These actions are permanent. Proceed with caution.</p>
          <div style={{ display:'flex', gap:'12px', flexWrap:'wrap' }}>
            {['Clear Activity Logs','Reset All Settings','Delete All Students'].map(a=>(
              <button key={a} style={{ ...T.btn(C.red), padding:'9px 18px', fontSize:'12px' }}>{a}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}