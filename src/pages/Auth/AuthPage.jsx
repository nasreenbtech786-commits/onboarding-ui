import { useState } from "react";
import { C, T } from "../../theme";
import { validateLoginForm, validateSignupForm } from "../../utils/validation";
import { TEST_CREDENTIALS } from "../../data/mockData";

export default function AuthPage({ onLogin }) {
  const [tab,   setTab]   = useState('login');
  const [role,  setRole]  = useState('student');
  const [error, setError] = useState('');
  const [form,  setForm]  = useState({ name:'', email:'', password:'', confirm:'', rollNo:'' });
  const upd = (k,v) => setForm(f=>({...f,[k]:v}));

  const handleLogin = () => {
    setError('');
    const err = validateLoginForm(form.email, form.password);
    if (err) { setError(err); return; }
    const creds = TEST_CREDENTIALS[role];
    if (form.email===creds.email && form.password===creds.password) {
      if (role==='admin') onLogin('admin', { name:'Super Admin', email:form.email });
      else onLogin('student', { name:'Arjun Sharma', email:form.email, rollNo:'STU001', dept:'Computer Science', year:'3rd Year' });
    } else { setError('Invalid credentials. Check hints below.'); }
  };

  const handleSignup = () => {
    setError('');
    const err = validateSignupForm(form);
    if (err) { setError(err); return; }
    onLogin('student', { name:form.name, email:form.email, rollNo:form.rollNo||'STU999', dept:'Computer Science', year:'1st Year' });
  };

  return (
    <div style={{ minHeight:'100vh', background:C.bg, display:'flex', flexDirection:'column', fontFamily:"'Trebuchet MS', sans-serif" }}>

      {/* ── HEADER ── */}
      <div style={{ background:'#fff', borderBottom:`3px solid ${C.accent}`, padding:'0 40px', height:'64px', display:'flex', alignItems:'center', justifyContent:'space-between', boxShadow:'0 2px 12px rgba(233,30,140,0.10)', flexShrink:0 }}>
        {/* Logo */}
        <div style={{ display:'flex', alignItems:'center', gap:'12px' }}>
          <div style={{ width:'42px', height:'42px', borderRadius:'12px', background:`linear-gradient(135deg,${C.accent},${C.purple})`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'22px', boxShadow:`0 4px 12px ${C.accent}44` }}>🎓</div>
          <div>
            <div style={{ fontFamily:"'Courier New',monospace", fontSize:'18px', color:C.text, fontWeight:'bold', letterSpacing:'1px' }}>CAMPUS PORTAL</div>
            <div style={{ fontSize:'10px', color:C.textMuted, letterSpacing:'2px' }}>STUDENT MANAGEMENT SYSTEM</div>
          </div>
        </div>
        {/* Nav links */}
        <div style={{ display:'flex', gap:'28px', alignItems:'center' }}>
          {['Home','About','Courses','Contact'].map(n=>(
            <span key={n} style={{ fontSize:'13px', color:C.textMuted, cursor:'pointer', fontWeight:'500', transition:'color 0.2s' }}
              onMouseEnter={e=>e.target.style.color=C.accent}
              onMouseLeave={e=>e.target.style.color=C.textMuted}
            >{n}</span>
          ))}
          <span style={{ padding:'8px 20px', background:C.accent, color:'#fff', borderRadius:'8px', fontSize:'13px', fontWeight:'700', cursor:'pointer', boxShadow:`0 4px 12px ${C.accent}44` }}>Login</span>
        </div>
      </div>

      {/* ── MAIN BODY ── */}
      <div style={{ flex:1, display:'flex', alignItems:'stretch' }}>

        {/* LEFT SIDE — Info panel */}
        <div style={{ flex:1, background:`linear-gradient(145deg, #fce4f3 0%, #f8d7ee 40%, #f3c6e8 100%)`, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'50px 40px', position:'relative', overflow:'hidden' }}>

          {/* Decorative circles */}
          <div style={{ position:'absolute', top:'-60px', left:'-60px', width:'200px', height:'200px', borderRadius:'50%', background:`${C.accent}15` }} />
          <div style={{ position:'absolute', bottom:'-40px', right:'-40px', width:'160px', height:'160px', borderRadius:'50%', background:`${C.purple}12` }} />
          <div style={{ position:'absolute', top:'40%', right:'-20px', width:'80px', height:'80px', borderRadius:'50%', background:`${C.accent}10` }} />

          {/* Big icon */}
          <div style={{ width:'110px', height:'110px', borderRadius:'28px', background:`linear-gradient(135deg,${C.accent},${C.purple})`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'52px', marginBottom:'28px', boxShadow:`0 12px 40px ${C.accent}44` }}>🎓</div>

          <h2 style={{ fontFamily:"'Courier New',monospace", fontSize:'26px', color:C.text, textAlign:'center', margin:'0 0 12px', fontWeight:'bold' }}>Welcome to<br/>Campus Portal</h2>
          <p style={{ fontSize:'13px', color:C.textMuted, textAlign:'center', lineHeight:'1.9', maxWidth:'300px', marginBottom:'36px' }}>
            Your complete academic management system. Track your marks, attendance, fees, timetable and more — all in one place!
          </p>

          {/* Feature boxes */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px', width:'100%', maxWidth:'340px' }}>
            {[
              { icon:'📝', label:'Track Marks',     sub:'View all grades'     },
              { icon:'📅', label:'Attendance',       sub:'Monitor presence'    },
              { icon:'💰', label:'Fee Status',       sub:'Pay & track dues'    },
              { icon:'🔔', label:'Notifications',    sub:'Stay updated'        },
            ].map((f,i)=>(
              <div key={i} style={{ background:'rgba(255,255,255,0.7)', borderRadius:'12px', padding:'14px', display:'flex', alignItems:'center', gap:'10px', border:`1px solid ${C.accent}22`, backdropFilter:'blur(4px)' }}>
                <div style={{ width:'36px', height:'36px', borderRadius:'10px', background:`${C.accent}18`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'18px', flexShrink:0 }}>{f.icon}</div>
                <div>
                  <p style={{ fontSize:'12px', color:C.text, fontWeight:'700', margin:'0 0 2px' }}>{f.label}</p>
                  <p style={{ fontSize:'10px', color:C.textMuted, margin:0 }}>{f.sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Stats row */}
          <div style={{ display:'flex', gap:'24px', marginTop:'32px' }}>
            {[['1,284','Students'],['48','Courses'],['12','Toppers']].map(([val,label],i)=>(
              <div key={i} style={{ textAlign:'center' }}>
                <p style={{ fontFamily:"'Courier New',monospace", fontSize:'22px', color:C.accent, fontWeight:'bold', margin:'0 0 2px' }}>{val}</p>
                <p style={{ fontSize:'11px', color:C.textMuted, margin:0 }}>{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE — Form */}
        <div style={{ width:'460px', background:'#fff', display:'flex', alignItems:'center', justifyContent:'center', padding:'40px 36px', boxShadow:'-4px 0 24px rgba(233,30,140,0.08)', flexShrink:0 }}>
          <div style={{ width:'100%' }}>
            <h2 style={{ fontFamily:"'Courier New',monospace", fontSize:'20px', color:C.text, margin:'0 0 4px' }}>
              {tab==='login' ? 'Sign In' : 'Create Account'}
            </h2>
            <p style={{ fontSize:'12px', color:C.textMuted, marginBottom:'22px' }}>
              {tab==='login' ? 'Enter your credentials to continue' : 'Fill in your details to register'}
            </p>

            {/* Tab switch */}
            <div style={{ display:'flex', background:C.bg, borderRadius:'10px', padding:'4px', marginBottom:'20px', border:`1px solid ${C.cardBorder}` }}>
              {['login','signup'].map(t=>(
                <button key={t} onClick={()=>{setTab(t);setError('');}} style={{ flex:1, padding:'10px', border:'none', borderRadius:'8px', cursor:'pointer', fontSize:'13px', fontWeight:'600', transition:'all 0.2s', background:tab===t?C.accent:'transparent', color:tab===t?'#fff':C.textMuted }}>
                  {t==='login'?'🔐 Login':'📝 Sign Up'}
                </button>
              ))}
            </div>

            {/* Role selector */}
            {tab==='login' && (
              <div style={{ display:'flex', gap:'10px', marginBottom:'18px' }}>
                {[{key:'student',icon:'🎓',label:'Student'},{key:'admin',icon:'🛡',label:'Admin'}].map(r=>(
                  <div key={r.key} onClick={()=>{setRole(r.key);setError('');}} style={{ flex:1, padding:'14px', borderRadius:'10px', cursor:'pointer', textAlign:'center', border:`2px solid ${role===r.key?C.accent:C.cardBorder}`, background:role===r.key?`${C.accent}12`:'#fff', transition:'all 0.2s', boxShadow:role===r.key?`0 4px 14px ${C.accent}28`:'none' }}>
                    <div style={{ fontSize:'22px', marginBottom:'4px' }}>{r.icon}</div>
                    <div style={{ fontSize:'12px', fontWeight:'700', color:role===r.key?C.accent:C.textDim }}>{r.label}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Error */}
            {error && (
              <div style={{ background:'#fff0f0', border:'1px solid #fecaca', borderRadius:'8px', padding:'10px 14px', fontSize:'12px', color:C.red, marginBottom:'14px' }}>⚠ {error}</div>
            )}

            {/* Login form */}
            {tab==='login' && <>
              <div style={{ marginBottom:'13px' }}>
                <label style={T.label}>Email Address</label>
                <input style={T.input} placeholder={role==='admin'?'admin@college.com':'arjun@student.com'} value={form.email} onChange={e=>upd('email',e.target.value)} />
              </div>
              <div style={{ marginBottom:'20px' }}>
                <label style={T.label}>Password</label>
                <input style={T.input} type="password" placeholder="••••••••" value={form.password} onChange={e=>upd('password',e.target.value)} />
              </div>
              <button style={{ ...T.btn(), width:'100%', padding:'13px', fontSize:'14px' }} onClick={handleLogin}>
                Sign In as {role==='admin'?'Admin 🛡':'Student 🎓'}
              </button>
              <div style={{ marginTop:'14px', padding:'12px', background:C.bg, borderRadius:'8px', fontSize:'11px', color:C.textMuted, lineHeight:'1.9', border:`1px solid ${C.cardBorder}` }}>
                <strong style={{ color:C.accent }}>Test Credentials:</strong><br/>
                🎓 Student: arjun@student.com / student123<br/>
                🛡 Admin: admin@college.com / admin123
              </div>
            </>}

            {/* Signup form */}
            {tab==='signup' && <>
              {[['Full Name','text','Your full name','name'],['Roll Number','text','e.g. STU999','rollNo'],['Email Address','email','your@email.com','email'],['Password','password','••••••••','password'],['Confirm Password','password','••••••••','confirm']].map(([label,type,ph,key])=>(
                <div key={key} style={{ marginBottom:'12px' }}>
                  <label style={T.label}>{label}</label>
                  <input style={T.input} type={type} placeholder={ph} value={form[key]} onChange={e=>upd(key,e.target.value)} />
                </div>
              ))}
              <button style={{ ...T.btn('#16a34a'), width:'100%', padding:'13px', fontSize:'14px', marginTop:'6px' }} onClick={handleSignup}>
                Create Student Account 🎓
              </button>
            </>}
          </div>
        </div>
      </div>

      {/* ── FOOTER ── */}
      <div style={{ background:'#fff', borderTop:`3px solid ${C.accent}`, padding:'18px 40px', display:'flex', alignItems:'center', justifyContent:'space-between', boxShadow:'0 -2px 12px rgba(233,30,140,0.08)', flexShrink:0 }}>
        <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
          <div style={{ width:'28px', height:'28px', borderRadius:'8px', background:`linear-gradient(135deg,${C.accent},${C.purple})`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'14px' }}>🎓</div>
          <span style={{ fontFamily:"'Courier New',monospace", fontSize:'13px', color:C.text, fontWeight:'bold' }}>CAMPUS PORTAL</span>
          <span style={{ fontSize:'12px', color:C.textMuted }}>© 2026 All rights reserved</span>
        </div>
        <div style={{ display:'flex', gap:'20px' }}>
          {['Privacy Policy','Terms of Use','Help & Support'].map(l=>(
            <span key={l} style={{ fontSize:'12px', color:C.textMuted, cursor:'pointer' }}
              onMouseEnter={e=>e.target.style.color=C.accent}
              onMouseLeave={e=>e.target.style.color=C.textMuted}
            >{l}</span>
          ))}
        </div>
        <div style={{ display:'flex', gap:'10px' }}>
          {['📧','📞','💬'].map((icon,i)=>(
            <div key={i} style={{ width:'32px', height:'32px', borderRadius:'8px', background:`${C.accent}15`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'15px', cursor:'pointer' }}>{icon}</div>
          ))}
        </div>
      </div>

    </div>
  );
}