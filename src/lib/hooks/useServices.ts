// lib/hooks/useServices.ts

import { useQuery } from '@tanstack/react-query';
import { getServices, getServiceBySlug, getCategories, getComboPlans, GetServicesParams } from '../api/services';

// Hook to fetch services list
export const useServices = (params?: GetServicesParams) => {
  return useQuery({
    queryKey: ['services', params],
    queryFn: () => getServices(params),
    select: (data) => ({
      services: data.data.services,
      pagination: data.data.pagination,
    }),
  });
};

// Hook to fetch service by slug
export const useServiceBySlug = (slug: string) => {
  return useQuery({
    queryKey: ['service', slug],
    queryFn: () => getServiceBySlug(slug),
    select: (data) => data.data,
    enabled: !!slug, // Only run query if slug exists
  });
};

// Hook to fetch categories
export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
    select: (data) => data.data,
    staleTime: 5 * 60 * 1000, // Categories don't change often, cache for 5 minutes
  });
};

// Hook to fetch combo plans
export const useComboPlans = () => {
  return useQuery({
    queryKey: ['comboPlans'],
    queryFn: getComboPlans,
    select: (data) => data.data.comboPlans,
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
  });
};
