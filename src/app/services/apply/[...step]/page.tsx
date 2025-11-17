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
    
    // Data is already transformed by the API helper
    return response.data;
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