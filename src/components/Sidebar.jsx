import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, UserPlus, Calendar, Settings, Activity, RefreshCw } from 'lucide-react';
import { clsx } from 'clsx';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ isOpen, toggleSidebar }) => {
    const { userRole, currentUser, toggleRole } = useAuth();

    const allNavItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/', roles: ['admin', 'doctor'] },
        { icon: Users, label: 'Patients', path: '/patients', roles: ['admin', 'doctor'] },
        { icon: UserPlus, label: 'Doctors', path: '/doctors', roles: ['admin'] },
        { icon: Calendar, label: 'Appointments', path: '/appointments', roles: ['admin', 'doctor'] },
        { icon: Activity, label: 'Activity', path: '/activity', roles: ['admin'] },
        { icon: Settings, label: 'Settings', path: '/settings', roles: ['admin', 'doctor'] },
    ];

    const navItems = allNavItems.filter(item => item.roles.includes(userRole));

    return (
        <aside
            className={clsx(
                "fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
                isOpen ? "translate-x-0" : "-translate-x-full"
            )}
        >
            <div className="flex items-center justify-center h-16 border-b border-gray-200">
                <span className="text-2xl font-bold text-primary-600">MediCare</span>
            </div>
            <nav className="p-4 space-y-2">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            clsx(
                                "flex items-center px-4 py-3 text-gray-600 rounded-xl hover:bg-primary-50 hover:text-primary-600 transition-colors",
                                isActive && "bg-primary-50 text-primary-600 font-medium"
                            )
                        }
                    >
                        <item.icon className="w-5 h-5 mr-3" />
                        {item.label}
                    </NavLink>
                ))}
            </nav>
            <div className="absolute bottom-0 w-full p-4 border-t border-gray-200">
                <div className="flex items-center justify-between gap-3 group">
                    <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:ring-2 
                            ${userRole === 'admin'
                                ? 'bg-primary-100 text-primary-700 group-hover:bg-primary-600 group-hover:text-white group-hover:ring-primary-200'
                                : 'bg-green-100 text-green-700 group-hover:bg-green-600 group-hover:text-white group-hover:ring-green-200'
                            }`}>
                            {currentUser.initials}
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-700">{currentUser.name}</p>
                            <p className="text-xs text-gray-500">{currentUser.role}</p>
                        </div>
                    </div>
                    <button
                        onClick={toggleRole}
                        className="p-1.5 text-gray-400 hover:text-primary-600 hover:bg-gray-100 rounded-full transition-colors"
                        title={`Switch to ${userRole === 'admin' ? 'Doctor' : 'Admin'} View`}
                    >
                        <RefreshCw className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
