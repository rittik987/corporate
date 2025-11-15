// app/(dashboard)/dashboard/applications/page.tsx
'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getMyApplications } from '@/lib/api/applications';

type FilterStatus = 'ALL' | 'DRAFT' | 'SUBMITTED' | 'UNDER_REVIEW' | 'APPROVED' | 'COMPLETED' | 'REJECTED';

export default function ApplicationsPage() {
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('ALL');

  const { data, isLoading } = useQuery({
    queryKey: ['applications', statusFilter],
    queryFn: () => getMyApplications({ 
      status: statusFilter === 'ALL' ? undefined : statusFilter,
      limit: 50 
    }),
  });

  const statusCounts = {
    ALL: data?.data.pagination.total || 0,
    DRAFT: data?.data.applications.filter(app => app.status === 'DRAFT').length || 0,
    SUBMITTED: data?.data.applications.filter(app => app.status === 'SUBMITTED').length || 0,
    UNDER_REVIEW: data?.data.applications.filter(app => app.status === 'UNDER_REVIEW').length || 0,
    APPROVED: data?.data.applications.filter(app => app.status === 'APPROVED').length || 0,
    COMPLETED: data?.data.applications.filter(app => app.status === 'COMPLETED').length || 0,
    REJECTED: data?.data.applications.filter(app => app.status === 'REJECTED').length || 0,
  };

  const statusTabs: { label: string; value: FilterStatus }[] = [
    { label: 'All', value: 'ALL' },
    { label: 'Drafts', value: 'DRAFT' },
    { label: 'Submitted', value: 'SUBMITTED' },
    { label: 'Under Review', value: 'UNDER_REVIEW' },
    { label: 'Approved', value: 'APPROVED' },
    { label: 'Completed', value: 'COMPLETED' },
    { label: 'Rejected', value: 'REJECTED' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-dark-charcoal">My Applications</h1>
        <p className="mt-2 text-dark-charcoal/70">
          Track and manage all your service applications
        </p>
      </div>

      {/* Status Tabs */}
      <div className="bg-white rounded-lg border border-gray-200 p-2 mb-6 overflow-x-auto">
        <div className="flex gap-2">
          {statusTabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setStatusFilter(tab.value)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${
                statusFilter === tab.value
                  ? 'bg-teal-primary text-white'
                  : 'text-dark-charcoal/70 hover:bg-gray-100'
              }`}
            >
              {tab.label}
              {statusCounts[tab.value] > 0 && (
                <span className="ml-2 px-2 py-0.5 text-xs rounded-full bg-white/20">
                  {statusCounts[tab.value]}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Applications List */}
      <div className="bg-white rounded-lg border border-gray-200">
        {isLoading ? (
          <div className="p-8 text-center">
            <div className="inline-block animate-spin w-8 h-8 border-4 border-teal-primary border-t-transparent rounded-full"></div>
            <p className="mt-4 text-dark-charcoal/70">Loading applications...</p>
          </div>
        ) : data?.data.applications.length === 0 ? (
          <div className="p-8 text-center">
            <span className="material-symbols-outlined text-6xl text-dark-charcoal/30 mb-4">
              description
            </span>
            <p className="text-dark-charcoal/70 mb-4">
              {statusFilter === 'ALL' 
                ? 'No applications yet' 
                : `No ${statusFilter.toLowerCase().replace('_', ' ')} applications`}
            </p>
            <a
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-teal-primary text-white rounded-lg hover:bg-teal-primary/90"
            >
              Browse Services
            </a>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {data?.data.applications.map((application) => (
              <div
                key={application.id}
                className="p-6 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-16 h-16 bg-teal-primary/10 rounded-lg flex items-center justify-center text-3xl shrink-0">
                      {application.service.icon || '📄'}
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-dark-charcoal mb-1">
                        {application.service.name}
                      </h3>
                      <p className="text-sm text-dark-charcoal/70 mb-3">
                        Application ID: {application.id}
                      </p>
                      
                      <div className="flex flex-wrap gap-4 text-sm text-dark-charcoal/70">
                        <div className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-base">
                            calendar_today
                          </span>
                          <span>Applied: {new Date(application.createdAt).toLocaleDateString()}</span>
                        </div>
                        
                        {application.updatedAt && (
                          <div className="flex items-center gap-1">
                            <span className="material-symbols-outlined text-base">
                              update
                            </span>
                            <span>Updated: {new Date(application.updatedAt).toLocaleDateString()}</span>
                          </div>
                        )}
                        
                        {application.paymentId && (
                          <div className="flex items-center gap-1">
                            <span className="material-symbols-outlined text-base">
                              payments
                            </span>
                            <span>Payment: Pending</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 ml-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap ${
                      application.status === 'COMPLETED' ? 'bg-green-100 text-green-700' :
                      application.status === 'DRAFT' ? 'bg-gray-100 text-gray-700' :
                      application.status === 'SUBMITTED' ? 'bg-blue-100 text-blue-700' :
                      application.status === 'UNDER_REVIEW' ? 'bg-yellow-100 text-yellow-700' :
                      application.status === 'APPROVED' ? 'bg-teal-100 text-teal-700' :
                      application.status === 'REJECTED' ? 'bg-red-100 text-red-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {application.status.replace('_', ' ')}
                    </span>
                    
                    <a
                      href={
                        application.status === 'DRAFT'
                          ? `/services/apply/${application.service.slug}/step-1?applicationId=${application.id}`
                          : `/dashboard/applications/${application.id}`
                      }
                      className="px-4 py-2 text-teal-primary border border-teal-primary rounded-lg hover:bg-teal-primary hover:text-white transition-colors whitespace-nowrap"
                    >
                      {application.status === 'DRAFT' ? 'Continue' : 'View Details'}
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
