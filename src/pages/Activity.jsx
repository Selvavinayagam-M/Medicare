import React from 'react';

const Activity = () => {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-800">Activity Log</h1>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center text-gray-500 py-20">
                <p>No recent activity to display.</p>
            </div>
        </div>
    );
};

export default Activity;
