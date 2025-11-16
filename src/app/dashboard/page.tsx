// app/dashboard/page.tsx
'use client';

import { useAuth } from '@/lib/contexts/AuthContext';
import { useQuery } from '@tanstack/react-query';
import { getMyApplications } from '@/lib/api/applications';
import { getDashboardStats } from '@/lib/api/dashboard';
import Link from 'next/link';

export default function DashboardPage() {
  const { user } = useAuth();

  // Fetch dashboard statistics with caching
  const { data: statsData, isLoading: statsLoading } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: getDashboardStats,
    staleTime: 1000 * 60 * 5, // 5 minutes
    gcTime: 1000 * 60 * 10, // 10 minutes (formerly cacheTime)
  });

  // Fetch recent applications with caching
  const { data: appsData, isLoading: appsLoading } = useQuery({
    queryKey: ['recent-applications', 5],
    queryFn: () => getMyApplications({ limit: 5 }),
    staleTime: 1000 * 60 * 2, // 2 minutes
    gcTime: 1000 * 60 * 5, // 5 minutes
  });

  const stats = statsData?.data;
  const recentApps = appsData?.data?.data?.applications || [];

  return (
    <div>
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-dark-charcoal">
          Welcome back, {user?.name || 'User'}!
        </h1>
        <p className="mt-2 text-dark-charcoal/70">
          Here's an overview of your applications and services.
        </p>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Total Applications */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-2xl">
                description
              </span>
            </div>
            <div className="text-right">
              <p className="text-sm text-dark-charcoal/60 font-medium">Total</p>
              <p className="text-3xl font-bold text-dark-charcoal">
                {statsLoading ? '...' : stats?.totalApplications || 0}
              </p>
            </div>
          </div>
          <p className="text-sm text-dark-charcoal/70">Applications</p>
        </div>

        {/* In Progress */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-blue-600 text-2xl">
                pending_actions
              </span>
            </div>
            <div className="text-right">
              <p className="text-sm text-dark-charcoal/60 font-medium">Active</p>
              <p className="text-3xl font-bold text-blue-600">
                {statsLoading ? '...' : stats?.inProgressApplications || 0}
              </p>
            </div>
          </div>
          <p className="text-sm text-dark-charcoal/70">In Progress</p>
        </div>

        {/* Completed */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-green-600 text-2xl">
                check_circle
              </span>
            </div>
            <div className="text-right">
              <p className="text-sm text-dark-charcoal/60 font-medium">Done</p>
              <p className="text-3xl font-bold text-green-600">
                {statsLoading ? '...' : stats?.completedApplications || 0}
              </p>
            </div>
          </div>
          <p className="text-sm text-dark-charcoal/70">Completed</p>
        </div>

        {/* Drafts */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gray-500/10 rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-gray-600 text-2xl">
                draft
              </span>
            </div>
            <div className="text-right">
              <p className="text-sm text-dark-charcoal/60 font-medium">Saved</p>
              <p className="text-3xl font-bold text-gray-600">
                {statsLoading ? '...' : stats?.draftApplications || 0}
              </p>
            </div>
          </div>
          <p className="text-sm text-dark-charcoal/70">Draft</p>
        </div>
      </div>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Total Spent */}
        <div className="bg-linear-to-br from-primary to-primary/80 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-sm font-medium mb-1">Total Spent</p>
              <p className="text-3xl font-bold">
                {statsLoading ? '...' : `₹${(stats?.totalSpent || 0).toLocaleString('en-IN')}`}
              </p>
            </div>
            <div className="w-14 h-14 bg-white/20 rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-3xl">
                payments
              </span>
            </div>
          </div>
        </div>

        {/* Services Available */}
        <div className="bg-linear-to-br from-secondary-accent to-secondary-accent/80 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-sm font-medium mb-1">Quick Action</p>
              <Link 
                href="/services"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-2 px-4 py-2 bg-white text-secondary-accent rounded-lg font-semibold text-sm hover:bg-white/90 transition-colors"
              >
                Browse Services
                <span className="material-symbols-outlined text-lg">open_in_new</span>
              </Link>
            </div>
            <div className="w-14 h-14 bg-white/20 rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-3xl">
                store
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Applications */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-dark-charcoal">
            Recent Applications
          </h2>
          <Link 
            href="/dashboard/applications"
            className="text-primary hover:text-primary/80 text-sm font-medium flex items-center gap-1"
          >
            View All
            <span className="material-symbols-outlined text-lg">arrow_forward</span>
          </Link>
        </div>

        {appsLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
          </div>
        ) : !recentApps || recentApps.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-5xl text-dark-charcoal/30">
                description
              </span>
            </div>
            <p className="text-dark-charcoal/70 mb-4 text-lg font-medium">No applications yet</p>
            <p className="text-dark-charcoal/50 text-sm mb-6">Start your business journey by browsing our services</p>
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
          <div className="space-y-3">
            {recentApps.map((application) => (
              <Link
                key={application.id}
                href={`/dashboard/applications/${application.id}`}
                className="block border border-gray-200 rounded-lg p-4 hover:border-primary hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                      <span className="text-3xl">{application.service.icon || '📄'}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-dark-charcoal mb-1 truncate">
                        {application.service.name}
                      </h3>
                      <div className="flex items-center gap-3 text-sm text-dark-charcoal/60">
                        <span className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-base">calendar_today</span>
                          {new Date(application.createdAt).toLocaleDateString('en-IN', { 
                            day: 'numeric', 
                            month: 'short',
                            year: 'numeric'
                          })}
                        </span>
                        {application.service.deliveryTime && (
                          <span className="flex items-center gap-1">
                            <span className="material-symbols-outlined text-base">schedule</span>
                            {application.service.deliveryTime}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 ml-4">
                    <span className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap ${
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
                    
                    <span className="material-symbols-outlined text-primary">
                      arrow_forward
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
