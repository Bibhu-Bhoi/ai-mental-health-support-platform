import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import DashboardLayout from '../components/layout/DashboardLayout';

// Auth Pages
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import ForgotPassword from '../pages/auth/ForgotPassword';

// Common Pages
import Landing from '../pages/common/Landing';
import NotFound from '../pages/common/NotFound';
import Unauthorized from '../pages/common/Unauthorized';
import About from '../pages/common/About';
import Privacy from '../pages/common/Privacy';
import Terms from '../pages/common/Terms';

// Student Pages
import StudentDashboard from '../pages/student/Dashboard';
import Chat from '../pages/student/Chat';
import Journal from '../pages/student/Journal';
import Mood from '../pages/student/Mood';
import Tests from '../pages/student/Tests';

// Counselor Pages
import CounselorDashboard from '../pages/counselor/Dashboard';
import StudentCases from '../pages/counselor/StudentCases';
import Alerts from '../pages/counselor/Alerts';

// Admin Pages
import AdminDashboard from '../pages/admin/Dashboard';
import Users from '../pages/admin/Users';
import Content from '../pages/admin/Content';

// Protection
import ProtectedRoute from './ProtectedRoute';

const AppRoutes = () => {
    return (
        <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/unauthorized" element={<Unauthorized />} />
            <Route path="/about" element={<About />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />

            {/* Student Routes */}
            <Route element={<ProtectedRoute allowedRoles={['student']}><DashboardLayout /></ProtectedRoute>}>
                <Route path="/student/dashboard" element={<StudentDashboard />} />
                <Route path="/student/chat" element={<Chat />} />
                <Route path="/student/journal" element={<Journal />} />
                <Route path="/student/mood" element={<Mood />} />
                <Route path="/student/tests" element={<Tests />} />
            </Route>

            {/* Counselor Routes */}
            <Route element={<ProtectedRoute allowedRoles={['counselor']}><DashboardLayout /></ProtectedRoute>}>
                <Route path="/counselor/dashboard" element={<CounselorDashboard />} />
                <Route path="/counselor/cases" element={<StudentCases />} />
                <Route path="/counselor/alerts" element={<Alerts />} />
            </Route>

            {/* Admin Routes */}
            <Route element={<ProtectedRoute allowedRoles={['admin']}><DashboardLayout /></ProtectedRoute>}>
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/users" element={<Users />} />
                <Route path="/admin/content" element={<Content />} />
            </Route>

            {/* Catch All */}
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
};

export default AppRoutes;
