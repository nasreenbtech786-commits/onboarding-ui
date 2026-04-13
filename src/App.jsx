import { WorkflowProvider, useWorkflowContext } from "./context/WorkflowContext";
import AuthPage         from "./pages/Auth/AuthPage";
import StudentDashboard from "./pages/Student/StudentDashboard";
import AdminDashboard   from "./pages/Admin/AdminDashboard";

function Inner() {
  const { session, login, logout } = useWorkflowContext();
  if (!session)              return <AuthPage onLogin={login} />;
  if (session.role==='student') return <StudentDashboard user={session.user} onLogout={logout} />;
  if (session.role==='admin')   return <AdminDashboard   user={session.user} onLogout={logout} />;
}

export default function App() {
  return <WorkflowProvider><Inner /></WorkflowProvider>;
}