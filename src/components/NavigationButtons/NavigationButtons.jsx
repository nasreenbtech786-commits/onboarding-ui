import { C, T } from "../../theme";
export default function NavigationButtons({ onBack, onNext, isFirst, isLast, submitLabel='Submit ✓', color=C.purple }) {
  return (
    <div style={{ display:'flex', justifyContent:'space-between', marginTop:'24px' }}>
      <button style={{ ...T.btnGhost, opacity:isFirst?0.4:1, cursor:isFirst?'default':'pointer' }} onClick={onBack} disabled={isFirst}>← Back</button>
      <button style={{ ...T.btn(color), minWidth:'120px' }} onClick={onNext}>{isLast ? submitLabel : 'Next →'}</button>
    </div>
  );
}