// lib/api/services.ts

import api from './axios';
import API_ROUTES from '../config/apiRoutes';
import type { 
  Service as ServiceType,
  CategoryInfo as CategoryInfoType,
  ServiceCategory,
  ProcessStep,
  FormField,
  DocumentField,
  FAQ
} from '@/types/services';

// Re-export types from the main types file
export type Service = ServiceType;
export type CategoryInfo = CategoryInfoType;

// API response types with flexible structure for backend data
export interface ServiceAPIResponse {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  fullDescription?: string;
  icon?: string;
  popular?: boolean;
  govtFee?: number;
  serviceFee: number;
  totalPrice: number;
  deliveryTime: string;
  categoryId: string;
  features: string | string[];
  documentsRequired: string | string[];
  processSteps: string | ProcessStep[];
  applicationForm: string | FormField[];
  requiredDocuments: string | DocumentField[];
  faqs?: string | FAQ[];
  whatsIncluded?: string | string[];
  clientsServed?: number;
  successRate?: number;
}

export interface GetServicesParams {
  category?: string;
  search?: string;
  sortBy?: 'popular' | 'price-low' | 'price-high' | 'name';
  popular?: boolean;
  limit?: number;
  page?: number;
}

export interface ServicesResponse {
  success: boolean;
  message: string;
  data: {
    services: ServiceAPIResponse[];
    pagination?: {
      total: number;
      page: number;
      limit: number;
      totalPages: number;
    };
  };
}

export interface CategoriesResponse {
  success: boolean;
  message: string;
  data: Array<CategoryInfo & { _count?: { services: number } }>;
}

export interface ServiceBySlugResponse {
  success: boolean;
  message: string;
  data: ServiceAPIResponse;
}

// Helper function to transform API response to Service type
function transformServiceData(apiService: ServiceAPIResponse): Service {
  const parseJSON = <T>(data: string | T): T => {
    if (typeof data === 'string') {
      try {
        return JSON.parse(data);
      } catch {
        return data as T;
      }
    }
    return data;
  };

  return {
    id: apiService.id,
    name: apiService.name,
    slug: apiService.slug,
    shortDescription: apiService.shortDescription,
    fullDescription: apiService.fullDescription || apiService.shortDescription,
    icon: apiService.icon,
    popular: apiService.popular,
    price: {
      govtFee: apiService.govtFee,
      serviceFee: apiService.serviceFee,
      total: apiService.totalPrice,
    },
    category: apiService.categoryId as ServiceCategory,
    features: parseJSON<string[]>(apiService.features),
    deliveryTime: apiService.deliveryTime,
    documentsRequired: parseJSON<string[]>(apiService.documentsRequired),
    process: parseJSON<ProcessStep[]>(apiService.processSteps),
    applicationForm: parseJSON<FormField[]>(apiService.applicationForm),
    requiredDocuments: parseJSON<DocumentField[]>(apiService.requiredDocuments),
    faqs: apiService.faqs ? parseJSON<FAQ[]>(apiService.faqs) : undefined,
    whatsIncluded: apiService.whatsIncluded ? parseJSON<string[]>(apiService.whatsIncluded) : undefined,
    clientsServed: apiService.clientsServed,
    successRate: apiService.successRate,
  };
}

export interface ComboPlan {
  id: string;
  name: string;
  description: string;
  services: string[];
  originalPrice: number;
  discountedPrice: number;
  savings: number;
  popular?: boolean;
  features: string[];
}

export interface ComboPlansResponse {
  success: boolean;
  message: string;
  data: {
    comboPlans: ComboPlan[];
  };
}

// Get all services with optional filters
export const getServices = async (params?: GetServicesParams) => {
  const queryParams = new URLSearchParams();
  
  if (params?.category) queryParams.append('category', params.category);
  if (params?.search) queryParams.append('search', params.search);
  if (params?.sortBy) queryParams.append('sortBy', params.sortBy);
  if (params?.popular !== undefined) queryParams.append('popular', params.popular.toString());
  if (params?.limit) queryParams.append('limit', params.limit.toString());
  if (params?.page) queryParams.append('page', params.page.toString());

  const queryString = queryParams.toString();
  const url = queryString ? `${API_ROUTES.SERVICES.LIST}?${queryString}` : API_ROUTES.SERVICES.LIST;
  
  const response = await api.get<ServicesResponse>(url);
  
  // Transform API services to match frontend Service type
  const transformedServices = response.data.data.services.map(transformServiceData);
  
  return {
    success: response.data.success,
    message: response.data.message,
    data: {
      services: transformedServices,
      pagination: response.data.data.pagination,
    },
  };
};

// Get service by slug
export const getServiceBySlug = async (slug: string) => {
  const response = await api.get<ServiceBySlugResponse>(API_ROUTES.SERVICES.BY_SLUG(slug));
  
  // Transform API service to match frontend Service type
  const transformedService = transformServiceData(response.data.data);
  
  return {
    success: response.data.success,
    message: response.data.message,
    data: transformedService,
  };
};

// Get all categories
export const getCategories = async (): Promise<CategoriesResponse> => {
  const response = await api.get<CategoriesResponse>(API_ROUTES.SERVICES.CATEGORIES);
  return response.data;
};

// Get combo plans
export const getComboPlans = async (): Promise<ComboPlansResponse> => {
  const response = await api.get<ComboPlansResponse>(API_ROUTES.SERVICES.COMBO_PLANS);
  return response.data;
};
