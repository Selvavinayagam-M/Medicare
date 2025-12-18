import React from 'react';
import { Calendar, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

import { useAuth } from '../context/AuthContext';

const Appointments = () => {
    const { userRole, currentUser } = useAuth();

    const allAppointments = [
        {
            id: 1,
            patient: 'Rahul Ramesh',
            doctor: 'Dr. Ananya Venkat',
            type: 'General Checkup',
            date: 'Nov 15, 2025',
            time: '10:00 AM',
            status: 'Confirmed',
        },
        {
            id: 2,
            patient: 'Priya Suresh',
            doctor: 'Dr. Arjun Manohar',
            date: 'Nov 15, 2023',
            time: '11:00 AM',
            status: 'Pending',
        },
        {
            id: 3,
            patient: 'Amit Mahesh',
            doctor: 'Dr. Kavita Narayanan',
            type: 'Follow-up',
            date: 'Nov 16, 2023',
            time: '09:30 AM',
            status: 'Cancelled',
        },
        
        {
            id: 4,
            patient: 'Sneha Dinesh',
            doctor: 'Dr. Ananya Venkat',
            type: 'Cardiology Review',
            date: 'Nov 18, 2023',
            time: '02:00 PM',
            status: 'Confirmed',
        },
    ];

    const appointments = userRole === 'admin'
        ? allAppointments
        : allAppointments.filter(apt => apt.doctor === currentUser.name || apt.doctor === 'Dr. Ananya Venkat');

    const getStatusColor = (status) => {
        switch (status) {
            case 'Confirmed': return 'bg-green-100 text-green-700';
            case 'Pending': return 'bg-yellow-100 text-yellow-700';
            case 'Cancelled': return 'bg-red-100 text-red-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Confirmed': return <CheckCircle className="w-4 h-4" />;
            case 'Pending': return <AlertCircle className="w-4 h-4" />;
            case 'Cancelled': return <XCircle className="w-4 h-4" />;
            default: return null;
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-800">Appointments</h1>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-gray-500">
                        <thead className="bg-gray-50 text-gray-700">
                            <tr>
                                <th className="px-6 py-4 font-medium">Patient</th>
                                <th className="px-6 py-4 font-medium">Doctor</th>
                                <th className="px-6 py-4 font-medium">Type</th>
                                <th className="px-6 py-4 font-medium">Date & Time</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                                <th className="px-6 py-4 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {appointments.map((apt) => (
                                <tr key={apt.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 font-medium text-gray-900">{apt.patient}</td>
                                    <td className="px-6 py-4">{apt.doctor}</td>
                                    <td className="px-6 py-4">{apt.type}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <span className="flex items-center gap-2">
                                                <Calendar className="w-3 h-3" /> {apt.date}
                                            </span>
                                            <span className="flex items-center gap-2 text-xs text-gray-400">
                                                <Clock className="w-3 h-3" /> {apt.time}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(apt.status)}`}>
                                            {getStatusIcon(apt.status)}
                                            {apt.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-primary-600 hover:text-primary-700 font-medium text-xs">Reschedule</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Appointments;
