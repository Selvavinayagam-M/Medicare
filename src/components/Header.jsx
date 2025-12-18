import React from 'react';
import { Menu, Bell, Search } from 'lucide-react';

const Header = ({ toggleSidebar }) => {
    return (
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8">
            <div className="flex items-center gap-4">
                <button
                    onClick={toggleSidebar}
                    className="p-2 text-gray-600 rounded-lg hover:bg-gray-100 lg:hidden"
                >
                    <Menu className="w-6 h-6" />
                </button>
                <div className="hidden md:flex items-center gap-2 text-gray-400 bg-gray-50 px-3 py-2 rounded-lg border border-gray-200 w-64">
                    <Search className="w-4 h-4" />
                    <input type="text" placeholder="Search..." className="bg-transparent border-none outline-none text-sm w-full" />
                </div>
            </div>
            <div className="flex items-center gap-4">
                <button className="p-2 text-gray-400 hover:text-primary-600 transition-colors relative">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>
            </div>
        </header>
    );
};

export default Header;
