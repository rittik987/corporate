import { DraftIcon } from "./icons";

export const AttachedDocuments = () => {
  return (
    <div className="bg-white rounded-lg shadow-sm">
      <div className="p-6">
        <h3 className="text-lg font-bold text-content-text mb-4">Attached Documents</h3>
        <ul className="space-y-3">
          <li className="flex items-center justify-between p-3 border border-gray-200 rounded">
            <div className="flex items-center gap-3">
              <DraftIcon />
              <p className="text-sm font-medium text-content-text">Certificate_of_Incorporation.pdf</p>
            </div>
            <a className="text-secondary-accent hover:underline text-sm font-semibold" href="#">Download</a>
          </li>
          <li className="flex items-center justify-between p-3 border border-gray-200 rounded">
            <div className="flex items-center gap-3">
              <DraftIcon />
              <p className="text-sm font-medium text-content-text">Business_Plan_Q4.pdf</p>
            </div>
            <a className="text-secondary-accent hover:underline text-sm font-semibold" href="#">Download</a>
          </li>
        </ul>
      </div>
    </div>
  );
};