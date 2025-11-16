// lib/api/support.ts
import { api as apiClient } from './axios';
import API_ROUTES from '../config/apiRoutes';

export interface SupportTicket {
  id: string;
  userId: string;
  applicationId?: string;
  subject: string;
  description: string;
  category: 'GENERAL_INQUIRY' | 'TECHNICAL_ISSUE' | 'BILLING_PAYMENT' | 'APPLICATION_STATUS' | 'DOCUMENT_HELP' | 'OTHER';
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
  assignedToId?: string;
  createdAt: string;
  updatedAt: string;
  messages?: TicketMessage[];
  user?: {
    id: string;
    name: string;
    email: string;
  };
  application?: {
    id: string;
    service: {
      name: string;
    };
  };
}

export interface TicketMessage {
  id: string;
  ticketId: string;
  senderId: string;
  message: string;
  isInternal: boolean;
  attachments?: Array<{
    fileName: string;
    fileUrl: string;
  }>;
  createdAt: string;
  sender: {
    id: string;
    name: string;
    email: string;
  };
}

export interface CreateTicketDto {
  subject: string;
  description: string;
  category?: 'GENERAL_INQUIRY' | 'TECHNICAL_ISSUE' | 'BILLING_PAYMENT' | 'APPLICATION_STATUS' | 'DOCUMENT_HELP' | 'OTHER';
  priority?: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  applicationId?: string;
}

export interface AddMessageDto {
  message: string;
  isInternal?: boolean;
  attachments?: Array<{
    fileName: string;
    fileUrl: string;
  }>;
}

// Create new ticket
export async function createTicket(data: CreateTicketDto) {
  return apiClient.post<{
    success: boolean;
    message: string;
    data: SupportTicket;
  }>(`${API_ROUTES.BASE}/api/support/create`, data);
}

// Get user's tickets
export async function getMyTickets(params?: {
  status?: string;
  priority?: string;
  category?: string;
  page?: number;
  limit?: number;
}) {
  const searchParams = new URLSearchParams();
  if (params?.status) searchParams.append('status', params.status);
  if (params?.priority) searchParams.append('priority', params.priority);
  if (params?.category) searchParams.append('category', params.category);
  if (params?.page) searchParams.append('page', params.page.toString());
  if (params?.limit) searchParams.append('limit', params.limit.toString());
  
  const url = `${API_ROUTES.BASE}/api/support/my-tickets${searchParams.toString() ? '?' + searchParams.toString() : ''}`;
  return apiClient.get<{
    success: boolean;
    message: string;
    data: {
      tickets: SupportTicket[];
      pagination: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
      };
    };
  }>(url);
}

// Get single ticket by ID
export async function getTicketById(ticketId: string) {
  return apiClient.get<{
    success: boolean;
    message: string;
    data: SupportTicket;
  }>(`${API_ROUTES.BASE}/api/support/${ticketId}`);
}

// Add message to ticket
export async function addMessage(ticketId: string, data: AddMessageDto) {
  return apiClient.post<{
    success: boolean;
    message: string;
    data: TicketMessage;
  }>(`${API_ROUTES.BASE}/api/support/${ticketId}/messages`, data);
}

// Delete ticket
export async function deleteTicket(ticketId: string) {
  return apiClient.delete<{
    success: boolean;
    message: string;
  }>(`${API_ROUTES.BASE}/api/support/${ticketId}`);
}
