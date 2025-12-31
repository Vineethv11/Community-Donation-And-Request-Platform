import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './src/components/Navbar';
import Home from './src/pages/Home';
import Login from './src/pages/Login';
import Register from './src/pages/Register';
import Dashboard from './src/pages/Dashboard';
import AdminDashboard from './src/pages/AdminDashboard';
import CreateFundraiser from './src/pages/CreateFundraiser';
import FundraiserDetails from './src/pages/FundraiserDetails';
import PrivateRoute from './src/components/PrivateRoute';
import ResetPassword from './src/pages/ResetPassword';
import ForgotPassword from './src/pages/ForgotPassword';
import Footer from './src/components/Footer';

function App() {
    return (
        <Router>
            <Navbar />
            <div className="app-content">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/forgot-password" element={<ForgotPassword />} />
                    <Route path="/reset-password" element={<ResetPassword />} />
                    <Route path="/reset-password/:token" element={<ResetPassword />} />
                    <Route path="/fundraiser/:id" element={<FundraiserDetails />} />
                    {/* Protected Routes */}
                    <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
                    <Route path="/admin" element={<PrivateRoute><AdminDashboard /></PrivateRoute>} />
                    <Route path="/create-fundraiser" element={<PrivateRoute><CreateFundraiser /></PrivateRoute>} />
                </Routes>
            </div>
            <Footer />
        </Router>
    );
}

export default App;
