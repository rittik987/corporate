// lib/config/apiRoutes.ts

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export const API_ROUTES = {
  // Base URL
  BASE: API_BASE_URL,

  // Auth Routes
  AUTH: {
    LOGIN: `${API_BASE_URL}/api/client-auth/login`,
    CHECK_EMAIL: `${API_BASE_URL}/api/client-auth/check-email`,
    VERIFY_OTP: `${API_BASE_URL}/api/client-auth/verify-otp`,
    COMPLETE_SIGNUP: `${API_BASE_URL}/api/client-auth/complete-signup`,
    REFRESH_TOKEN: `${API_BASE_URL}/api/client-auth/refresh-token`,
  },

  // Services Routes
  SERVICES: {
    LIST: `${API_BASE_URL}/api/services`,
    BY_SLUG: (slug: string) => `${API_BASE_URL}/api/services/slug/${slug}`,
    CATEGORIES: `${API_BASE_URL}/api/services/categories`,
    COMBO_PLANS: `${API_BASE_URL}/api/services/combo-plans`,
  },

  // Service Applications Routes
  APPLICATIONS: {
    CREATE: `${API_BASE_URL}/api/service-applications/create`,
    MY_APPLICATIONS: `${API_BASE_URL}/api/service-applications/my-applications`,
    BY_ID: (id: string) => `${API_BASE_URL}/api/service-applications/${id}`,
    UPDATE: (id: string) => `${API_BASE_URL}/api/service-applications/${id}`,
    SUBMIT: (id: string) => `${API_BASE_URL}/api/service-applications/${id}/submit`,
    DELETE: (id: string) => `${API_BASE_URL}/api/service-applications/${id}`,
    
    // Document management
    UPLOAD_DOCUMENT: (id: string) => `${API_BASE_URL}/api/service-applications/${id}/documents`,
    DELETE_DOCUMENT: (documentId: string) => `${API_BASE_URL}/api/service-applications/documents/${documentId}`,
  },

  // File Upload Routes
  UPLOAD: {
    SINGLE: `${API_BASE_URL}/api/upload`,
    MULTIPLE: `${API_BASE_URL}/api/upload/multiple`,
    DELETE: (publicId: string) => `${API_BASE_URL}/api/upload/${encodeURIComponent(publicId)}`,
  },
} as const;

export default API_ROUTES;
