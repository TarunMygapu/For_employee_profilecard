import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Route, Routes, Navigate } from "react-router-dom";
import "./App.css";

import Header from "./components/HeaderComponents/Header";
import SideBarContainer from "./containers/SideBar-container/SideBarContainer";
import EmployeeModuleContainer from "./containers/EmployeeModuleConatiner/EmployeeModuleConatianer";

// Sample placeholder pages
const Dashboard = () => <div>Dashboard</div>;
const Students = () => <div>Students</div>;
const Application = () => <div>Application</div>;

const Fleet = () => <div>Fleet</div>;
const Warehouse = () => <div>Warehouse</div>;
const Sms = () => <div>SMS</div>;
const QuestionBank = () => <div>Question Bank</div>;
const AssetsManagement = () => <div>Assets Management</div>;
const PaymentsService = () => <div>Payment Services</div>;
const Cctv = () => <div>CCTV</div>;
const Hrms = () => <div>HRMS</div>;
const Masters = () => <div>Masters</div>;

// Create QueryClient instance
const queryClient = new QueryClient();

// Main layout with sidebar and routes
function AppWrapper() {
  return (
    <div className="whole_container">
      <Header />
      <aside>
        <SideBarContainer />
      </aside>

      <main className="main_content">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="scopes/students" element={<Students />} />
          <Route path="/application" element={<Application />} />
          <Route path="scopes/employee/*" element={<EmployeeModuleContainer />} />
          <Route path="/fleet" element={<Fleet />} />
          <Route path="/warehouse" element={<Warehouse />} />
          <Route path="/sms" element={<Sms />} />
          <Route path="/question-bank" element={<QuestionBank />} />
          <Route path="/assets-management" element={<AssetsManagement />} />
          <Route path="/payments-service" element={<PaymentsService />} />
          <Route path="/cctv" element={<Cctv />} />
          <Route path="/hrms" element={<Hrms />} />
          <Route path="/masters" element={<Masters />} />
        </Routes>
      </main>
    </div>
  );
}

// Root App component
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      
        <AppWrapper />
      
    </QueryClientProvider>
  );
}

export default App;
