// Base Service Application interface
export interface ServiceApplication {
  id: string;
  userId: string;
  serviceId: string;
  applicationNumber: string;
  formData: Record<string, any>;
  status: 'DRAFT' | 'SUBMITTED' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED' | 'COMPLETED';
  submittedAt: string | null;
  reviewedAt: string | null;
  completedAt: string | null;
  rejectedAt: string | null;
  rejectionReason: string | null;
  paymentStatus: 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';
  paymentId: string | null;
  paymentAmount: number;
  paidAt: string | null;
  createdAt: string;
  updatedAt: string;
  service?: {
    id: string;
    name: string;
    slug: string;
    totalPrice: number;
    icon: string;
    deliveryTime?: string;
  };
}

export interface ApplicationDocument {
  id: string;
  applicationId: string;
  uploadedById: string;
  category: 'USER_UPLOADED' | 'ADMIN_REQUESTED' | 'ADMIN_DELIVERED';
  documentType: string;
  documentLabel: string;
  description?: string;
  fileName: string;
  fileUrl: string;
  fileSize?: number;
  mimeType?: string;
  isVerified: boolean;
  verifiedAt?: string;
  verificationNotes?: string;
  createdAt: string;
  updatedAt: string;
  uploadedBy?: {
    name: string;
    email: string;
  };
}

export interface DocumentRequest {
  id: string;
  applicationId: string;
  requestedById: string;
  documentType: string;
  documentLabel: string;
  description?: string;
  isMandatory: boolean;
  isFulfilled: boolean;
  fulfilledAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApplicationWithDocuments extends ServiceApplication {
  documents: ApplicationDocument[];
  documentRequests?: DocumentRequest[];
  userUploadedCount: number;
  adminDeliveredCount: number;
  pendingRequestsCount: number;
}
