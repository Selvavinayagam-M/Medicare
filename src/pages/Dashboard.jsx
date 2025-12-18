import React from 'react';
import { Users, UserPlus, Calendar, Activity, TrendingUp } from 'lucide-react';
import { Line, Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
);

import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
    const { userRole, currentUser } = useAuth();

    // Admin Stats
    const adminStats = [
        { title: 'Total Patients', value: '1,234', icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
        { title: 'New Appointments', value: '42', icon: UserPlus, color: 'text-green-600', bg: 'bg-green-100' },
        { title: 'Operations', value: '12', icon: Activity, color: 'text-purple-600', bg: 'bg-purple-100' },
        { title: 'Earnings', value: '$14,200', icon: TrendingUp, color: 'text-orange-600', bg: 'bg-orange-100' },
    ];

    // Doctor Stats
    const doctorStats = [
        { title: 'My Patients', value: '128', icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
        { title: 'Today\'s Appointments', value: '8', icon: UserPlus, color: 'text-green-600', bg: 'bg-green-100' },
        { title: 'Operations', value: '3', icon: Activity, color: 'text-purple-600', bg: 'bg-purple-100' },
        { title: 'Rating', value: '4.9', icon: TrendingUp, color: 'text-orange-600', bg: 'bg-orange-100' },
    ];

    const stats = userRole === 'admin' ? adminStats : doctorStats;

    const lineChartData = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
            {
                label: userRole === 'admin' ? 'Hospital Patients' : 'My Patients',
                data: userRole === 'admin' ? [65, 59, 80, 81, 56, 55, 40] : [12, 15, 10, 8, 14, 11, 9],
                borderColor: 'rgb(14, 165, 233)', // primary-500
                backgroundColor: 'rgba(14, 165, 233, 0.5)',
                tension: 0.3,
            },
        ],
    };

    const doughnutData = {
        labels: ['Male', 'Female', 'Child'],
        datasets: [
            {
                data: [300, 250, 100],
                backgroundColor: [
                    'rgb(14, 165, 233)', // primary-500
                    'rgb(236, 72, 153)', // pink-500
                    'rgb(34, 197, 94)',  // green-500
                ],
                borderWidth: 0,
            },
        ],
    };

    const allAppointments = [
        { id: 1, name: 'Rahul Ramesh', doctor: 'Dr. Ananya Venkat', date: 'Dec 15, 2023' },
        { id: 2, name: 'Priya Suresh', doctor: 'Dr. Arjun Manohar', date: 'Dec 14, 2023' },
        { id: 3, name: 'Amit Mahesh', doctor: 'Dr. Kavita Narayanan', date: 'Dec 13, 2023' },
        { id: 4, name: 'Sneha Dinesh', doctor: 'Dr. Rajesh Krishnan', date: 'Dec 12, 2023' },
        { id: 5, name: 'Vikram Mohan', doctor: 'Dr. Meera Vasudev', date: 'Dec 11, 2023' },
    ];

    
    const recentAppointments = userRole === 'admin'
        ? allAppointments
        : allAppointments.filter(apt => apt.doctor === currentUser.name || apt.doctor === 'Dr. Ananya Venkat'); // Matching name for demo

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800">{userRole === 'admin' ? 'Dashboard Overview' : `Welcome Back, ${currentUser.name}`}</h1>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                        <div className={`p-3 rounded-lg ${stat.bg} ${stat.color}`}>
                            <stat.icon className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">{stat.title}</p>
                            <h3 className="text-2xl font-bold text-gray-800">{stat.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4">{userRole === 'admin' ? 'Hospital Activity' : 'My Patient Activity'}</h2>
                    <div className="h-64">
                        <Line data={lineChartData} options={{ maintainAspectRatio: false }} />
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4">Demographics</h2>
                    <div className="h-64 flex items-center justify-center">
                        <Doughnut data={doughnutData} options={{ maintainAspectRatio: false }} />
                    </div>
                </div>
            </div>

            {/* Recent Activity Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                    <h2 className="text-lg font-semibold text-gray-800">Recent Appointments</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-gray-500">
                        <thead className="bg-gray-50 text-gray-700">
                            <tr>
                                <th className="px-6 py-4 font-medium">Patient Name</th>
                                <th className="px-6 py-4 font-medium">Doctor</th>
                                <th className="px-6 py-4 font-medium">Date</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {recentAppointments.length > 0 ? (
                                recentAppointments.map((apt) => (
                                    <tr key={apt.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 font-medium text-gray-900">{apt.name}</td>
                                        <td className="px-6 py-4">{apt.doctor}</td>
                                        <td className="px-6 py-4">{apt.date}</td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                Confirmed
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                                        No recent appointments found for you.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
