import { C } from "../../theme";
export default function StepIndicator({ steps, currentStep }) {
  return (
    <div style={{ display:'flex', alignItems:'center', marginBottom:'28px' }}>
      {steps.map((label, i) => (
        <div key={i} style={{ display:'flex', alignItems:'center' }}>
          <div style={{ display:'flex', alignItems:'center', gap:'8px' }}>
            <div style={{ width:'30px', height:'30px', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'12px', fontWeight:'bold', flexShrink:0, background:i+1<=currentStep?C.purple:C.card, border:`2px solid ${i+1<=currentStep?C.purple:C.cardBorder}`, color:i+1<=currentStep?'#fff':C.textMuted, transition:'all 0.3s' }}>
              {i+1 < currentStep ? '✓' : i+1}
            </div>
            <span style={{ fontSize:'12px', whiteSpace:'nowrap', color:i+1===currentStep?C.text:C.textMuted }}>{label}</span>
          </div>
          {i < steps.length-1 && <div style={{ width:'36px', height:'1px', margin:'0 10px', background:i+1<currentStep?C.purple:C.cardBorder, flexShrink:0 }} />}
        </div>
      ))}
    </div>
  );
}