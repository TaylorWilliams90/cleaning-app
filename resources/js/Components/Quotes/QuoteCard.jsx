import React from 'react';
import { Clock, CheckCircle, Package, AlertTriangle } from 'lucide-react';

/**
 * Renders a card displaying the status and details of a single quote request.
 * This component is agnostic about where the data comes from (DB or API).
 * * @param {object} props
 * @param {object} props.quote The quote request object passed from the parent.
 */
export default function QuoteCard({ quote }) {
    let statusClass = 'bg-gray-100 text-gray-700';
    let statusIcon = <Clock className="w-4 h-4 mr-1" />;

    // Determine styling based on the status field
    switch (quote.status) {
        case 'pending':
            statusClass = 'bg-yellow-100 text-yellow-800 border-yellow-300';
            statusIcon = <Clock className="w-4 h-4 mr-1" />;
            break;
        case 'quoted':
            statusClass = 'bg-indigo-100 text-indigo-800 border-indigo-300';
            statusIcon = <Package className="w-4 h-4 mr-1" />;
            break;
        case 'completed':
            statusClass = 'bg-green-100 text-green-800 border-green-300';
            statusIcon = <CheckCircle className="w-4 h-4 mr-1" />;
            break;
        default:
            // Fallback for unknown/error status
            statusClass = 'bg-red-100 text-red-800 border-red-300';
            statusIcon = <AlertTriangle className="w-4 h-4 mr-1" />;
            break;
    }
    
    // Assuming date is a standard ISO string or timestamp from Laravel
    const dateSubmitted = quote.created_at ? 
        new Date(quote.created_at).toLocaleDateString('en-US', {
            year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
        }) : 'N/A';

    return (
        <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-indigo-400 hover:shadow-lg transition duration-300">
            <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-semibold text-gray-800">
                    Quote Request ID: <span className="font-mono text-sm">{quote.id}</span>
                </h3>
                <span className={`flex items-center text-xs font-medium px-3 py-1.5 rounded-full border ${statusClass} uppercase tracking-wider`}>
                    {statusIcon}
                    {quote.status || 'unknown'}
                </span>
            </div>
            
            <p className="text-sm text-gray-500 mb-4">
                Submitted on: <span className="font-medium text-gray-700">{dateSubmitted}</span>
            </p>

            <div className="border-t pt-4">
                <p className="font-medium text-gray-700 mb-2 flex items-center">
                    <Package className="w-4 h-4 mr-2 text-indigo-500" />
                    Requested Details:
                </p>
                <p className="text-sm text-gray-600 pl-6">
                    {quote.details || "No specific details provided."}
                </p>
            </div>
        </div>
    );
}