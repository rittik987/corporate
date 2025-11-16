import { NotificationIcon } from "./icons";

export const ActionRequiredCard = () => {
  return (
    <div className="bg-white rounded-lg shadow-sm border-l-4 border-secondary-accent">
      <div className="p-6">
        <div className="flex items-center gap-4">
          <div className="flex-shrink-0">
            <NotificationIcon />
          </div>
          <div>
            <h3 className="text-lg font-bold text-content-text">Action Required: Upload Additional Documents</h3>
            <p className="text-sm text-gray-600 mt-1">Please upload the requested documents to proceed with your application. The deadline for submission is November 15, 2023.</p>
          </div>
          <button className="ml-auto flex-shrink-0 bg-secondary-accent text-white text-sm font-bold py-2.5 px-5 rounded-lg hover:bg-primary/90 transition-colors whitespace-nowrap">Upload Documents</button>
        </div>
      </div>
    </div>
  );
};