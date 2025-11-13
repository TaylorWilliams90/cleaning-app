// resources/js/Pages/Admin/Dashboard.jsx (Updated)

import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Dashboard({ auth, unreadNotifications }) {
    // Ensure unreadNotifications is an array, just in case (good practice)
    const notifications = unreadNotifications || [];
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Admin Dashboard
                </h2>
            }
        >
            <Head title="Admin Dashboard" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    {/* --- NOTIFICATIONS SECTION --- */}
                    <h3 className="text-2xl font-bold mb-4">
                        🔔 New Notifications ({notifications.length})
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                        {notifications.length > 0 ? (
                            notifications.map((notification) => (
                                <div key={notification.id} className="bg-white p-4 shadow rounded-lg border-l-4 border-indigo-500">
                                    <p className="text-sm text-gray-600">
                                        {new Date(notification.created_at).toLocaleString()}
                                    </p>
                                    <p className="font-semibold mt-1">
                                        {notification.data.message}
                                    </p>
                                    <a 
                                        href={notification.data.link} 
                                        onClick={() => { /* TODO: Logic to mark as read */ }}
                                        className="text-indigo-600 hover:text-indigo-800 text-sm mt-2 inline-block"
                                    >
                                        View Quote →
                                    </a>
                                </div>
                            ))
                        ) : (
                            <div className="md:col-span-3 text-gray-500">
                                No new notifications. Time to relax!
                            </div>
                        )}
                    </div>
                    {/* --- END NOTIFICATIONS SECTION --- */}
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            
                            <h3 className="text-2xl font-bold mb-6">Welcome, System Administrator!</h3>
                            
                            {/* NEW: User Management Card */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                
                                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-lg shadow-md">
                                    <h4 className="text-xl font-semibold text-blue-800 mb-2">User Management</h4>
                                    <p className="text-gray-600 mb-4">
                                        View, manage, and update roles for all registered users in the system.
                                    </p>
                                    <Link 
                                        href={route('admin.users.index')} // The new route name!
                                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150"
                                    >
                                        Go to User List
                                    </Link>
                                </div>
                                
                                {/* Existing Content or other Admin Tools can go here */}
                                <div className="bg-gray-50 border-l-4 border-gray-300 p-4 rounded-lg shadow-md">
                                    <h4 className="text-xl font-semibold text-gray-800 mb-2">System Overview</h4>
                                    <p className="text-gray-600">
                                        You're logged into the admin! Check system logs and settings here.
                                    </p>
                                </div>
                                
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}