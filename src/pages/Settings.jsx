import React, { useState, useRef, useEffect } from 'react';
import { Save, User, Bell, Shield, Key, Mail, Smartphone, Globe, Moon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import adminAvatar from '../assets/doctors/doc1.png';
import doctorAvatar from '../assets/doc_ananya.png';

const Settings = () => {
    const { currentUser } = useAuth();
    const [activeTab, setActiveTab] = useState('general');
    const [theme, setTheme] = useState('light');
    const [profileImage, setProfileImage] = useState(adminAvatar);
    const fileInputRef = useRef(null);

  
    useEffect(() => {
        if (currentUser.role === 'Administrator') {
            setProfileImage(adminAvatar);
        } else {
            setProfileImage(doctorAvatar);
        }
    }, [currentUser]);

    const handleSave = () => {
        alert("Settings saved successfully!");
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setProfileImage(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemovePhoto = () => {
        
        setProfileImage('https://via.placeholder.com/128?text=User');
    };

    const triggerFileInput = () => {
        fileInputRef.current.click();
    };

    const tabs = [
        { id: 'general', label: 'General', icon: User },
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'security', label: 'Security', icon: Shield },
        { id: 'appearance', label: 'Appearance', icon: Moon },
    ];

   
    const [firstName, ...lastNameParts] = currentUser.name.split(' ');
    const lastName = lastNameParts.join(' ');

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
                <button
                    onClick={handleSave}
                    className="flex items-center gap-2 px-6 py-2.5 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors shadow-sm font-medium"
                >
                    <Save className="w-4 h-4" />
                    Save Changes
                </button>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
                
                <div className="w-full lg:w-64 flex-shrink-0">
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <nav className="p-2 space-y-1">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex items-center w-full px-4 py-3 rounded-xl text-left transition-all duration-200 ${activeTab === tab.id
                                        ? 'bg-primary-50 text-primary-600 font-medium'
                                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                        }`}
                                >
                                    <tab.icon className={`w-5 h-5 mr-3 ${activeTab === tab.id ? 'text-primary-600' : 'text-gray-400'}`} />
                                    {tab.label}
                                </button>
                            ))}
                        </nav>
                    </div>

                    <div className="mt-6 bg-blue-50 p-4 rounded-2xl border border-blue-100">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                                <Shield className="w-5 h-5" />
                            </div>
                            <h3 className="font-semibold text-blue-900">Pro Tip</h3>
                        </div>
                        <p className="text-sm text-blue-700 leading-relaxed">
                            Enable two-factor authentication to better secure your account and patient data.
                        </p>
                    </div>
                </div>

                {/* Content Area */}
                <div className="flex-1">
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 lg:p-8">

                        {/* General Settings */}
                        {activeTab === 'general' && (
                            <div className="space-y-8 fade-in">
                                <div>
                                    <h2 className="text-xl font-bold text-gray-800 mb-1">Profile Information</h2>
                                    <p className="text-sm text-gray-500">Update your account's profile information and email address.</p>
                                </div>

                                <div className="flex items-center gap-6 pb-8 border-b border-gray-100">
                                    <img
                                        src={profileImage}
                                        alt="Profile"
                                        className="w-24 h-24 rounded-full object-cover border-4 border-gray-50"
                                    />
                                    <div>
                                        <div className="flex gap-3 mb-2">
                                            <input
                                                type="file"
                                                ref={fileInputRef}
                                                className="hidden"
                                                accept="image/*"
                                                onChange={handleImageUpload}
                                            />
                                            <button
                                                onClick={triggerFileInput}
                                                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
                                            >Change Photo</button>
                                            <button
                                                onClick={handleRemovePhoto}
                                                className="px-4 py-2 text-red-600 text-sm font-medium hover:bg-red-50 rounded-lg transition-colors"
                                            >Remove</button>
                                        </div>
                                        <p className="text-xs text-gray-400">JPG, GIF or PNG. Max size of 800K</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                                        <input type="text" defaultValue={firstName} key={`fn-${currentUser.name}`} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-100 focus:border-primary-400 transition-shadow" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                                        <input type="text" defaultValue={lastName} key={`ln-${currentUser.name}`} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-100 focus:border-primary-400 transition-shadow" />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                        <div className="relative">
                                            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                            <input type="email" defaultValue={currentUser.email} key={`email-${currentUser.email}`} className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-100 focus:border-primary-400 transition-shadow" />
                                        </div>
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                                        <textarea rows="4" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-100 focus:border-primary-400 transition-shadow resize-none" placeholder="Write a few sentences about yourself..."></textarea>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Notifications Settings */}
                        {activeTab === 'notifications' && (
                            <div className="space-y-8 fade-in">
                                <div>
                                    <h2 className="text-xl font-bold text-gray-800 mb-1">Notifications</h2>
                                    <p className="text-sm text-gray-500">Manage how you receive notifications and alerts.</p>
                                </div>

                                <div className="space-y-6">
                                    <div className="flex items-center justify-between p-4 border border-gray-100 rounded-xl bg-gray-50">
                                        <div className="flex items-center gap-4">
                                            <div className="p-2 bg-white rounded-lg border border-gray-100">
                                                <Mail className="w-6 h-6 text-primary-600" />
                                            </div>
                                            <div>
                                                <p className="font-semibold text-gray-900">Email Notifications</p>
                                                <p className="text-sm text-gray-500">Receive daily summaries and alerts</p>
                                            </div>
                                        </div>
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input type="checkbox" className="sr-only peer" defaultChecked />
                                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                                        </label>
                                    </div>

                                    <div className="flex items-center justify-between p-4 border border-gray-100 rounded-xl bg-gray-50">
                                        <div className="flex items-center gap-4">
                                            <div className="p-2 bg-white rounded-lg border border-gray-100">
                                                <Smartphone className="w-6 h-6 text-purple-600" />
                                            </div>
                                            <div>
                                                <p className="font-semibold text-gray-900">Push Notifications</p>
                                                <p className="text-sm text-gray-500">Receive real-time updates on your device</p>
                                            </div>
                                        </div>
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input type="checkbox" className="sr-only peer" defaultChecked />
                                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                                        </label>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Security Settings */}
                        {activeTab === 'security' && (
                            <div className="space-y-8 fade-in">
                                <div>
                                    <h2 className="text-xl font-bold text-gray-800 mb-1">Security</h2>
                                    <p className="text-sm text-gray-500">Manage your password and security preferences.</p>
                                </div>

                                <div className="space-y-6 max-w-md">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
                                        <div className="relative">
                                            <Key className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                            <input type="password" className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-100 focus:border-primary-400 transition-shadow" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
                                        <div className="relative">
                                            <Key className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                            <input type="password" className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-100 focus:border-primary-400 transition-shadow" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                        {/* Appearance Settings */}
                        {activeTab === 'appearance' && (
                            <div className="space-y-8 fade-in">
                                <div>
                                    <h2 className="text-xl font-bold text-gray-800 mb-1">Appearance</h2>
                                    <p className="text-sm text-gray-500">Customize the look and feel of the application.</p>
                                </div>

                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                    <button
                                        onClick={() => setTheme('light')}
                                        className={`p-4 border-2 rounded-xl text-left transition-all ${theme === 'light' ? 'border-primary-500 bg-primary-50' : 'border-gray-100 hover:border-gray-200'}`}
                                    >
                                        <div className="h-20 bg-white border border-gray-200 rounded-lg mb-3 shadow-sm"></div>
                                        <p className={`font-semibold ${theme === 'light' ? 'text-primary-900' : 'text-gray-900'}`}>Light</p>
                                    </button>
                                    <button
                                        onClick={() => setTheme('dark')}
                                        className={`p-4 border-2 rounded-xl text-left transition-all ${theme === 'dark' ? 'border-primary-500 bg-primary-50' : 'border-gray-100 hover:border-gray-200'}`}
                                    >
                                        <div className="h-20 bg-gray-900 border border-gray-700 rounded-lg mb-3 shadow-sm"></div>
                                        <p className={`font-semibold ${theme === 'dark' ? 'text-primary-900' : 'text-gray-900'}`}>Dark</p>
                                    </button>
                                    <button
                                        onClick={() => setTheme('system')}
                                        className={`p-4 border-2 rounded-xl text-left transition-all ${theme === 'system' ? 'border-primary-500 bg-primary-50' : 'border-gray-100 hover:border-gray-200'}`}
                                    >
                                        <div className="h-20 bg-gradient-to-br from-blue-100 to-purple-100 border border-gray-200 rounded-lg mb-3 shadow-sm"></div>
                                        <p className={`font-semibold ${theme === 'system' ? 'text-primary-900' : 'text-gray-900'}`}>System</p>
                                    </button>
                                </div>
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
