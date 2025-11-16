// app/(dashboard)/dashboard/applications/[id]/page.tsx
'use client';

import { use } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getApplicationById } from '@/lib/api/applications';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ApplicationDetailsPage({ params }: PageProps) {
  const { id } = use(params);

  const { data, isLoading } = useQuery({
    queryKey: ['application', id],
    queryFn: () => getApplicationById(id),
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="inline-block animate-spin w-8 h-8 border-4 border-teal-primary border-t-transparent rounded-full"></div>
      </div>
    );
  }

  const application = data?.data?.data;

  if (!application) {
    return (
      <div className="text-center py-12">
        <p className="text-dark-charcoal/70">Application not found</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-dark-charcoal mb-2">
              {application.service.name}
            </h1>
            <p className="text-dark-charcoal/70">
              Application ID: {application.id}
            </p>
          </div>
          
          <span className={`px-4 py-2 rounded-full text-sm font-medium ${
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
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Application Timeline */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-dark-charcoal mb-4">
              Application Timeline
            </h2>
            
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="material-symbols-outlined text-green-600">
                      check
                    </span>
                  </div>
                  <div className="w-0.5 h-full bg-gray-200 mt-2"></div>
                </div>
                <div className="flex-1 pb-4">
                  <h3 className="font-semibold text-dark-charcoal">Application Created</h3>
                  <p className="text-sm text-dark-charcoal/70">
                    {new Date(application.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>

              {application.status !== 'DRAFT' && (
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      ['SUBMITTED', 'UNDER_REVIEW', 'APPROVED', 'COMPLETED'].includes(application.status)
                        ? 'bg-green-100'
                        : 'bg-gray-100'
                    }`}>
                      <span className={`material-symbols-outlined ${
                        ['SUBMITTED', 'UNDER_REVIEW', 'APPROVED', 'COMPLETED'].includes(application.status)
                          ? 'text-green-600'
                          : 'text-gray-400'
                      }`}>
                        {['SUBMITTED', 'UNDER_REVIEW', 'APPROVED', 'COMPLETED'].includes(application.status)
                          ? 'check'
                          : 'radio_button_unchecked'}
                      </span>
                    </div>
                    {application.status !== 'SUBMITTED' && (
                      <div className="w-0.5 h-full bg-gray-200 mt-2"></div>
                    )}
                  </div>
                  <div className="flex-1 pb-4">
                    <h3 className="font-semibold text-dark-charcoal">Submitted</h3>
                    <p className="text-sm text-dark-charcoal/70">
                      {application.updatedAt 
                        ? new Date(application.updatedAt).toLocaleString()
                        : 'Pending'}
                    </p>
                  </div>
                </div>
              )}

              {['UNDER_REVIEW', 'APPROVED', 'COMPLETED'].includes(application.status) && (
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                      <span className="material-symbols-outlined text-yellow-600">
                        schedule
                      </span>
                    </div>
                    {application.status !== 'UNDER_REVIEW' && (
                      <div className="w-0.5 h-full bg-gray-200 mt-2"></div>
                    )}
                  </div>
                  <div className="flex-1 pb-4">
                    <h3 className="font-semibold text-dark-charcoal">Under Review</h3>
                    <p className="text-sm text-dark-charcoal/70">
                      Our team is reviewing your application
                    </p>
                  </div>
                </div>
              )}

              {['APPROVED', 'COMPLETED'].includes(application.status) && (
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center">
                      <span className="material-symbols-outlined text-teal-600">
                        verified
                      </span>
                    </div>
                    {application.status !== 'APPROVED' && (
                      <div className="w-0.5 h-full bg-gray-200 mt-2"></div>
                    )}
                  </div>
                  <div className="flex-1 pb-4">
                    <h3 className="font-semibold text-dark-charcoal">Approved</h3>
                    <p className="text-sm text-dark-charcoal/70">
                      Your application has been approved
                    </p>
                  </div>
                </div>
              )}

              {application.status === 'COMPLETED' && (
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="material-symbols-outlined text-green-600">
                        task_alt
                      </span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-dark-charcoal">Completed</h3>
                    <p className="text-sm text-dark-charcoal/70">
                      Your service has been completed successfully
                    </p>
                  </div>
                </div>
              )}

              {application.status === 'REJECTED' && (
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                      <span className="material-symbols-outlined text-red-600">
                        cancel
                      </span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-dark-charcoal">Rejected</h3>
                    <p className="text-sm text-dark-charcoal/70">
                      {application.rejectionReason || 'Please contact support for more information'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Application Details */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-dark-charcoal mb-4">
              Application Details
            </h2>
            
            {application.formData && Object.keys(application.formData).length > 0 ? (
              <div className="space-y-3">
                {Object.entries(application.formData as Record<string, unknown>).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-dark-charcoal/70 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}:
                    </span>
                    <span className="text-dark-charcoal font-medium">
                      {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-dark-charcoal/70">No form data available</p>
            )}
          </div>

          {/* Uploaded Documents */}
          {application.documents && application.documents.length > 0 && (
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-dark-charcoal mb-4">
                Uploaded Documents
              </h2>
              
              <div className="space-y-3">
                {application.documents.map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-teal-primary">
                        description
                      </span>
                      <div>
                        <p className="font-medium text-dark-charcoal">{doc.documentType}</p>
                        <p className="text-sm text-dark-charcoal/70">
                          Uploaded {new Date(doc.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <span className="text-teal-primary">
                      {doc.fileName}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Service Info */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-dark-charcoal mb-4">
              Service Information
            </h3>
            
            <div className="space-y-4">
              <div>
                <p className="text-sm text-dark-charcoal/70 mb-1">Service</p>
                <p className="text-dark-charcoal font-medium">{application.service.name}</p>
              </div>
              
              <div>
                <p className="text-sm text-dark-charcoal/70 mb-1">Price</p>
                <p className="text-dark-charcoal font-medium">
                  ₹{application.service.totalPrice.toLocaleString()}
                </p>
              </div>
              
              <div>
                <p className="text-sm text-dark-charcoal/70 mb-1">Delivery Time</p>
                <p className="text-dark-charcoal font-medium">
                  {application.service.deliveryTime}
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          {application.status === 'DRAFT' && (
            <a
              href={`/services/apply/${application.service.slug}/step-1?applicationId=${application.id}`}
              className="block w-full px-6 py-3 bg-teal-primary text-white text-center rounded-lg hover:bg-teal-primary/90"
            >
              Continue Application
            </a>
          )}
          
          {application.rejectionReason && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h4 className="font-semibold text-dark-charcoal mb-2">Rejection Reason</h4>
              <p className="text-sm text-dark-charcoal/70">{application.rejectionReason}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
