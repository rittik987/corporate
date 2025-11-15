// lib/api/services.ts

import api from './axios';
import API_ROUTES from '../config/apiRoutes';

export interface Service {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  features: string[];
  requiredDocuments: string[];
  processingTime: string;
  price?: {
    government: number;
    professional: number;
    total: number;
  };
  totalPrice?: number;
  popular?: boolean;
  category?: string;
  categoryId?: string;
  icon?: string;
}

export interface CategoryInfo {
  id: string;
  name: string;
  description?: string;
  icon?: string;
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
    services: Service[];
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
  data: Service;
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
export const getServices = async (params?: GetServicesParams): Promise<ServicesResponse> => {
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
  return response.data;
};

// Get service by slug
export const getServiceBySlug = async (slug: string): Promise<ServiceBySlugResponse> => {
  const response = await api.get<ServiceBySlugResponse>(API_ROUTES.SERVICES.BY_SLUG(slug));
  return response.data;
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
