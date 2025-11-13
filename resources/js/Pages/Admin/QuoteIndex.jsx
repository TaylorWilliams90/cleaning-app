import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout'; 
import { Head, Link } from '@inertiajs/react';
import { Eye, Trash2 } from 'lucide-react'; 

// Destructure 'quotes' which is passed from the Laravel controller
export default function QuoteIndex({ auth, quotes }) {
    
    // We only need the data array from the paginated object
    const quoteList = quotes.data;

    return (
        <AuthenticatedLayout user={auth.user} header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Quote Requests ({quotes.total})</h2>}>
            <Head title="Admin Quotes" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Address Snippet</th>
                                    <th className="relative px-6 py-3">View</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {quoteList.map((quote) => (
                                    <tr key={quote.id} className={quote.status === 'New' ? 'bg-yellow-50/70' : ''}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(quote.created_at).toLocaleDateString()}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{quote.name}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${quote.status === 'New' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                                                {quote.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500">{quote.address.substring(0, 30)}...</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            {/* Link to a future 'show' page or a modal */}
                                            <Link 
                                                href={route('admin.quotes.show', quote.id)} 
                                                className="inline-flex items-center text-indigo-600 hover:text-indigo-900 transition duration-150 p-1 rounded-md hover:bg-indigo-50"
                                                title="View Details"
                                            >
                                                <Eye className="w-5 h-5" />
                                            </Link>
                                            <button 
                                                onClick={() => handleDelete(quote.id)}
                                                className="inline-flex items-center text-red-600 hover:text-red-900 transition duration-150 p-1 rounded-md hover:bg-red-50"
                                                type="button"
                                                title="Delete Quote"
                                            >
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        
                        {/* Pagination links from Inertia */}
                        {/* {quotes.links.map(...) }  <-- You can render these for full pagination */}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}