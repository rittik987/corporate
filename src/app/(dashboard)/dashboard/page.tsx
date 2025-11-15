// app/(dashboard)/dashboard/page.tsx
'use client';

import { useAuth } from '@/lib/contexts/AuthContext';
import { useQuery } from '@tanstack/react-query';
import { getMyApplications } from '@/lib/api/applications';

export default function DashboardPage() {
  const { user } = useAuth();

  const { data, isLoading } = useQuery({
    queryKey: ['my-applications'],
    queryFn: () => getMyApplications({ limit: 5 }),
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-dark-charcoal">
          Welcome back, {user?.name || 'User'}!
        </h1>
        <p className="mt-2 text-dark-charcoal/70">
          Here's an overview of your applications and services.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-teal-primary/10 rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-teal-primary">
                description
              </span>
            </div>
            <div>
              <p className="text-sm text-dark-charcoal/70">Total Applications</p>
              <p className="text-2xl font-bold text-dark-charcoal">
                {data?.data?.pagination?.total || 0}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-orange-500">
                pending_actions
              </span>
            </div>
            <div>
              <p className="text-sm text-dark-charcoal/70">In Progress</p>
              <p className="text-2xl font-bold text-dark-charcoal">
                {data?.data?.applications?.filter(app => 
                  ['SUBMITTED', 'UNDER_REVIEW'].includes(app.status)
                ).length || 0}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-green-500">
                check_circle
              </span>
            </div>
            <div>
              <p className="text-sm text-dark-charcoal/70">Completed</p>
              <p className="text-2xl font-bold text-dark-charcoal">
                {data?.data?.applications?.filter(app => 
                  app.status === 'COMPLETED'
                ).length || 0}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Applications */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-dark-charcoal mb-4">
          Recent Applications
        </h2>

        {isLoading ? (
          <p className="text-dark-charcoal/70">Loading...</p>
        ) : !data?.data?.applications || data.data.applications.length === 0 ? (
          <div className="text-center py-8">
            <span className="material-symbols-outlined text-6xl text-dark-charcoal/30 mb-4">
              description
            </span>
            <p className="text-dark-charcoal/70 mb-4">No applications yet</p>
            <a
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-teal-primary text-white rounded-lg hover:bg-teal-primary/90"
            >
              Browse Services
            </a>
          </div>
        ) : (
          <div className="space-y-4">
            {data.data.applications.map((application) => (
              <div
                key={application.id}
                className="border border-gray-200 rounded-lg p-4 hover:border-teal-primary transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-teal-primary/10 rounded-lg flex items-center justify-center text-2xl">
                      {application.service.icon || '📄'}
                    </div>
                    <div>
                      <h3 className="font-semibold text-dark-charcoal">
                        {application.service.name}
                      </h3>
                      <p className="text-sm text-dark-charcoal/70">
                        Applied on {new Date(application.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      application.status === 'COMPLETED' ? 'bg-green-100 text-green-700' :
                      application.status === 'DRAFT' ? 'bg-gray-100 text-gray-700' :
                      application.status === 'SUBMITTED' ? 'bg-blue-100 text-blue-700' :
                      application.status === 'UNDER_REVIEW' ? 'bg-yellow-100 text-yellow-700' :
                      application.status === 'REJECTED' ? 'bg-red-100 text-red-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {application.status.replace('_', ' ')}
                    </span>
                    
                    <a
                      href={`/dashboard/applications/${application.id}`}
                      className="text-teal-primary hover:text-teal-primary/80"
                    >
                      View Details →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
