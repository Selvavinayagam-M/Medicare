import React, { useState } from 'react';
import { Search, Plus, Filter, MoreVertical, Edit, Trash2 } from 'lucide-react';

const Patients = () => {
    const [patients, setPatients] = useState([
        { id: 1, name: 'Rahul Ramesh', age: 45, gender: 'Male', contact: '+91 98765 43210', status: 'In Treatment', lastVisit: '2023-12-10' },
        { id: 2, name: 'Priya Suresh', age: 32, gender: 'Female', contact: '+91 98765 43211', status: 'Recovered', lastVisit: '2023-12-08' },
        { id: 3, name: 'Amit Mahesh', age: 28, gender: 'Male', contact: '+91 98765 43212', status: 'New Patient', lastVisit: '2023-12-12' },
        { id: 4, name: 'Sneha Dinesh', age: 54, gender: 'Female', contact: '+91 98765 43213', status: 'In Treatment', lastVisit: '2023-12-05' },
        { id: 5, name: 'Vikram Mohan', age: 61, gender: 'Male', contact: '+91 98765 43214', status: 'Discharged', lastVisit: '2023-11-30' },
    ]);

    const [showModal, setShowModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [currentPatientId, setCurrentPatientId] = useState(null);
    const [newPatient, setNewPatient] = useState({ name: '', age: '', gender: 'Male', contact: '', status: 'New Patient' });
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [showFilterMenu, setShowFilterMenu] = useState(false);

    const handleAddPatient = (e) => {
        e.preventDefault();
        if (isEditing) {
            setPatients(patients.map(p => p.id === currentPatientId ? { ...newPatient, id: currentPatientId, lastVisit: p.lastVisit } : p));
            alert('Patient updated successfully!');
            setIsEditing(false);
            setCurrentPatientId(null);
        } else {
            const id = patients.length + 1;
            setPatients([...patients, { ...newPatient, id, lastVisit: new Date().toISOString().split('T')[0] }]);
            alert('Patient added successfully!');
        }
        setShowModal(false);
        setNewPatient({ name: '', age: '', gender: 'Male', contact: '', status: 'New Patient' });
    };

    const handleEdit = (patient) => {
        setNewPatient(patient);
        setIsEditing(true);
        setCurrentPatientId(patient.id);
        setShowModal(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this patient?')) {
            setPatients(patients.filter(p => p.id !== id));
        }
    };

    const handlePrevious = () => {
        alert("Already on the first page.");
    };

    const handleNext = () => {
        alert("No more pages to load.");
    };

    const filteredPatients = patients.filter(patient => {
        const matchesSearch = patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            patient.contact.includes(searchQuery);
        const matchesFilter = statusFilter === 'All' || patient.status === statusFilter;
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h1 className="text-2xl font-bold text-gray-800">Patients</h1>
                <button
                    onClick={() => setShowModal(true)}
                    className="flex items-center justify-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
                >
                    <Plus className="w-4 h-4" />
                    Add Patient
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row gap-4 justify-between">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search patients by name or contact..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-100 focus:border-primary-400"
                        />
                    </div>
                    <div className="relative">
                        <button
                            onClick={() => setShowFilterMenu(!showFilterMenu)}
                            className={`flex items-center gap-2 px-4 py-2 border rounded-lg text-sm hover:bg-gray-50 transition-colors ${statusFilter !== 'All' ? 'bg-primary-50 border-primary-200 text-primary-700' : 'bg-white border-gray-200 text-gray-600'}`}
                        >
                            <Filter className="w-4 h-4" />
                            {statusFilter === 'All' ? 'Filter' : statusFilter}
                        </button>

                        {showFilterMenu && (
                            <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-lg z-10 py-1">
                                {['All', 'In Treatment', 'Recovered', 'New Patient', 'Discharged'].map((status) => (
                                    <button
                                        key={status}
                                        onClick={() => {
                                            setStatusFilter(status);
                                            setShowFilterMenu(false);
                                        }}
                                        className={`block w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${statusFilter === status ? 'text-primary-600 font-medium' : 'text-gray-700'}`}
                                    >
                                        {status}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-gray-500">
                        <thead className="bg-gray-50 text-gray-700">
                            <tr>
                                <th className="px-6 py-4 font-medium">Name</th>
                                <th className="px-6 py-4 font-medium">Age</th>
                                <th className="px-6 py-4 font-medium">Details</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                                <th className="px-6 py-4 font-medium">Last Visit</th>
                                <th className="px-6 py-4 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredPatients.length > 0 ? (
                                filteredPatients.map((patient) => (
                                    <tr key={patient.id} className="hover:bg-gray-50 group">
                                        <td className="px-6 py-4 font-medium text-gray-900">{patient.name}</td>
                                        <td className="px-6 py-4">{patient.age}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span className="text-gray-900">{patient.contact}</span>
                                                <span className="text-xs text-gray-400">{patient.gender}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
                      ${patient.status === 'In Treatment' ? 'bg-blue-100 text-blue-800' :
                                                    patient.status === 'Recovered' ? 'bg-green-100 text-green-800' :
                                                        'bg-gray-100 text-gray-800'}`}>
                                                {patient.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">{patient.lastVisit}</td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => handleEdit(patient)}
                                                    className="p-1 hover:bg-gray-100 rounded text-gray-500 hover:text-primary-600"
                                                    title="Edit Patient"
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(patient.id)}
                                                    className="p-1 hover:bg-gray-100 rounded text-gray-500 hover:text-red-600"
                                                    title="Delete Patient"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                                        No patients found matching your criteria.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

               
                <div className="p-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
                    <span>Showing {filteredPatients.length} entries</span>
                    <div className="flex gap-2">
                        <button
                            onClick={handlePrevious}
                            className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50"
                        >
                            Previous
                        </button>
                        <button
                            onClick={handleNext}
                            className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>

            
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                            <h2 className="text-xl font-bold text-gray-800">{isEditing ? 'Edit Patient' : 'Add New Patient'}</h2>
                            <button onClick={() => {
                                setShowModal(false);
                                setIsEditing(false);
                                setNewPatient({ name: '', age: '', gender: 'Male', contact: '', status: 'New Patient' });
                            }} className="text-gray-400 hover:text-gray-600">✕</button>
                        </div>
                        <form onSubmit={handleAddPatient} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                                    value={newPatient.name}
                                    onChange={e => setNewPatient({ ...newPatient, name: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                                    <input
                                        type="number"
                                        required
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                                        value={newPatient.age}
                                        onChange={e => setNewPatient({ ...newPatient, age: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                                    <select
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                                        value={newPatient.gender}
                                        onChange={e => setNewPatient({ ...newPatient, gender: e.target.value })}
                                    >
                                        <option>Male</option>
                                        <option>Female</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Contact Number</label>
                                <input
                                    type="tel"
                                    required
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                                    value={newPatient.contact}
                                    onChange={e => setNewPatient({ ...newPatient, contact: e.target.value })}
                                />
                            </div>
                            <div className="pt-4 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 text-white bg-primary-600 rounded-lg hover:bg-primary-700"
                                >
                                    Save Patient
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Patients;
