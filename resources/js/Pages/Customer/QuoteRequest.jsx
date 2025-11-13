import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';

export default function QuoteRequest({ auth }) {
    // We use Inertia's useForm hook for seamless submission
    const { data, setData, post, processing, errors, reset } = useForm({
        name: auth.user ? auth.user.name : '',
        email: auth.user ? auth.user.email : '',
        phone: '',
        address: '',
        details: '',
    });

    const submit = (e) => {
        e.preventDefault();
        // Posts data to the 'quote.store' route
        post(route('quote.store'), {
            onSuccess: () => {
                // Removed alert(). The controller redirect handles the success message
                // via the Inertia flash data, which should be displayed on the dashboard.
            },
        });
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Request a Window Cleaning Quote</h2>}
        >
            <Head title="Request Quote" />

            <div className="py-12">
                <div className="mx-auto max-w-2xl sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-xl sm:rounded-lg p-6">
                        <form onSubmit={submit} className="space-y-6">
                            <p className="text-gray-600 mb-6">
                                Please provide your details and the service address so we can prepare an accurate quote for you.
                            </p>

                            {/* --- Name Field --- */}
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                                <input
                                    id="name"
                                    type="text"
                                    name="name"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                                    required
                                    disabled={!!auth.user} // Disable if logged in, as it's pre-filled
                                />
                                {errors.name && <div className="text-sm text-red-600 mt-1">{errors.name}</div>}
                            </div>
                            
                            {/* --- Email Field --- */}
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                                    required
                                    disabled={!!auth.user} // Disable if logged in
                                />
                                {errors.email && <div className="text-sm text-red-600 mt-1">{errors.email}</div>}
                            </div>

                            {/* --- Phone Field --- */}
                            <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number (Optional)</label>
                                <input
                                    id="phone"
                                    type="text"
                                    name="phone"
                                    value={data.phone}
                                    onChange={(e) => setData('phone', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                                />
                                {errors.phone && <div className="text-sm text-red-600 mt-1">{errors.phone}</div>}
                            </div>

                            {/* --- Address Field --- */}
                            <div>
                                <label htmlFor="address" className="block text-sm font-medium text-gray-700">Service Address</label>
                                <textarea
                                    id="address"
                                    name="address"
                                    rows="3"
                                    value={data.address}
                                    onChange={(e) => setData('address', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                                    required
                                ></textarea>
                                {errors.address && <div className="text-sm text-red-600 mt-1">{errors.address}</div>}
                            </div>
                            
                            {/* --- Details Field --- */}
                            <div>
                                <label htmlFor="details" className="block text-sm font-medium text-gray-700">Specific Details (e.g., number of floors, access issues)</label>
                                <textarea
                                    id="details"
                                    name="details"
                                    rows="3"
                                    value={data.details}
                                    onChange={(e) => setData('details', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                                ></textarea>
                                {errors.details && <div className="text-sm text-red-600 mt-1">{errors.details}</div>}
                            </div>

                            <div className="flex items-center justify-end">
                                <button 
                                    type="submit" 
                                    disabled={processing}
                                    className="inline-flex items-center px-4 py-2 bg-indigo-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-indigo-700 active:bg-indigo-900 focus:outline-none focus:border-indigo-900 focus:ring ring-indigo-300 disabled:opacity-75 transition ease-in-out duration-150"
                                >
                                    {processing ? 'Submitting...' : 'Submit Quote Request'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}