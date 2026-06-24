import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import UserLogin from "./pages/UserLogin";
import OfficerLogin from "./pages/OfficerLogin";
import AdminLogin from "./pages/AdminLogin";
import UserRegister from "./pages/UserRegister";
import UserDashboard from "./pages/UserDashboard";

import UserComplaints from "./pages/UserComplaints";
import OfficerDashboard from "./pages/OfficerDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import CreateOfficer from "./pages/CreateOfficer";
import CreateDepartment from "./pages/CreateDepartment";
import ComplaintUpdates from "./pages/ComplaintUpdates";

import CreateAdmin from "./pages/CreateAdmin";
import RegisterComplaint from "./pages/RegisterComplaint";
function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<LandingPage />} />

        <Route path="/user-login" element={<UserLogin />} />

        <Route path="/officer-login" element={<OfficerLogin />} />

        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/user-register" element={<UserRegister/>}/>

        <Route path="/user-dashboard" element={<UserDashboard />}/>
       

<Route path="/officer-dashboard" element={<OfficerDashboard />} />

<Route path="/admin-dashboard" element={<AdminDashboard />} />

<Route path="/create-officer" element={<CreateOfficer />}/>

<Route path="/create-department" element={<CreateDepartment />}/>

<Route path="/create-admin" element={<CreateAdmin />} />
<Route path="/register-complaint" element={<RegisterComplaint />}/>
{/* <Route path="/admin-logout" element={<LandingPage/>}/>
<Route path = "/officer-logout" element={<LandingPage/>}/>
<Route path ="/user-logout" element ={<LandingPage/>}/> */}
  
  <Route path="/user-complaints" element={<UserComplaints/>}/> 
  <Route path ="/complaint-update" element={<ComplaintUpdates/>}/>


      </Routes>

    </BrowserRouter>
  );
}

export default App;