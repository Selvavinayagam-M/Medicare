import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    const [userRole, setUserRole] = useState('admin');

    
    const users = {
        admin: {
            name: 'Dr. Admin',
            role: 'Administrator',
            initials: 'DA',
            email: 'admin@hospital.com'
        },
        doctor: {
            name: 'Dr. Ananya Venkat',
            role: 'Cardiologist',
            initials: 'AV',
            email: 'dr.ananya@hospital.com'
        }
    };

    const currentUser = users[userRole];

    const toggleRole = () => {
        setUserRole(prev => prev === 'admin' ? 'doctor' : 'admin');
    };

    const value = {
        userRole,
        currentUser,
        toggleRole
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
