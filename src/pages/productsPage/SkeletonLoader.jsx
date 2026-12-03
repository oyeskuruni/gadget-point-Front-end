import React from 'react';

export default function SkeletonLoader() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="bg-white rounded-xl border border-gray-100 p-5 space-y-4 animate-pulse">
                    <div className="bg-gray-200 h-48 rounded-lg w-full"></div>
                    <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                    <div className="h-3 bg-gray-200 rounded w-full"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                    <div className="h-10 bg-gray-200 rounded-lg w-full"></div>
                </div>
            ))}
        </div>
    );
}