import { Navigate, Outlet } from 'react-router-dom';
import { useState, useEffect } from 'react';
import apiClient from '../services/apiClient';

const ProtectedRoute = ({ allowedRoles }) => {
    const [isLoading, setIsLoading] = useState(true);
    const [isAuthorized, setIsAuthorized] = useState(false);

    useEffect(() => {
        const verifyAuth = async () => {
            const token = localStorage.getItem('token');

            if (!token) {
                setIsAuthorized(false);
                setIsLoading(false);
                return;
            }

            try {
                // Verify token and get user role from backend
                // apiClient handles base URL (port 4000) and headers automatically
                const res = await apiClient.get('/auth/me');

                const userRole = res.data.data.role;

                if (allowedRoles.includes(userRole)) {
                    setIsAuthorized(true);
                } else {
                    setIsAuthorized(false);
                }
            } catch (err) {
                console.error("Auth verification failed", err);
                localStorage.removeItem('token'); // Clear invalid token
                setIsAuthorized(false);
            } finally {
                setIsLoading(false);
            }
        };

        verifyAuth();
    }, [allowedRoles]);

    if (isLoading) {
        return <div className="flex justify-center items-center h-screen">Loading...</div>;
    }

    return isAuthorized ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
