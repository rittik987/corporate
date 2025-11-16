import { ApplicationsTable } from "@/components/applications-table";

export default function DashboardPage() {
  return (
    <div className="max-w-7xl mx-auto p-6 md:p-10 pt-20 md:pt-10">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold font-display text-gray-900 dark:text-white">My Applications</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">View and manage all your submitted applications.</p>
      </div>
      <ApplicationsTable />
    </div>
  );
}