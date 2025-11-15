// src/components/service/SearchBar.tsx

export const SearchBar = () => {
  return (
    <>
      {/* Non-sticky title section - scrolls away */}
      <section className="w-full bg-white py-6 text-center md:py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl font-bold text-dark-charcoal md:text-4xl">
            All Business Services
          </h1>
          <p className="mx-auto mt-2 max-w-3xl text-sm text-gray-600 md:text-base">
            Find the right service to grow and manage your business with ease.
          </p>
        </div>
      </section>

      {/* Sticky search input section - stays at top when scrolling */}
      {/* Header height is ~64px, so top-16 (64px) positions it below header */}
      <section className="sticky top-12 z-30 w-full bg-white py-4 shadow-sm lg:static lg:shadow-none">
        <div className="container mx-auto px-4">
          <div className="relative mx-auto max-w-2xl">
            <label className="sr-only" htmlFor="search">
              Search for services
            </label>
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
              <svg
                className="size-5 text-gray-500"
                fill="currentColor"
                viewBox="0 0 256 256"
              >
                <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"></path>
              </svg>
            </div>
            <input
              className="w-full rounded-full border border-gray-300 bg-gray-50 py-2.5 pl-12 pr-4 text-sm text-dark-charcoal placeholder-gray-500 shadow-sm focus:border-primary focus:ring-1 focus:ring-primary md:text-base"
              id="search"
              placeholder="Search Services"
              type="search"
            />
          </div>
        </div>
      </section>
    </>
  );
};