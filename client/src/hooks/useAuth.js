import { useEffect } from 'react';
import useAuthStore from '../store/authStore';

const useAuth = () => {
    const { user, isAuthenticated, isLoading, login, register, logout, checkAuth, error } = useAuthStore();

    useEffect(() => {
        // Only check auth if not already checked or token exists
        if (!user && !isAuthenticated) {
            checkAuth();
        }
    }, [checkAuth, user, isAuthenticated]);

    return {
        user,
        isAuthenticated,
        isLoading,
        login,
        register,
        logout,
        error,
        role: user?.role, // Convenience accessor for role
    };
};

export default useAuth;
