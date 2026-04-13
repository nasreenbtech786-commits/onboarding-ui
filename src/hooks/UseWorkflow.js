import { useState } from "react";
export function useWorkflow(totalSteps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData]       = useState({});
  const nextStep       = () => { if (currentStep < totalSteps) setCurrentStep(s => s+1); };
  const prevStep       = () => { if (currentStep > 1) setCurrentStep(s => s-1); };
  const updateFormData = (data) => setFormData(prev => ({ ...prev, ...data }));
  const resetWorkflow  = () => { setCurrentStep(1); setFormData({}); };
  return { currentStep, formData, nextStep, prevStep, updateFormData, resetWorkflow,
           isFirstStep: currentStep===1, isLastStep: currentStep===totalSteps };
}