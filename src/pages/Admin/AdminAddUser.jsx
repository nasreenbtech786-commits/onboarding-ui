import { useState } from "react";
import { C, T } from "../../theme";
import StepIndicator     from "../../components/StepIndicator/StepIndicator";
import NavigationButtons from "../../components/NavigationButtons/NavigationButtons";
import { useWorkflow }   from "../../hooks/useWorkflow";
import { validateStudentInfoStep, validateCredentialsStep } from "../../utils/validation";

const STEPS = ['Student Info','Academic Details','Set Credentials'];

export default function AdminAddUser() {
  const { currentStep, nextStep, prevStep, isFirstStep, isLastStep, resetWorkflow } = useWorkflow(3);
  const [form,  setForm]  = useState({ name:'', email:'', roll:'', dept:'Computer Science', year:'1st Year', password:'' });
  const [done,  setDone]  = useState(false);
  const [error, setError] = useState('');
  const upd = (k,v) => setForm(f=>({...f,[k]:v}));

  const handleNext = () => {
    setError('');
    if (currentStep===1) { const e=validateStudentInfoStep(form); if(e){setError(e);return;} }
    if (currentStep===3) { const e=validateCredentialsStep(form); if(e){setError(e);return;} setDone(true); return; }
    nextStep();
  };
  const handleReset = () => { setDone(false); resetWorkflow(); setForm({ name:'', email:'', roll:'', dept:'Computer Science', year:'1st Year', password:'' }); setError(''); };

  if (done) return (
    <div>
      <h2 style={T.pageTitle}>Add / Remove Users</h2>
      <div style={{ ...T.card, textAlign:'center', padding:'60px' }}>
        <div style={{ fontSize:'52px', marginBottom:'14px' }}>✅</div>
        <h3 style={{ fontFamily:"'Courier New',monospace", color:C.green, margin:'0 0 8px' }}>Student Enrolled!</h3>
        <p style={{ color:C.textMuted, fontSize:'13px', marginBottom:'24px' }}>{form.name} ({form.roll}) added to {form.dept}.</p>
        <button style={T.btn(C.purple)} onClick={handleReset}>+ Add Another Student</button>
      </div>
    </div>
  );

  return (
    <div>
      <h2 style={T.pageTitle}>Add / Remove Users</h2>
      <p style={T.pageSub}>Enroll new students into the system.</p>
      <StepIndicator steps={STEPS} currentStep={currentStep} />
      <div style={T.card}>
        {error && <div style={{ background:'#ef444422', border:'1px solid #ef444466', borderRadius:'8px', padding:'10px 14px', fontSize:'12px', color:C.red, marginBottom:'16px' }}>⚠ {error}</div>}
        {currentStep===1 && (
          <div>
            <h3 style={{ fontFamily:"'Courier New',monospace", fontSize:'13px', color:C.text, margin:'0 0 18px' }}>Student Information</h3>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'14px' }}>
              <div><label style={T.label}>Full Name</label><input style={T.input} placeholder="Student full name" value={form.name} onChange={e=>upd('name',e.target.value)} /></div>
              <div><label style={T.label}>Roll Number</label><input style={T.input} placeholder="e.g. STU005" value={form.roll} onChange={e=>upd('roll',e.target.value)} /></div>
              <div style={{ gridColumn:'1/-1' }}><label style={T.label}>Email Address</label><input style={T.input} placeholder="student@college.com" value={form.email} onChange={e=>upd('email',e.target.value)} /></div>
            </div>
          </div>
        )}
        {currentStep===2 && (
          <div>
            <h3 style={{ fontFamily:"'Courier New',monospace", fontSize:'13px', color:C.text, margin:'0 0 18px' }}>Academic Details</h3>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'14px' }}>
              <div><label style={T.label}>Department</label>
                <select style={T.input} value={form.dept} onChange={e=>upd('dept',e.target.value)}>
                  {['Computer Science','Electronics','Mechanical','Civil','Mathematics'].map(d=><option key={d}>{d}</option>)}
                </select>
              </div>
              <div><label style={T.label}>Year of Study</label>
                <select style={T.input} value={form.year} onChange={e=>upd('year',e.target.value)}>
                  {['1st Year','2nd Year','3rd Year','4th Year'].map(y=><option key={y}>{y}</option>)}
                </select>
              </div>
            </div>
          </div>
        )}
        {currentStep===3 && (
          <div>
            <h3 style={{ fontFamily:"'Courier New',monospace", fontSize:'13px', color:C.text, margin:'0 0 18px' }}>Set Login Credentials</h3>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'14px' }}>
              <div><label style={T.label}>Username (Email)</label><input style={{ ...T.input, opacity:0.6 }} value={form.email} readOnly /></div>
              <div><label style={T.label}>Temporary Password</label><input style={T.input} type="password" placeholder="Min 6 characters" value={form.password} onChange={e=>upd('password',e.target.value)} /></div>
            </div>
          </div>
        )}
        <NavigationButtons onBack={prevStep} onNext={handleNext} isFirst={isFirstStep} isLast={isLastStep} submitLabel="Enroll Student ✓" color={C.purple} />
      </div>
    </div>
  );
}