export const TicketsTable = () => {
    return (
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold font-heading text-gray-800">Previous Tickets</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-600">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                <th className="px-6 py-3" scope="col">Ticket ID</th>
                <th className="px-6 py-3" scope="col">Subject</th>
                <th className="px-6 py-3" scope="col">Date Created</th>
                <th className="px-6 py-3" scope="col">Status</th>
                <th className="px-6 py-3" scope="col"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-white border-b hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">#CS-83619</td>
                <td className="px-6 py-4">Issue with document upload</td>
                <td className="px-6 py-4">2023-10-26</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">Open</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="font-medium text-secondary-accent hover:underline">View Details</button>
                </td>
              </tr>
              <tr className="bg-white border-b hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">#CS-83502</td>
                <td className="px-6 py-4">Login problem on mobile app</td>
                <td className="px-6 py-4">2023-10-22</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary-accent/20 text-secondary-accent">Pending User Action</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="font-medium text-secondary-accent hover:underline">View Details</button>
                </td>
              </tr>
              <tr className="bg-white border-b hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">#CS-83498</td>
                <td className="px-6 py-4">How to update my profile?</td>
                <td className="px-6 py-4">2023-10-19</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">Resolved</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="font-medium text-secondary-accent hover:underline">View Details</button>
                </td>
              </tr>
              <tr className="bg-white hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">#CS-83415</td>
                <td className="px-6 py-4">Billing inquiry for last month</td>
                <td className="px-6 py-4">2023-10-15</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">Resolved</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="font-medium text-secondary-accent hover:underline">View Details</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    );
  };