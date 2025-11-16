import { api as apiClient } from './axios';
import { ApplicationWithDocuments, ApplicationDocument } from '@/types/documents';

export interface DocumentsResponse {
  applications: ApplicationWithDocuments[];
}

/**
 * Get all applications with their documents
 */
export async function getApplicationsWithDocuments(): Promise<ApplicationWithDocuments[]> {
  try {
    const response = await apiClient.get<{ 
      success: boolean; 
      message: string; 
      data: { 
        applications: any[];
        pagination: any;
      } 
    }>('/api/service-applications/my-applications');
    
    // Transform and categorize documents for each application
    const applications = response.data.data?.applications || [];
    
    return applications.map((app: any) => {
      const userUploadedDocs = app.documents?.filter((d: ApplicationDocument) => d.category === 'USER_UPLOADED') || [];
      const adminDeliveredDocs = app.documents?.filter((d: ApplicationDocument) => d.category === 'ADMIN_DELIVERED') || [];
      const pendingRequests = app.documentRequests?.filter((r: any) => !r.isFulfilled) || [];

      return {
        ...app,
        documents: app.documents || [],
        documentRequests: app.documentRequests || [],
        userUploadedCount: userUploadedDocs.length,
        adminDeliveredCount: adminDeliveredDocs.length,
        pendingRequestsCount: pendingRequests.length,
      };
    });
  } catch (error: any) {
    console.error('Error fetching applications with documents:', error);
    console.error('Response data:', error.response?.data);
    throw error;
  }
}

/**
 * Get admin-delivered documents for a specific application
 */
export async function getAdminDocuments(applicationId: string): Promise<ApplicationDocument[]> {
  const response = await apiClient.get<{ 
    success: boolean; 
    message: string; 
    data: ApplicationDocument[] 
  }>(`/api/service-applications/${applicationId}/admin-documents`);
  return response.data.data;
}

/**
 * Upload a document for an application
 */
export async function uploadDocument(applicationId: string, documentData: {
  documentType: string;
  documentLabel: string;
  fileName: string;
  fileUrl: string;
  fileSize?: number;
  mimeType?: string;
}): Promise<ApplicationDocument> {
  const response = await apiClient.post<{ 
    success: boolean; 
    message: string; 
    data: ApplicationDocument 
  }>(
    `/api/service-applications/${applicationId}/documents`,
    documentData
  );
  return response.data.data;
}

/**
 * Delete a document
 */
export async function deleteDocument(documentId: string): Promise<void> {
  await apiClient.delete(`/api/service-applications/documents/${documentId}`);
}

/**
 * Download a document (opens in new tab)
 */
export function downloadDocument(fileUrl: string, fileName: string): void {
  const link = document.createElement('a');
  link.href = fileUrl;
  link.download = fileName;
  link.target = '_blank';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
