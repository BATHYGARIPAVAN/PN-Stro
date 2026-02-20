import React from 'react';
import { useLocation, Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loader } from '../components/Loader';

export const ProtectedRoute: React.FC = () => {
    const { user, isAuthenticated, isLoading } = useAuth();
    const location = useLocation();

    if (isLoading) {
        return <Loader text="Authenticating..." />;
    }

    if (!isAuthenticated || !user) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    const pathRole = location.pathname.split('/')[1];

    if (['buyer', 'seller', 'admin'].includes(pathRole)) {
        if (pathRole !== user.role) {
            // User is logged in, but trying to access a dashboard for another role.
            // Redirect them to their own dashboard's main page.
            console.warn(`Role mismatch: User with role '${user.role}' tried to access '/${pathRole}'. Redirecting to '/${user.role}'.`);
            return <Navigate to={`/${user.role}`} replace />;
        }
    }

    return <Outlet />;
};
