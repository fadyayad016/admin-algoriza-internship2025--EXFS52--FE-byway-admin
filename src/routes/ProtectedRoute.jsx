import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode'; 

const ProtectedRoute = () => {
    const token = localStorage.getItem('authToken');

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    try {
        const decodedToken = jwtDecode(token);
        
        
const userRole = decodedToken.role;        
        if (userRole && userRole.includes('Admin')) {
            return <Outlet />;
        } else {
            return <Navigate to="/login" replace />;
        }
    } catch (error) {
        console.error("Invalid token:", error);
        localStorage.removeItem('authToken');
        return <Navigate to="/login" replace />;
    }
};

export default ProtectedRoute;