import { SearchIcon } from "./icons";

export const TicketFilters = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 mb-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
        <div className="col-span-1 md:col-span-2 lg:col-span-2">
          <label
            className="block text-sm font-medium text-gray-600 mb-1"
            htmlFor="search-ticket"
          >
            Search Tickets
          </label>
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <SearchIcon />
            </div>
            <input
              className="form-input w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-accent/50 focus:border-secondary-accent"
              id="search-ticket"
              placeholder="Search by ticket subject..."
              type="text"
            />
          </div>
        </div>
        <div>
          <label
            className="block text-sm font-medium text-gray-600 mb-1"
            htmlFor="status-filter"
          >
            Status
          </label>
          <select
            className="form-select w-full border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-accent/50 focus:border-secondary-accent"
            id="status-filter"
          >
            <option>All</option>
            <option>Open</option>
            <option>Pending User Action</option>
            <option>Resolved</option>
          </select>
        </div>
        <div>
          <label
            className="block text-sm font-medium text-gray-600 mb-1"
            htmlFor="date-range"
          >
            Date Range
          </label>
          <input
            className="form-input w-full border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-accent/50 focus:border-secondary-accent"
            id="date-range"
            type="date"
          />
        </div>
      </div>
    </div>
  );
};