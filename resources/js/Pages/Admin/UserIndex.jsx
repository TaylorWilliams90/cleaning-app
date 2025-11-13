// resources/js/Pages/Admin/UserIndex.jsx

// resources/js/Pages/Admin/UserIndex.jsx

import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react'; // Change useForm to router
import { useState } from 'react';
// If 'router' doesn't work, try adding: import { Inertia } from '@inertiajs/inertia';

export default function UserIndex({ auth, users: initialUsers }) {
    const [userList, setUserList] = useState(initialUsers); 

    // We no longer need 'const { patch, setData } = useForm({});'

    const updateRole = (e, user) => {
        e.preventDefault();
        
        // 1. Define the new role based on the current role.
        const newRole = user.role === 'admin' ? 'customer' : 'admin';
        
        // 2. Send the PATCH request explicitly with the data object.
        router.patch(route('admin.users.update', user.id), 
            { role: newRole }, // <-- CRITICAL: Send the data directly here
            {
                preserveScroll: true,
                onSuccess: () => {
                    // Live update: Manually update the user's role in the local state array
                    setUserList(prevList => 
                        prevList.map(u => 
                            u.id === user.id ? { ...u, role: newRole } : u
                        )
                    );
                },
                onError: (errors) => {
                    // This logs the "The role field is required" error we just saw
                    console.error("Update failed:", errors); 
                }
            }
        );
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">User Management</h2>}
        >
            <Head title="User Management" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6">
                            <h3 className="text-2xl font-bold mb-6 text-gray-900">System Users ({userList.length})</h3>
                            
                            {/* Simple User Table */}
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {userList.map((user) => (
                                            <tr key={user.id}>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.name}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${user.role === 'admin' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                                                        {user.role}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                    {/* The current admin cannot change their own role */}
                                                    {user.id !== auth.user.id ? (
                                                        <button 
                                                            onClick={(e) => updateRole(e, user)}
                                                            className={`text-indigo-600 hover:text-indigo-900 font-bold p-1 rounded-md transition duration-150 ease-in-out ${user.role === 'admin' ? 'bg-yellow-100' : 'bg-green-100'}`}
                                                        >
                                                            {user.role === 'admin' ? 'Demote to Customer' : 'Promote to Admin'}
                                                        </button>
                                                    ) : (
                                                        <span className="text-gray-400">Current User</span>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            
                            {/* Status Messages */}
                            {/* You'll need to update your Inertia template to show success/error messages */}
                            {/* {flash.success && <div className="mt-4 text-green-600">{flash.success}</div>} */}
                            {/* {flash.error && <div className="mt-4 text-red-600">{flash.error}</div>} */}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}