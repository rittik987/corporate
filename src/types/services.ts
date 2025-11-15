// types/services.ts

export interface ServicePrice {
  govtFee?: number;
  serviceFee: number;
  total: number;
}

export interface FormSubField {
  id: string; // e.g., 'name', 'email'
  label: string;
  type: 'text' | 'email' | 'tel';
  placeholder?: string;
  required: boolean;
}

// NEW: Define the structure for a dynamic form field
export interface FormField {
  id: string; // e.g., 'companyName1' OR 'directors'
  label: string;
  type: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'dynamic-group'; // Added 'dynamic-group'
  placeholder?: string;
  required: boolean;
  options?: string[]; // For 'select' type

  // --- NEW Fields for 'dynamic-group' type ---
  groupLabel?: string; // e.g., "Director" -> "Director 1", "Director 2"
  min?: number; // e.g., 2
  max?: number; // e.g., 15
  addLabel?: string; // e.g., "Add Another Director"
  fields?: FormSubField[]; // The fields *inside* the group (e.g., name, email, phone)
}

// NEW: Define the structure for a required document
export interface DocumentField {
  id: string; // For static: 'officeAddressProof'. For dynamic: 'directorPan' (base ID)
  label: string; // For static: 'Office Address Proof'. For dynamic: 'PAN Card for {name} (Director {index})'
  description: string;
  required: boolean;

  // --- NEW: Property to define dynamic behavior ---
  dynamic?: {
    /** The 'id' of the dynamic-group array from Step 1 (e.g., 'directors') */
    source: string;
    /** The key in the source object to use for the {name} template (e.g., 'name') */
    nameKey: string;
  };
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Service {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  price: ServicePrice;
  category: ServiceCategory;
  features: string[];
  deliveryTime: string;
  documentsRequired: string[];
  process: ProcessStep[];
  popular?: boolean;
  icon?: string;
  faqs?: FAQ[];

  // This now uses the enhanced FormField type
  applicationForm: FormField[];
  requiredDocuments: DocumentField[];
  
  // Stats and additional info
  whatsIncluded?: string[];
  clientsServed?: number;
  successRate?: number;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export type ServiceCategory =
  | 'business-formation'
  | 'business-contracts'
  | 'business-licenses'
  | 'gst-taxation'
  | 'intellectual-property'
  | 'legal-notices'
  | 'company-changes'
  | 'annual-compliance'
  | 'fundraising';

export interface CategoryInfo {
  id: ServiceCategory;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export interface ComboPlan {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: {
    monthly?: number;
    annually: number;
    originalPrice?: number;
  };
  features: string[];
  includedServices: string[]; // Service IDs
  popular?: boolean;
  bestFor: string;
  savings?: string;
  icon?: string;
}

export interface ServiceEnrollment {
  type: 'individual' | 'combo';
  serviceId?: string; // For individual services
  planId?: string; // For combo plans
  userId: string;
  timestamp: Date;
}

export interface ServiceFilterOptions {
  category?: ServiceCategory;
  priceRange?: {
    min: number;
    max: number;
  };
  searchQuery?: string;
  sortBy?: 'price-low' | 'price-high' | 'popular' | 'name';
}