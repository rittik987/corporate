import { applications } from "@/data/applications";
import Link from "next/link";

export const ApplicationsTable = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden @container">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-600 dark:text-gray-300">
          <thead className="text-xs text-gray-700 dark:text-gray-400 uppercase bg-gray-50 dark:bg-gray-700">
            <tr>
              <th className="px-6 py-4 font-medium" scope="col">Service Name</th>
              <th className="px-6 py-4 font-medium" scope="col">App ID</th>
              <th className="px-6 py-4 font-medium" scope="col">Date</th>
              <th className="px-6 py-4 font-medium" scope="col">Status</th>
              <th className="px-6 py-4 font-medium text-right" scope="col">Action</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((app) => (
              <tr key={app.id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700">
                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">{app.serviceName}</td>
                <td className="px-6 py-4">{app.appId}</td>
                <td className="px-6 py-4">{app.date}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-3 py-1 text-xs font-medium rounded-full ${app.status === 'Completed' ? 'bg-teal-100 text-teal-800 dark:bg-primary dark:text-teal-100' : app.status === 'In Progress' ? 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200' : 'bg-red-100 text-red-800 dark:bg-secondary-accent/30 dark:text-red-100'}`}>
                    {app.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <Link href={`/dashboard/applications/${app.id}`}>
                    <button className="bg-secondary-accent hover:bg-opacity-90 text-white text-xs font-bold py-2 px-4 rounded-lg transition-colors">
                      View Details
                    </button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};