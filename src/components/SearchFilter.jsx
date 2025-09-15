
import React from 'react';

const SearchFilter = ({ searchTerm, onSearchChange, totalLeads, filteredCount }) => {
  const clearSearch = () => {
    onSearchChange('');
  };

  return (
    <div className="mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Search by name, email, or phone..."
          />
          {searchTerm && (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
              <button
                onClick={clearSearch}
                className="text-gray-400 hover:text-gray-600 focus:outline-none"
                title="Clear search"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          )}
        </div>

        {/* Search Results Info */}
        <div className="text-sm text-gray-500">
          {searchTerm ? (
            <span>
              Showing {filteredCount} of {totalLeads} leads
              {searchTerm && (
                <span className="ml-1">
                  for "<span className="font-medium text-gray-700">{searchTerm}</span>"
                </span>
              )}
            </span>
          ) : (
            <span>Total: {totalLeads} leads</span>
          )}
        </div>
      </div>

      {/* Search suggestions for no results */}
      {searchTerm && filteredCount === 0 && (
        <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-700">
            <strong>No results found.</strong> Try:
          </p>
          <ul className="mt-1 text-sm text-yellow-600 list-disc list-inside">
            <li>Checking your spelling</li>
            <li>Using partial names or email addresses</li>
            <li>Searching with phone numbers</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default SearchFilter;
