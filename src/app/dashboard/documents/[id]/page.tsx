'use client';

import { useQuery } from '@tanstack/react-query';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  Loader2,
  ArrowLeft,
  FileText,
  Download,
  Upload,
  CheckCircle2,
  XCircle,
  Clock,
  AlertCircle,
  Trash2,
  Eye,
} from 'lucide-react';
import { getApplicationsWithDocuments, downloadDocument } from '@/lib/api/documents';
import { UploadDocumentModal } from '@/components/upload-document-modal';

export default function DocumentDetailPage() {
  const params = useParams();
  const router = useRouter();
  const applicationId = params.id as string;
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<any>(null);

  const { data: applications, isLoading, error, refetch } = useQuery({
    queryKey: ['applications-documents'],
    queryFn: getApplicationsWithDocuments,
    staleTime: 2 * 60 * 1000,
    gcTime: 5 * 60 * 1000,
  });

  const application = applications?.find(app => app.id === applicationId);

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

  if (error || !application) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center gap-4">
        <AlertCircle className="h-12 w-12 text-red-500" />
        <p className="text-gray-600">Application not found</p>
        <button
          onClick={() => router.push('/dashboard/documents')}
          className="rounded-lg bg-[#004D40] px-4 py-2 text-white transition-colors hover:bg-[#00695C]"
        >
          Back to Documents
        </button>
      </div>
    );
  }

  // Categorize documents
  const userUploadedDocs = application.documents.filter(d => d.category === 'USER_UPLOADED');
  const adminDeliveredDocs = application.documents.filter(d => d.category === 'ADMIN_DELIVERED');
  const pendingRequests = application.documentRequests?.filter(r => !r.isFulfilled) || [];
  const fulfilledRequests = application.documentRequests?.filter(r => r.isFulfilled) || [];

  // Status badge color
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

  const formatFileSize = (bytes?: number) => {
    if (!bytes) return 'Unknown size';
    const mb = bytes / (1024 * 1024);
    if (mb >= 1) return `${mb.toFixed(2)} MB`;
    return `${(bytes / 1024).toFixed(2)} KB`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="mx-auto max-w-7xl">
      {/* Header */}
      <div className="mb-6">
        <div className="mb-4 flex items-center justify-between">
          <button
            onClick={() => router.push('/dashboard/documents')}
            className="flex items-center gap-2 text-gray-600 transition-colors hover:text-gray-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Documents
          </button>
          {application.status === 'DRAFT' && (
            <button
              onClick={() => {
                setSelectedRequest(null);
                setUploadModalOpen(true);
              }}
              className="flex items-center gap-2 rounded-lg bg-[#004D40] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#00695C]"
            >
              <Upload className="h-4 w-4" />
              Upload Document
            </button>
          )}
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              {application.service?.icon && (
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#004D40]/10">
                  <span className="text-2xl">{application.service.icon}</span>
                </div>
              )}
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {application.service?.name || 'Unknown Service'}
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                  Application ID: {application.applicationNumber}
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  Submitted: {application.submittedAt ? formatDate(application.submittedAt) : 'Not submitted'}
                </p>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <span className={`rounded-full px-3 py-1 text-sm font-medium ${getStatusColor()}`}>
                {application.status.replace('_', ' ')}
              </span>
              {application.paymentStatus === 'PAID' && (
                <span className="flex items-center gap-1 text-sm text-green-600">
                  <CheckCircle2 className="h-4 w-4" />
                  Payment Completed
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Pending Document Requests (Action Required) */}
      {pendingRequests.length > 0 && (
        <div className="mb-6">
          <div className="mb-4 flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-orange-600" />
            <h2 className="text-xl font-bold text-gray-900">Action Required</h2>
            <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-medium text-orange-800">
              {pendingRequests.length}
            </span>
          </div>
          <div className="space-y-3">
            {pendingRequests.map((request) => (
              <div
                key={request.id}
                className="rounded-xl border-2 border-orange-200 bg-orange-50 p-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-gray-900">{request.documentLabel}</h3>
                      {request.isMandatory && (
                        <span className="rounded bg-red-100 px-2 py-0.5 text-xs font-medium text-red-800">
                          Required
                        </span>
                      )}
                    </div>
                    {request.description && (
                      <p className="mt-1 text-sm text-gray-700">{request.description}</p>
                    )}
                    <p className="text-xs text-gray-500">
                      Requested: {formatDate(request.createdAt)}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedRequest(request);
                      setUploadModalOpen(true);
                    }}
                    className="flex items-center gap-2 rounded-lg bg-[#004D40] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#00695C]"
                  >
                    <Upload className="h-4 w-4" />
                    Upload
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upload Modal */}
      <UploadDocumentModal
        isOpen={uploadModalOpen}
        onClose={() => {
          setUploadModalOpen(false);
          setSelectedRequest(null);
        }}
        applicationId={applicationId}
        documentRequest={selectedRequest}
      />

      {/* Admin Delivered Documents (Received from Admin) */}
      {adminDeliveredDocs.length > 0 && (
        <div className="mb-6">
          <div className="mb-4 flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-600" />
            <h2 className="text-xl font-bold text-gray-900">Documents Received from Admin</h2>
            <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
              {adminDeliveredDocs.length}
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {adminDeliveredDocs.map((doc) => (
              <div
                key={doc.id}
                className="rounded-xl border border-green-200 bg-green-50 p-4 transition-all hover:shadow-md"
              >
                <div className="mb-3 flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-green-600" />
                    <span className="text-xs font-medium text-green-700">Admin Document</span>
                  </div>
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                </div>
                <h3 className="mb-1 font-semibold text-gray-900">{doc.documentLabel}</h3>
                {doc.description && (
                  <p className="mb-2 text-sm text-gray-700">{doc.description}</p>
                )}
                <div className="mb-3 space-y-1 text-xs text-gray-600">
                  <p>File: {doc.fileName}</p>
                  <p>Size: {formatFileSize(doc.fileSize)}</p>
                  <p>Uploaded: {formatDate(doc.createdAt)}</p>
                  {doc.uploadedBy && <p>By: {doc.uploadedBy.name}</p>}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => window.open(doc.fileUrl, '_blank')}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
                  >
                    <Eye className="h-4 w-4" />
                    View
                  </button>
                  <button
                    onClick={() => downloadDocument(doc.fileUrl, doc.fileName)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-green-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-green-700"
                  >
                    <Download className="h-4 w-4" />
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* User Uploaded Documents */}
      {userUploadedDocs.length > 0 && (
        <div className="mb-6">
          <div className="mb-4 flex items-center gap-2">
            <Upload className="h-5 w-5 text-blue-600" />
            <h2 className="text-xl font-bold text-gray-900">Your Uploaded Documents</h2>
            <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-800">
              {userUploadedDocs.length}
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {userUploadedDocs.map((doc) => (
              <div
                key={doc.id}
                className="rounded-xl border border-blue-200 bg-blue-50 p-4 transition-all hover:shadow-md"
              >
                <div className="mb-3 flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-blue-600" />
                    <span className="text-xs font-medium text-blue-700">Your Document</span>
                  </div>
                  {doc.isVerified ? (
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                  ) : (
                    <Clock className="h-5 w-5 text-yellow-600" />
                  )}
                </div>
                <h3 className="mb-1 font-semibold text-gray-900">{doc.documentLabel}</h3>
                <div className="mb-3 space-y-1 text-xs text-gray-600">
                  <p>File: {doc.fileName}</p>
                  <p>Size: {formatFileSize(doc.fileSize)}</p>
                  <p>Uploaded: {formatDate(doc.createdAt)}</p>
                  <p className="flex items-center gap-1">
                    Status:{' '}
                    {doc.isVerified ? (
                      <span className="text-green-600">Verified</span>
                    ) : (
                      <span className="text-yellow-600">Under Review</span>
                    )}
                  </p>
                </div>
                {doc.verificationNotes && (
                  <div className="mb-3 rounded bg-white p-2 text-xs text-gray-700">
                    <p className="font-medium">Admin Note:</p>
                    <p>{doc.verificationNotes}</p>
                  </div>
                )}
                <div className="flex gap-2">
                  <button
                    onClick={() => window.open(doc.fileUrl, '_blank')}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
                  >
                    <Eye className="h-4 w-4" />
                    View
                  </button>
                  {application.status === 'DRAFT' && (
                    <button
                      className="flex items-center justify-center gap-2 rounded-lg bg-red-100 px-3 py-2 text-sm font-medium text-red-700 transition-colors hover:bg-red-200"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Fulfilled Requests (History) */}
      {fulfilledRequests.length > 0 && (
        <div className="mb-6">
          <div className="mb-4 flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-gray-600" />
            <h2 className="text-xl font-bold text-gray-900">Completed Requests</h2>
            <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-800">
              {fulfilledRequests.length}
            </span>
          </div>
          <div className="space-y-2">
            {fulfilledRequests.map((request) => (
              <div
                key={request.id}
                className="flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 p-4"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                  <div>
                    <p className="font-medium text-gray-900">{request.documentLabel}</p>
                    <p className="text-xs text-gray-500">
                      Fulfilled: {request.fulfilledAt ? formatDate(request.fulfilledAt) : 'N/A'}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {userUploadedDocs.length === 0 &&
        adminDeliveredDocs.length === 0 &&
        pendingRequests.length === 0 &&
        fulfilledRequests.length === 0 && (
          <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-12">
            <FileText className="mb-4 h-16 w-16 text-gray-400" />
            <h3 className="mb-2 text-xl font-semibold text-gray-900">No Documents Yet</h3>
            <p className="text-center text-gray-600">
              Documents will appear here once uploaded or provided by admin
            </p>
          </div>
        )}
    </div>
  );
}
