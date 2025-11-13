import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';

export default function QuoteShow({ auth, quote }) {
    // Status update form using Inertia's useForm
    const { data, setData, patch, processing } = useForm({
        status: quote.status, // Initial status is the current quote status
    });

    const handleStatusUpdate = (e) => {
        e.preventDefault();
        // Use the route helper and pass the quote object for the URL parameter
        patch(route('admin.quotes.update', quote), {
            preserveScroll: true, // Keep the user's scroll position after the update
        });
    };

    return (
        <AuthenticatedLayout user={auth.user} header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Quote Details: #{quote.id}</h2>}>
            <Head title={`Quote #${quote.id}`} />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        
                        {/* --- Quote Information --- */}
                        <div className="grid grid-cols-2 gap-4 border-b pb-4 mb-4">
                            <div>
                                <p className="text-gray-500 font-semibold">Customer Name:</p>
                                <p className="text-lg">{quote.name}</p>
                            </div>
                            <div>
                                <p className="text-gray-500 font-semibold">Customer Email:</p>
                                <p className="text-lg">{quote.email}</p>
                            </div>
                            <div className="col-span-2">
                                <p className="text-gray-500 font-semibold">Service Address:</p>
                                <p className="text-lg">{quote.address}</p>
                            </div>
                            <div className="col-span-2">
                                <p className="text-gray-500 font-semibold">Job Details:</p>
                                <p className="text-lg whitespace-pre-wrap">{quote.details || 'No additional details provided.'}</p>
                            </div>
                        </div>

                        {/* --- Status Update Form --- */}
                        <form onSubmit={handleStatusUpdate} className="flex items-center space-x-4 pt-4">
                            <label htmlFor="status" className="font-semibold text-gray-700">Update Status:</label>
                            
                            <select
                                id="status"
                                name="status"
                                value={data.status}
                                onChange={(e) => setData('status', e.target.value)}
                                className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                            >
                                <option value="New">New</option>
                                <option value="Processing">Processing</option>
                                <option value="Quoted">Quoted</option>
                                <option value="Archived">Archived</option>
                            </select>

                            <button
                                type="submit"
                                disabled={processing || data.status === quote.status}
                                className="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700 disabled:bg-gray-400 transition"
                            >
                                {processing ? 'Saving...' : 'Save Status'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}