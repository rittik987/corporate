// app/services/apply/[...step]/page.tsx

import { notFound } from "next/navigation";
import { getServiceBySlug } from "@/lib/api/services";
import { ApplicationShell } from "@/components/service/apply/ApplicationShell";

interface PageProps {
  params: Promise<{
    step: string[]; // e.g., ['step1-details']
  }>;
  searchParams: Promise<{
    [key: string]: string | string[] | undefined;
  }>;
}

// Function to get the service data from API
async function getService(slug: string) {
  try {
    const response = await getServiceBySlug(slug);
    if (!response || !response.data) {
      console.error(`Service with slug "${slug}" not found.`);
      notFound();
    }
    
    // Parse JSON fields from API response
    const service = response.data;
    return {
      ...service,
      features: typeof service.features === 'string' ? JSON.parse(service.features) : service.features,
      documentsRequired: typeof service.documentsRequired === 'string' ? JSON.parse(service.documentsRequired) : service.documentsRequired,
      processSteps: typeof service.processSteps === 'string' ? JSON.parse(service.processSteps) : service.processSteps,
      applicationForm: typeof service.applicationForm === 'string' ? JSON.parse(service.applicationForm) : service.applicationForm,
      requiredDocuments: typeof service.requiredDocuments === 'string' ? JSON.parse(service.requiredDocuments) : service.requiredDocuments,
      faqs: service.faqs ? (typeof service.faqs === 'string' ? JSON.parse(service.faqs) : service.faqs) : [],
      whatsIncluded: service.whatsIncluded ? (typeof service.whatsIncluded === 'string' ? JSON.parse(service.whatsIncluded) : service.whatsIncluded) : [],
      process: typeof service.processSteps === 'string' ? JSON.parse(service.processSteps) : service.processSteps,
      price: {
        govtFee: service.govtFee || 0,
        serviceFee: service.serviceFee,
        total: service.totalPrice
      }
    };
  } catch (error) {
    console.error('Error fetching service:', error);
    notFound();
  }
}

export default async function ApplyPage({ params, searchParams }: PageProps) {
  // Await the promises for Next.js 15 compatibility
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;
  
  const serviceSlug = resolvedSearchParams.service;
  
  if (typeof serviceSlug !== 'string') {
    // Redirect or show error if no service is specified
    // For now, we'll show notFound
    console.error("No service slug provided in URL.");
    notFound();
  }

  const service = await getService(serviceSlug);
  
  // Get the current step from the URL path, default to step 1
  const currentStepSlug = resolvedParams.step?.[0] || 'step1-details';

  return (
    <ApplicationShell 
      service={service} 
      currentStepSlug={currentStepSlug} 
    />
  );
}