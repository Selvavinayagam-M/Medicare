import React from 'react';
import { Search, Star, MessageSquare, Filter } from 'lucide-react';
import doc1 from '../assets/doctors/doc1.png';
import doc2 from '../assets/doc_ananya.png'; 
import doc3 from '../assets/doctors/doc3.png';
import doc4 from '../assets/doctors/doc4.png';
import { useState } from 'react';

const Doctors = () => {
    const doctors = [
        {
            id: 1,
            name: 'Dr. Ananya Venkat',
            specialty: 'Cardiologist',
            patients: '1.2k',
            rating: 4.8,
            image: doc2, 
            availability: 'Available',
            about: 'Dr. Ananya Venkat is a leading Cardiologist with over 12 years of experience in treating complex heart conditions. She is known for her patient-centric approach.',
            education: 'MBBS, MD (Cardiology) - AIIMS, New Delhi',
            experience: '12 Years',
        },
        {
            id: 2,
            name: 'Dr. Arjun Manohar',
            specialty: 'Neurologist',
            patients: '850',
            rating: 4.9,
            image: doc1, 
            availability: 'On Leave',
            about: 'Dr. Arjun Manohar specializes in neurological disorders and has a keen interest in research. He has published multiple papers in international journals.',
            education: 'MBBS, DM (Neurology) - NIMHANS, Bengaluru',
            experience: '8 Years',
        },
        {
            id: 3,
            name: 'Dr. Kavita Narayanan',
            specialty: 'Pediatrician',
            patients: '2.1k',
            rating: 4.7,
            image: doc4, 
            availability: 'Available',
            about: 'Dr. Kavita Narayanan is a compassionate pediatrician dedicated to the well-being of children. She excels in neonatal care and child development.',
            education: 'MBBS, MD (Pediatrics) - CMC, Vellore',
            experience: '15 Years',
        },
        {
            id: 4,
            name: 'Dr. Rajesh Krishnan',
            specialty: 'Orthopedic',
            patients: '940',
            rating: 4.6,
            image: doc3, 
            availability: 'In Surgery',
            about: 'Dr. Rajesh Krishnan is an expert in joint replacement and sports injuries. He has performed over 500 successful surgeries.',
            education: 'MBBS, MS (Orthopedics) - KEM Hospital, Mumbai',
            experience: '10 Years',
        },
        {
            id: 5,
            name: 'Dr. Meera Vasudev',
            specialty: 'Dermatologist',
            patients: '1.5k',
            rating: 4.9,
            image: doc2, 
            availability: 'Available',
            about: 'Dr. Meera Vasudev offers comprehensive skin care solutions. Her expertise includes cosmetic dermatology and laser treatments.',
            education: 'MBBS, MD (Dermatology) - Grant Medical College, Mumbai',
            experience: '9 Years',
        },
        {
            id: 6,
            name: 'Dr. Suresh Chandran',
            specialty: 'Ophthalmologist',
            patients: '750',
            rating: 4.8,
            image: doc1, 
            availability: 'Available',
            about: 'Dr. Suresh Chandran specializes in cataract and refractive surgery. He is committed to restoring vision with the latest technology.',
            education: 'MBBS, MS (Ophthalmology) - Sankara Nethralaya, Chennai',
            experience: '11 Years',
        },
    ];

    const [searchQuery, setSearchQuery] = useState('');
    const [specialtyFilter, setSpecialtyFilter] = useState('All');
    const [showFilterMenu, setShowFilterMenu] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState(null);

    const handleViewProfile = (doctor) => {
        setSelectedDoctor(doctor);
    };

    const handleMessage = (name) => {
        alert(`Starting chat with ${name}`);
    };

    const filteredDoctors = doctors.filter(doctor => {
        const matchesSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = specialtyFilter === 'All' || doctor.specialty === specialtyFilter;
        return matchesSearch && matchesFilter;
    });

    
    const specialties = ['All', ...new Set(doctors.map(d => d.specialty))];

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h1 className="text-2xl font-bold text-gray-800">Doctors</h1>
                <div className="relative max-w-md w-full sm:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search doctors..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-100 focus:border-primary-400 shadow-sm"
                    />
                </div>
                <div className="relative">
                    <button
                        onClick={() => setShowFilterMenu(!showFilterMenu)}
                        className={`flex items-center gap-2 px-4 py-2 border rounded-lg text-sm hover:bg-gray-50 transition-colors bg-white ${specialtyFilter !== 'All' ? 'border-primary-200 text-primary-700' : 'border-gray-200 text-gray-600'}`}
                    >
                        <Filter className="w-4 h-4" />
                        {specialtyFilter === 'All' ? 'Filter by Specialty' : specialtyFilter}
                    </button>

                    {showFilterMenu && (
                        <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-lg z-10 py-1">
                            {specialties.map((specialty) => (
                                <button
                                    key={specialty}
                                    onClick={() => {
                                        setSpecialtyFilter(specialty);
                                        setShowFilterMenu(false);
                                    }}
                                    className={`block w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${specialtyFilter === specialty ? 'text-primary-600 font-medium' : 'text-gray-700'}`}
                                >
                                    {specialty}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDoctors.length > 0 ? (
                    filteredDoctors.map((doctor) => (
                        <div key={doctor.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                            <div className="flex start justify-between mb-4">
                                <div className="flex items-center gap-4">
                                    <img
                                        src={doctor.image}
                                        alt={doctor.name}
                                        className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm bg-gray-50"
                                    />
                                    <div>
                                        <h3 className="font-bold text-gray-900">{doctor.name}</h3>
                                        <p className="text-sm text-primary-600 font-medium">{doctor.specialty}</p>
                                    </div>
                                </div>
                                <span className={`px-2 py-1 rounded-full text-xs font-medium h-fit
                    ${doctor.availability === 'Available' ? 'bg-green-100 text-green-700' :
                                        doctor.availability === 'On Leave' ? 'bg-gray-100 text-gray-600' :
                                            'bg-orange-100 text-orange-700'}`}>
                                    {doctor.availability}
                                </span>
                            </div>

                            <div className="grid grid-cols-2 gap-4 py-4 border-t border-b border-gray-100 mb-4">
                                <div className="text-center">
                                    <p className="text-sm text-gray-500">Patients</p>
                                    <p className="font-bold text-gray-900">{doctor.patients}</p>
                                </div>
                                <div className="text-center border-l border-gray-100">
                                    <p className="text-sm text-gray-500">Rating</p>
                                    <div className="flex items-center justify-center gap-1 font-bold text-gray-900">
                                        <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                                        {doctor.rating}
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <button
                                    onClick={() => handleViewProfile(doctor)}
                                    className="flex-1 px-4 py-2 text-primary-600 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors font-medium text-sm"
                                >
                                    View Profile
                                </button>
                                <button
                                    onClick={() => handleMessage(doctor.name)}
                                    className="px-4 py-2 text-gray-600 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                                >
                                    <MessageSquare className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full py-12 text-center text-gray-500 bg-white rounded-xl border border-gray-100">
                        <p className="text-lg font-medium">No doctors found.</p>
                        <p className="text-sm">Try adjusting your search or filter.</p>
                    </div>
                )}
            </div>

            {/* Doctor Profile Modal */}
            {selectedDoctor && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden relative animate-[fadeIn_0.2s_ease-out]">
                        <button
                            onClick={() => setSelectedDoctor(null)}
                            className="absolute top-4 right-4 p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors z-10"
                        >
                            ✕
                        </button>

                        <div className="relative h-32 bg-primary-600">
                            <div className="absolute -bottom-12 left-6">
                                <img
                                    src={selectedDoctor.image}
                                    alt={selectedDoctor.name}
                                    className="w-24 h-24 rounded-full border-4 border-white shadow-md bg-white"
                                />
                            </div>
                        </div>

                        <div className="pt-16 pb-6 px-6">
                            <h2 className="text-2xl font-bold text-gray-900">{selectedDoctor.name}</h2>
                            <p className="text-primary-600 font-medium">{selectedDoctor.specialty}</p>

                            <div className="mt-6 space-y-4">
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">About</h3>
                                    <p className="mt-1 text-gray-600 text-sm leading-relaxed">{selectedDoctor.about}</p>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Education</h3>
                                        <p className="mt-1 text-gray-600 text-sm">{selectedDoctor.education}</p>
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Experience</h3>
                                        <p className="mt-1 text-gray-600 text-sm">{selectedDoctor.experience}</p>
                                    </div>
                                </div>

                                <div className="pt-4 flex gap-3">
                                    <button
                                        onClick={() => {
                                            handleMessage(selectedDoctor.name);
                                            setSelectedDoctor(null);
                                        }}
                                        className="flex-1 bg-primary-600 text-white py-2.5 rounded-lg hover:bg-primary-700 transition-colors font-medium"
                                    >
                                        Message Doctor
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Doctors;
