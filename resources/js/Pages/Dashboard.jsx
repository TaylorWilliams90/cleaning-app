import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';
import QuoteCard from '@/Components/Quotes/QuoteCard';
import { Package } from 'lucide-react';

export default function Dashboard() {
    const { auth, quotes = [] } = usePage().props;
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Customer Dashboard
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <div className="bg-indigo-50 border-l-4 border-indigo-500 p-6 mb-8 rounded-lg shadow-lg flex justify-between items-center">
                                <div>
                                    <h3 className="text-2xl font-bold text-indigo-800 mb-2">Need a Window Cleaning Quote?</h3>
                                    <p className="text-indigo-600">
                                        Click below to fill out our simple form and we'll get back to you with a price estimate quickly!
                                    </p>
                                </div>
                                <Link
                                    href={route('quote.create')}
                                    className="ml-4 inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150"
                                >
                                    Get Quote Now
                                </Link>
                            </div>
                        </div>
                    </div>
                    {/* --- QUOTE HISTORY SECTION --- */}
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-2">
                            Your Quote History ({quotes.length})
                        </h2>

                        {/* Case: No Quotes Found */}
                        {quotes.length === 0 ? (
                            <div className="text-center py-10 text-gray-500 bg-gray-50 rounded-lg">
                                <Package className="w-10 h-10 mx-auto mb-3 text-gray-400" />
                                <p className="text-lg font-medium">You haven't submitted any quotes yet.</p>
                                <p className="text-sm">Use the link above to get started!</p>
                            </div>
                        ) : (
                            /* Case: Quotes Available */
                            <div className="space-y-4">
                                {quotes.map((quote) => (
                                    <QuoteCard key={quote.id} quote={quote} />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
