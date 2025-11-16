// lib/api/applications.ts
import { api as apiClient } from './axios';
import API_ROUTES from '../config/apiRoutes';

export interface CreateApplicationDto {
  serviceId: string;
  formData?: Record<string, any>;
}

export interface UpdateApplicationDto {
  formData: Record<string, any>;
}

export interface SubmitApplicationDto {
  paymentId?: string;
}

export interface Application {
  id: string;
  userId: string;
  serviceId: string;
  formData: Record<string, any>;
  status: 'DRAFT' | 'SUBMITTED' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED' | 'COMPLETED';
  submittedAt?: string;
  reviewedAt?: string;
  completedAt?: string;
  rejectedAt?: string;
  rejectionReason?: string;
  paymentStatus: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'REFUNDED';
  paymentId?: string;
  paymentAmount?: number;
  paidAt?: string;
  createdAt: string;
  updatedAt: string;
  service: {
    id: string;
    name: string;
    slug: string;
    totalPrice: number;
    icon?: string;
    deliveryTime?: string;
  };
  documents: Array<{
    id: string;
    documentType: string;
    documentLabel: string;
    fileName: string;
    isVerified: boolean;
    createdAt: string;
  }>;
}

// Create a new draft application
export async function createApplication(data: CreateApplicationDto) {
  return apiClient.post<{
    success: boolean;
    message: string;
    data: Application;
  }>(API_ROUTES.APPLICATIONS.CREATE, data);
}

// Update application (draft only)
export async function updateApplication(applicationId: string, data: UpdateApplicationDto) {
  return apiClient.put<{
    success: boolean;
    message: string;
    data: Application;
  }>(API_ROUTES.APPLICATIONS.UPDATE(applicationId), data);
}

// Submit application
export async function submitApplication(applicationId: string, data: SubmitApplicationDto) {
  return apiClient.post<{
    success: boolean;
    message: string;
    data: Application;
  }>(API_ROUTES.APPLICATIONS.SUBMIT(applicationId), data);
}

// Get user's applications
export async function getMyApplications(params?: {
  status?: string;
  page?: number;
  limit?: number;
}) {
  const searchParams = new URLSearchParams();
  if (params?.status) searchParams.append('status', params.status);
  if (params?.page) searchParams.append('page', params.page.toString());
  if (params?.limit) searchParams.append('limit', params.limit.toString());
  
  const url = `${API_ROUTES.APPLICATIONS.MY_APPLICATIONS}?${searchParams.toString()}`;
  return apiClient.get<{
    success: boolean;
    message: string;
    data: {
      applications: Application[];
      pagination: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
      };
    };
  }>(url);
}

// Get single application
export async function getApplicationById(applicationId: string) {
  return apiClient.get<{
    success: boolean;
    message: string;
    data: Application;
  }>(API_ROUTES.APPLICATIONS.BY_ID(applicationId));
}

// Delete application (draft only)
export async function deleteApplication(applicationId: string) {
  return apiClient.delete(API_ROUTES.APPLICATIONS.DELETE(applicationId));
}

// Upload document
export async function uploadDocument(applicationId: string, file: File, documentData: {
  documentType: string;
  documentLabel: string;
}) {
  // First upload file to get URL
  const formData = new FormData();
  formData.append('file', file);
  
  const uploadResponse = await apiClient.post<{
    success: boolean;
    message: string;
    data: {
      file: {
        url: string;
        publicId: string;
        format: string;
        size: number;
      };
    };
  }>(
    API_ROUTES.UPLOAD.SINGLE,
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }
  );

  // Then attach document to application
  return apiClient.post(API_ROUTES.APPLICATIONS.UPLOAD_DOCUMENT(applicationId), {
    ...documentData,
    fileName: file.name,
    fileUrl: uploadResponse.data.data.file.url,
    fileSize: file.size,
    mimeType: file.type,
  });
}

// Delete document
export async function deleteDocument(documentId: string) {
  return apiClient.delete(API_ROUTES.APPLICATIONS.DELETE_DOCUMENT(documentId));
}
