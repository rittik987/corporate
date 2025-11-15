// src/components/service/data.tsx
// (Note the .tsx extension)

import { JSX } from "react";

// Define the data types
export type Service = {
  id: string;
  title: string;
  description: string;
  price: number;
  slug: string; 
  icon?: JSX.Element; // This type is correct in a .tsx file
};

export type Category = {
  id: string;
  name: string;
  slug: string;
};

// --- Mock Data ---

// Category List
export const serviceCategories: Category[] = [
  { id: '1', name: 'All Services', slug: 'all' },
  { id: '2', name: 'Company Registration', slug: 'company-registration' },
  { id: '3', name: 'Tax Filing & GST', slug: 'tax-gst' },
  { id: '4', name: 'Legal & Compliance', slug: 'legal-compliance' },
  { id: '5', name: 'Intellectual Property', slug: 'intellectual-property' },
  { id: '6', name: 'HR & Payroll', slug: 'hr-payroll' },
];

// All Services List
// This code will now be valid because the file is .tsx
export const allServices: Service[] = [
  {
    id: 's1',
    title: 'Private Limited Company',
    description: 'The most popular choice for startups and growing businesses.',
    price: 5999,
    slug: 'company-registration',
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m-7.5-2.228a4.5 4.5 0 00-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 001.13-1.897L16.5 7.5l2.685 2.685L18 18.72zm-7.5-2.228l1.682-1.682a4.5 4.5 0 005.656-5.656L10.5 5.25v1.518a1.5 1.5 0 102.25 1.342a1.5 1.5 0 00-2.25-1.342V5.25a3 3 0 00-3-3H6.75A3 3 0 003.75 5.25v1.5a3 3 0 003 3v.039z" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
    ),
  },
  {
    id: 's2',
    title: 'One Person Company (OPC)',
    description: 'Ideal for solo entrepreneurs looking for limited liability.',
    price: 4999,
    slug: 'company-registration',
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
    ),
  },
  {
    id: 's3',
    title: 'Limited Liability Partnership',
    description: 'Combines benefits of a partnership and a company.',
    price: 3999,
    slug: 'company-registration',
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m-7.5-2.228a4.5 4.5 0 00-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 001.13-1.897L16.5 7.5l2.685 2.685L18 18.72zm-7.5-2.228L9.75 15.75M3 13.5a9.094 9.094 0 012.25-5.908M15 9.75l-6.75-6.75M3 3h3.75v3.75" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
    ),
  },
  {
    id: 's4',
    title: 'Partnership Firm',
    description: 'A traditional business structure for two or more partners.',
    price: 2499,
    slug: 'company-registration',
  },
  {
    id: 's5',
    title: 'Proprietorship Firm',
    description: 'Easiest to start, owned and managed by one individual.',
    price: 1999,
    slug: 'company-registration',
  },
  {
    id: 's6',
    title: 'GST Registration',
    description: 'Register for Goods and Services Tax seamlessly.',
    price: 1499,
    slug: 'tax-gst',
  },
  {
    id: 's7',
    title: 'Trademark Registration',
    description: 'Protect your brand name and logo.',
    price: 4999,
    slug: 'intellectual-property',
  },
];