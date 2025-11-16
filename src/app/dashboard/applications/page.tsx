// app/dashboard/applications/page.tsx
'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getMyApplications, type Application } from '@/lib/api/applications';
import Link from 'next/link';

type FilterStatus = 'ALL' | 'DRAFT' | 'SUBMITTED' | 'UNDER_REVIEW' | 'APPROVED' | 'COMPLETED' | 'REJECTED';

export default function ApplicationsPage() {
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('ALL');

  // Fetch applications based on filter with caching
  const { data, isLoading, refetch } = useQuery({
    queryKey: ['applications', statusFilter],
    queryFn: () => getMyApplications({ 
      status: statusFilter === 'ALL' ? undefined : statusFilter,
      limit: 100 
    }),
    staleTime: 1000 * 60 * 2, // 2 minutes
    gcTime: 1000 * 60 * 5, // 5 minutes
  });

  const statusCounts = {
    ALL: data?.data?.data?.pagination?.total || 0,
    DRAFT: data?.data?.data?.applications?.filter((app: Application) => app.status === 'DRAFT').length || 0,
    SUBMITTED: data?.data?.data?.applications?.filter((app: Application) => app.status === 'SUBMITTED').length || 0,
    UNDER_REVIEW: data?.data?.data?.applications?.filter((app: Application) => app.status === 'UNDER_REVIEW').length || 0,
    APPROVED: data?.data?.data?.applications?.filter((app: Application) => app.status === 'APPROVED').length || 0,
    COMPLETED: data?.data?.data?.applications?.filter((app: Application) => app.status === 'COMPLETED').length || 0,
    REJECTED: data?.data?.data?.applications?.filter((app: Application) => app.status === 'REJECTED').length || 0,
  };

  const statusTabs: { 
    label: string; 
    value: FilterStatus;
    icon: string;
    color: string;
  }[] = [
    { label: 'All', value: 'ALL', icon: 'list_alt', color: 'gray' },
    { label: 'Drafts', value: 'DRAFT', icon: 'draft', color: 'gray' },
    { label: 'Submitted', value: 'SUBMITTED', icon: 'send', color: 'blue' },
    { label: 'Under Review', value: 'UNDER_REVIEW', icon: 'pending_actions', color: 'yellow' },
    { label: 'Approved', value: 'APPROVED', icon: 'thumb_up', color: 'green' },
    { label: 'Completed', value: 'COMPLETED', icon: 'check_circle', color: 'green' },
    { label: 'Rejected', value: 'REJECTED', icon: 'cancel', color: 'red' },
  ];

  const applications = data?.data?.data?.applications || [];
  const totalCount = data?.data?.data?.pagination?.total || 0;

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-dark-charcoal">My Applications</h1>
            <p className="mt-2 text-dark-charcoal/70">
              Track and manage all your service applications
            </p>
          </div>
          <Link 
            href="/services"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-semibold"
          >
            <span className="material-symbols-outlined">add</span>
            New Application
          </Link>
        </div>
      </div>

      {/* Status Tabs */}
      <div className="bg-white rounded-xl border border-gray-200 p-3 mb-6 shadow-sm">
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {statusTabs.map((tab) => {
            const count = statusCounts[tab.value];
            const isActive = statusFilter === tab.value;
            
            return (
              <button
                key={tab.value}
                onClick={() => setStatusFilter(tab.value)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-primary text-white shadow-md'
                    : 'text-dark-charcoal/70 hover:bg-gray-100'
                }`}
              >
                <span className="material-symbols-outlined text-lg">
                  {tab.icon}
                </span>
                <span>{tab.label}</span>
                {count > 0 && (
                  <span className={`px-2 py-0.5 text-xs rounded-full font-semibold ${
                    isActive ? 'bg-white/25 text-white' : 'bg-gray-200 text-dark-charcoal'
                  }`}>
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Applications List */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        {isLoading ? (
          <div className="p-12 text-center">
            <div className="inline-block animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full"></div>
            <p className="mt-4 text-dark-charcoal/70 font-medium">Loading applications...</p>
          </div>
        ) : !applications || applications.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-6xl text-dark-charcoal/30">
                description
              </span>
            </div>
            <p className="text-dark-charcoal/70 mb-2 text-lg font-medium">
              {statusFilter === 'ALL' 
                ? 'No applications yet' 
                : `No ${statusFilter.toLowerCase().replace('_', ' ')} applications`}
            </p>
            <p className="text-dark-charcoal/50 text-sm mb-6">
              {statusFilter === 'ALL'
                ? 'Start your business journey by exploring our services'
                : 'Try selecting a different filter or create a new application'}
            </p>
            <Link
              href="/services"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-semibold"
            >
              <span className="material-symbols-outlined">store</span>
              Browse Services
              <span className="material-symbols-outlined text-lg">open_in_new</span>
            </Link>
          </div>
        ) : (
          <>
            {/* Results Header */}
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
              <div className="flex items-center justify-between">
                <p className="text-sm text-dark-charcoal/70">
                  Showing <span className="font-semibold text-dark-charcoal">{applications.length}</span> of{' '}
                  <span className="font-semibold text-dark-charcoal">{totalCount}</span> applications
                </p>
                <button
                  onClick={() => refetch()}
                  className="flex items-center gap-1 text-sm text-primary hover:text-primary/80 font-medium"
                >
                  <span className="material-symbols-outlined text-lg">refresh</span>
                  Refresh
                </button>
              </div>
            </div>

            {/* Applications Grid */}
            <div className="divide-y divide-gray-200">
              {applications.map((application: Application) => (
                <Link
                  key={application.id}
                  href={
                    application.status === 'DRAFT'
                      ? `/services/apply/step1-details?service=${application.service.slug}&applicationId=${application.id}`
                      : `/dashboard/applications/${application.id}`
                  }
                  className="block p-6 hover:bg-gray-50 transition-all group"
                >
                  <div className="flex items-start justify-between gap-6">
                    {/* Left: Service Info */}
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center text-3xl shrink-0 group-hover:scale-105 transition-transform">
                        {application.service.icon || '📄'}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-dark-charcoal mb-1 group-hover:text-primary transition-colors">
                          {application.service.name}
                        </h3>
                        <p className="text-xs text-dark-charcoal/50 mb-3 font-mono">
                          ID: {application.id.slice(0, 16)}...
                        </p>
                        
                        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-dark-charcoal/70">
                          <div className="flex items-center gap-1.5">
                            <span className="material-symbols-outlined text-base text-primary">
                              calendar_today
                            </span>
                            <span className="font-medium">Applied:</span>
                            <span>
                              {new Date(application.createdAt).toLocaleDateString('en-IN', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric'
                              })}
                            </span>
                          </div>
                          
                          {application.updatedAt && application.updatedAt !== application.createdAt && (
                            <div className="flex items-center gap-1.5">
                              <span className="material-symbols-outlined text-base text-blue-600">
                                update
                              </span>
                              <span className="font-medium">Updated:</span>
                              <span>
                                {new Date(application.updatedAt).toLocaleDateString('en-IN', {
                                  day: 'numeric',
                                  month: 'short',
                                  year: 'numeric'
                                })}
                              </span>
                            </div>
                          )}
                          
                          {application.service.deliveryTime && (
                            <div className="flex items-center gap-1.5">
                              <span className="material-symbols-outlined text-base text-green-600">
                                schedule
                              </span>
                              <span className="font-medium">Delivery:</span>
                              <span>{application.service.deliveryTime}</span>
                            </div>
                          )}
                          
                          {application.service.totalPrice && (
                            <div className="flex items-center gap-1.5">
                              <span className="material-symbols-outlined text-base text-secondary-accent">
                                payments
                              </span>
                              <span className="font-medium">Amount:</span>
                              <span className="font-semibold">₹{application.service.totalPrice.toLocaleString('en-IN')}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    {/* Right: Status & Actions */}
                    <div className="flex flex-col items-end gap-3 shrink-0">
                      <span className={`px-4 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap ${
                        application.status === 'COMPLETED' ? 'bg-green-100 text-green-700' :
                        application.status === 'DRAFT' ? 'bg-gray-100 text-gray-700' :
                        application.status === 'SUBMITTED' ? 'bg-blue-100 text-blue-700' :
                        application.status === 'UNDER_REVIEW' ? 'bg-yellow-100 text-yellow-700' :
                        application.status === 'APPROVED' ? 'bg-green-100 text-green-700' :
                        application.status === 'REJECTED' ? 'bg-red-100 text-red-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {application.status.replace('_', ' ')}
                      </span>
                      
                      <div className="flex items-center gap-2 px-5 py-2 text-primary border-2 border-primary rounded-lg group-hover:bg-primary group-hover:text-white transition-all font-semibold group-hover:shadow-md">
                        {application.status === 'DRAFT' ? (
                          <>
                            <span className="material-symbols-outlined text-lg">edit</span>
                            Continue
                          </>
                        ) : (
                          <>
                            <span className="material-symbols-outlined text-lg">visibility</span>
                            View Details
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
