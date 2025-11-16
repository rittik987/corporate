import { SearchIcon, ExpandMoreIcon } from "./icons";

export const SearchAndFilterBar = () => {
  return (
    <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div className="sm:col-span-2 lg:col-span-2">
        <label className="flex h-12 w-full flex-col">
          <div className="flex h-full w-full flex-1 items-stretch rounded-lg bg-white shadow-sm">
            <div className="flex items-center justify-center pl-4 text-gray-400">
              <SearchIcon />
            </div>
            <input
              className="form-input h-full w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-lg border-none bg-white px-3 text-base text-gray-800 placeholder:text-gray-400 focus:outline-0 focus:ring-0"
              placeholder="Search documents..."
              value=""
            />
          </div>
        </label>
      </div>
      <button className="flex h-12 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-white pl-4 pr-3 shadow-sm transition-colors hover:bg-gray-50">
        <p className="text-sm font-medium leading-normal text-gray-700">
          Filter by Type
        </p>
        <ExpandMoreIcon />
      </button>
      <button className="flex h-12 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-white pl-4 pr-3 shadow-sm transition-colors hover:bg-gray-50">
        <p className="text-sm font-medium leading-normal text-gray-700">
          Filter by Application
        </p>
        <ExpandMoreIcon />
      </button>
    </div>
  );
};