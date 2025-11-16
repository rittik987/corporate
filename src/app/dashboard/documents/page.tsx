'use client';

import { useQuery } from '@tanstack/react-query';
import { getApplicationsWithDocuments } from '@/lib/api/documents';
import Link from 'next/link';
import { Loader2, FileText, Download, Upload, CheckCircle2, AlertCircle, Clock, ChevronRight } from 'lucide-react';

export default function MyDocumentsPage() {
  const { data: applications, isLoading, error, refetch } = useQuery({
    queryKey: ['applications-documents'],
    queryFn: getApplicationsWithDocuments,
    staleTime: 2 * 60 * 1000, // 2 minutes
    gcTime: 5 * 60 * 1000, // 5 minutes
  });

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-[#004D40]" />
          <p className="text-sm text-gray-600">Loading documents...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center gap-4">
        <AlertCircle className="h-12 w-12 text-red-500" />
        <p className="text-gray-600">Failed to load documents</p>
        <button
          onClick={() => refetch()}
          className="rounded-lg bg-[#004D40] px-4 py-2 text-white transition-colors hover:bg-[#00695C]"
        >
          Try Again
        </button>
      </div>
    );
  }

  // Filter out draft applications (only show submitted applications with documents)
  const activeApplications = applications?.filter(app => app.status !== 'DRAFT') || [];

  return (
    <div className="mx-auto max-w-7xl">
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-poppins text-3xl font-bold leading-tight tracking-tight text-[#0f172a] sm:text-4xl">
            My Documents
          </h1>
          <p className="mt-2 text-gray-600">
            View and manage all your application documents in one place
          </p>
        </div>
        <button
          onClick={() => refetch()}
          className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-700 transition-all hover:bg-gray-50"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Refresh
        </button>
      </div>

      {/* Applications List */}
      {activeApplications.length === 0 ? (
        <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-12">
          <FileText className="mb-4 h-16 w-16 text-gray-400" />
          <h3 className="mb-2 text-xl font-semibold text-gray-900">No Documents Yet</h3>
          <p className="mb-6 text-center text-gray-600">
            Submit an application to start managing documents
          </p>
          <Link
            href="/services"
            target="_blank"
            className="rounded-lg bg-[#004D40] px-6 py-3 text-white transition-colors hover:bg-[#00695C]"
          >
            Browse Services
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {activeApplications.map((application) => {
            const hasAdminDocuments = application.adminDeliveredCount > 0;
            const hasPendingRequests = application.pendingRequestsCount > 0;
            const hasUserDocuments = application.userUploadedCount > 0;

            // Get status badge color
            const getStatusColor = () => {
              switch (application.status) {
                case 'COMPLETED':
                  return 'bg-green-100 text-green-800';
                case 'APPROVED':
                  return 'bg-blue-100 text-blue-800';
                case 'UNDER_REVIEW':
                  return 'bg-yellow-100 text-yellow-800';
                case 'REJECTED':
                  return 'bg-red-100 text-red-800';
                default:
                  return 'bg-gray-100 text-gray-800';
              }
            };

            return (
              <Link
                key={application.id}
                href={`/dashboard/documents/${application.id}`}
                className="block rounded-xl border border-gray-200 bg-white p-6 transition-all hover:border-[#004D40] hover:shadow-lg"
              >
                <div className="flex items-start justify-between gap-4">
                  {/* Left: Service Info */}
                  <div className="flex-1">
                    <div className="mb-3 flex items-center gap-3">
                      {application.service?.icon && (
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#004D40]/10">
                          <span className="text-xl">{application.service.icon}</span>
                        </div>
                      )}
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {application.service?.name || 'Unknown Service'}
                        </h3>
                        <p className="text-sm text-gray-500">
                          App ID: {application.applicationNumber}
                        </p>
                      </div>
                    </div>

                    {/* Document Stats */}
                    <div className="flex flex-wrap gap-4">
                      {/* User Uploaded Documents */}
                      {hasUserDocuments && (
                        <div className="flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-1.5">
                          <Upload className="h-4 w-4 text-blue-600" />
                          <span className="text-sm font-medium text-blue-900">
                            {application.userUploadedCount} Uploaded
                          </span>
                        </div>
                      )}

                      {/* Admin Delivered Documents */}
                      {hasAdminDocuments && (
                        <div className="flex items-center gap-2 rounded-lg bg-green-50 px-3 py-1.5">
                          <CheckCircle2 className="h-4 w-4 text-green-600" />
                          <span className="text-sm font-medium text-green-900">
                            {application.adminDeliveredCount} Received
                          </span>
                        </div>
                      )}

                      {/* Pending Requests */}
                      {hasPendingRequests && (
                        <div className="flex items-center gap-2 rounded-lg bg-orange-50 px-3 py-1.5">
                          <Clock className="h-4 w-4 text-orange-600" />
                          <span className="text-sm font-medium text-orange-900">
                            {application.pendingRequestsCount} Pending
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right: Status & Action */}
                  <div className="flex flex-col items-end gap-3">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusColor()}`}>
                      {application.status.replace('_', ' ')}
                    </span>
                    <div className="flex items-center gap-1 text-sm font-medium text-[#004D40]">
                      View Details
                      <ChevronRight className="h-4 w-4" />
                    </div>
                  </div>
                </div>

                {/* Additional Info */}
                {hasPendingRequests && (
                  <div className="mt-4 flex items-center gap-2 rounded-lg border border-orange-200 bg-orange-50 px-3 py-2">
                    <AlertCircle className="h-4 w-4 text-orange-600" />
                    <span className="text-sm text-orange-900">
                      Action required: Admin requested additional documents
                    </span>
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}