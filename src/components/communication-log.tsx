import { PersonIcon, CampaignIcon } from "./icons";

export const CommunicationLog = () => {
  return (
    <div className="bg-white rounded-lg shadow-sm">
      <div className="p-6">
        <h3 className="text-lg font-bold text-content-text mb-4">Communication Log</h3>
        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
              <PersonIcon />
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <p className="font-semibold text-content-text">Case Officer</p>
                <p className="text-xs text-gray-500">November 08, 2023</p>
              </div>
              <p className="text-sm text-gray-600 mt-1">Your application requires additional proof of address. Please upload a recent utility bill.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
              <CampaignIcon />
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <p className="font-semibold text-content-text">System Notification</p>
                <p className="text-xs text-gray-500">October 27, 2023</p>
              </div>
              <p className="text-sm text-gray-600 mt-1">Application successfully submitted and is now in review.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};