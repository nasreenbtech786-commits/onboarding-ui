import { createContext, useContext, useState } from "react";
const WorkflowContext = createContext(null);

export function WorkflowProvider({ children }) {
  const [session, setSession] = useState(null);
  const login  = (role, user) => setSession({ role, user });
  const logout = () => setSession(null);
  return (
    <WorkflowContext.Provider value={{ session, login, logout }}>
      {children}
    </WorkflowContext.Provider>
  );
}
export function useWorkflowContext() {
  return useContext(WorkflowContext);
}