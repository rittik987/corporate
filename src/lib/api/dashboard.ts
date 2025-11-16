// lib/api/dashboard.ts
import { api as apiClient } from './axios';
import API_ROUTES from '../config/apiRoutes';

export interface DashboardStats {
  totalApplications: number;
  draftApplications: number;
  submittedApplications: number;
  underReviewApplications: number;
  approvedApplications: number;
  completedApplications: number;
  rejectedApplications: number;
  inProgressApplications: number; // submitted + under_review
  totalSpent: number;
  pendingPayments: number;
}

export interface RecentActivity {
  id: string;
  type: 'APPLICATION_CREATED' | 'APPLICATION_SUBMITTED' | 'STATUS_CHANGED' | 'DOCUMENT_UPLOADED' | 'PAYMENT_COMPLETED';
  title: string;
  description: string;
  timestamp: string;
  applicationId?: string;
}

// Get dashboard statistics
export async function getDashboardStats() {
  // Since there's no dedicated stats endpoint, we'll compute from applications
  const response = await apiClient.get<{
    success: boolean;
    message: string;
    data: {
      applications: Array<{
        id: string;
        status: string;
        paymentStatus: string;
        paymentAmount?: number;
      }>;
      pagination: {
        total: number;
      };
    };
  }>(`${API_ROUTES.APPLICATIONS.MY_APPLICATIONS}?limit=1000`);

  const applications = response.data.data.applications;
  const total = response.data.data.pagination.total;

  const stats: DashboardStats = {
    totalApplications: total,
    draftApplications: applications.filter(app => app.status === 'DRAFT').length,
    submittedApplications: applications.filter(app => app.status === 'SUBMITTED').length,
    underReviewApplications: applications.filter(app => app.status === 'UNDER_REVIEW').length,
    approvedApplications: applications.filter(app => app.status === 'APPROVED').length,
    completedApplications: applications.filter(app => app.status === 'COMPLETED').length,
    rejectedApplications: applications.filter(app => app.status === 'REJECTED').length,
    inProgressApplications: applications.filter(app => 
      ['SUBMITTED', 'UNDER_REVIEW', 'APPROVED'].includes(app.status)
    ).length,
    totalSpent: applications
      .filter(app => app.paymentStatus === 'COMPLETED')
      .reduce((sum, app) => sum + (app.paymentAmount || 0), 0),
    pendingPayments: applications
      .filter(app => app.paymentStatus === 'PENDING')
      .reduce((sum, app) => sum + (app.paymentAmount || 0), 0),
  };

  return { data: stats };
}
