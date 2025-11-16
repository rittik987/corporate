export const ApplicationSummary = () => {
  return (
    <div className="bg-white rounded-lg shadow-sm">
      <div className="p-6">
        <h3 className="text-lg font-bold text-content-text mb-4">Application Summary</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4 text-sm">
          <div className="flex flex-col">
            <span className="text-gray-500">Application ID</span>
            <span className="font-semibold text-content-text">#BL-873420</span>
          </div>
          <div className="flex flex-col">
            <span className="text-gray-500">Submission Date</span>
            <span className="font-semibold text-content-text">2023-10-27</span>
          </div>
          <div className="flex flex-col">
            <span className="text-gray-500">Application Type</span>
            <span className="font-semibold text-content-text">New Business License</span>
          </div>
          <div className="flex flex-col">
            <span className="text-gray-500">Company Name</span>
            <span className="font-semibold text-content-text">Innovate Solutions Inc.</span>
          </div>
          <div className="flex flex-col">
            <span className="text-gray-500">Status</span>
            <span className="font-semibold text-secondary-accent">Action Required</span>
          </div>
        </div>
      </div>
    </div>
  );
};