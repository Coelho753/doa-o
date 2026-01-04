import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateDonation from "./pages/CreateDonation";
import ScheduleDonation from "./pages/ScheduleDonation";
import EconomicForm from "./pages/EconomicForm";
import OngDashboard from "./pages/OngDashboard";


    
    



export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/form-economico" element={<EconomicForm />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/donations/new" element={<CreateDonation />} />
        <Route path="/schedule/:id" element={<ScheduleDonation />} />
        <Route path="/ong/dashboard" element={<OngDashboard />} />
        <Route path="/dashboard-ong" element={<OngDashboard/>} />
      </Routes>
    </>
  );
}



