import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

// User Layout
import Layout from './components/user/layout/Layout';


// Auth
import Register from './components/auth/Register';
import Login from './components/auth/Login';
// User Pages
import Home from './components/user/home/Home';
import Dashboard from './components/user/dashboard/Dashboard';
import Profile from './components/user/profile/Profile';
import About from './components/user/about/About';
import BrowseFoundItems from './components/user/items/BrowseFoundItems';
import ClaimFoundItems from './components/user/items/ClaimFoundItems';
import AddProof from './components/user/items/AddProof';
import TrackClaimStatus from './components/user/items/TrackClaimStatus';
import ReportFoundItems from './components/user/items/ReportFoundItems';
import ReportLostItems from './components/user/items/ReportLostItems';
import ViewMyLostReports from './components/user/report/ViewMyLostReports';
import ViewMyFoundReports from './components/user/report/ViewMyFoundReports';
import Contact from './components/user/contact/Contact';

// Admin Layout
import AdminLayout from './components/admin/layout/AdminLayout';
import AdminDashboard from './components/admin/dashboard/AdminDashboard';
import ManageStudents from './components/admin/student/ManageStudents';
import ViewStudent from './components/admin/student/ViewStudent';
import ManageCategory from './components/admin/category/ManageCategory';
import AddCategory from './components/admin/category/AddCategory';
import EditCategory from './components/admin/category/EditCategory';
import ClaimsReport from './components/admin/report/ClaimsReport';
import ViewLostItems from './components/admin/report/ViewLostItems';
import ViewFoundItems from './components/admin/report/ViewFoundItems';
import VerifyOwnershipClaims from './components/admin/claims/VerifyOwnershipClaims';
import ApproveRejectClaims from './components/admin/claims/ApproveRejectClaims';
import UpdateItemStatus from './components/admin/claims/UpdateItemStatus';
import ManageClaims from './components/admin/claims/ManageClaims';
import ClaimDetails from './components/admin/claims/ClaimDetails';

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Authentication */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* User Routes */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="home" element={<Home />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="about" element={<About />} />
          <Route path="items/browsefound" element={<BrowseFoundItems />} />
          <Route path="items/claimfound" element={<ClaimFoundItems />} />
          <Route path="items/addproof" element={<AddProof />} />
          <Route path="items/trackstatus" element={<TrackClaimStatus />} />
          <Route path="items/reportfound" element={<ReportFoundItems />} />
          <Route path="items/reportlost" element={<ReportLostItems />} />
          <Route path="viewmylostreports" element={<ViewMyLostReports />} />
          <Route path="viewmyfoundreports" element={<ViewMyFoundReports />} />
          <Route path="contact" element={<Contact />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="manage/students" element={<ManageStudents />} />
          <Route path="view/student" element={<ViewStudent />} />
          
           <Route path="manage/category" element={<ManageCategory />} />
          <Route path="add/category" element={<AddCategory />} />
          <Route path="edit/category" element={<EditCategory />} />
          <Route path="report/claims" element={<ClaimsReport />} />
          <Route path="report/found" element={<ViewFoundItems />} />
          <Route path="report/lost" element={<ViewLostItems />} />
          <Route path="claims/verify" element={<VerifyOwnershipClaims />} />
          <Route path="claims/approve/reject" element={<ApproveRejectClaims />} />
          <Route path="claims/update" element={<UpdateItemStatus />} />
          <Route path="claims/manage" element={<ManageClaims />} />
          <Route path="claims/details" element={<ClaimDetails />} />
        </Route>

      </Routes>

      <ToastContainer position="top-right" autoClose={3000} />

    </BrowserRouter>
  );
}

export default App;
 