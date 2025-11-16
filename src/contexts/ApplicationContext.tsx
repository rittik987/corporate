// src/contexts/ApplicationContext.tsx
"use client";

import { createContext, useContext, ReactNode, useState, useEffect } from "react";
import { 
  useForm, 
  UseFormReturn, 
  FormProvider, 
  FieldValues 
} from "react-hook-form";
import { Service } from "@/types/services";
import { 
  createApplication, 
  updateApplication,
  Application 
} from "@/lib/api/applications";

// Global store for uploaded documents (survives component unmounting)
const globalDocumentStore: Record<string, Record<string, File>> = {};

// Define what our context will provide
interface ApplicationContextProps {
  service: Service;
  formMethods: UseFormReturn<FieldValues>; // All react-hook-form methods
  uploadedDocuments: Record<string, File>;
  setUploadedDocuments: React.Dispatch<React.SetStateAction<Record<string, File>>>;
  isStepValid: (step: number) => boolean;
  applicationId: string | null;
  saveDraft: () => Promise<void>;
  isSaving: boolean;
}

// Create the context
const ApplicationContext = createContext<ApplicationContextProps | undefined>(
  undefined
);

// Create the Provider component
// This component will wrap our entire application flow
export const ApplicationProvider = ({
  children,
  service,
}: {
  children: ReactNode;
  service: Service;
}) => {
  // Initialize react-hook-form
  const formMethods = useForm<FieldValues>({
    mode: 'onChange', // Validate on change
    defaultValues: {
      directors: Array(service.applicationForm.find(f => f.id === 'directors')?.min || 1).fill({ name: '', email: '', phone: '' })
    }
  });

  // Load existing draft data if applicationId is in URL
  useEffect(() => {
    const loadDraft = async () => {
      // Check if there's an applicationId in the URL
      if (typeof window !== 'undefined') {
        const params = new URLSearchParams(window.location.search);
        const draftId = params.get('applicationId');
        
        if (draftId) {
          try {
            setIsLoadingDraft(true);
            const { getApplicationById } = await import('@/lib/api/applications');
            const response = await getApplicationById(draftId);
            const draftApplication = response.data.data;
            
            // Set application ID
            setApplicationId(draftId);
            
            // Load form data into the form
            if (draftApplication.formData) {
              Object.keys(draftApplication.formData).forEach(key => {
                formMethods.setValue(key, draftApplication.formData[key]);
              });
            }
            
            console.log('Draft loaded:', draftId);
          } catch (error) {
            console.error('Error loading draft:', error);
          } finally {
            setIsLoadingDraft(false);
          }
        }
      }
    };
    
    loadDraft();
  }, [formMethods]);

  // Track application ID for draft saving (check URL first)
  const [applicationId, setApplicationId] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      return params.get('applicationId');
    }
    return null;
  });
  const [isSaving, setIsSaving] = useState(false);
  const [isLoadingDraft, setIsLoadingDraft] = useState(false);
  
  // Get application-specific document store key
  const getStoreKey = () => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      return params.get('applicationId') || params.get('service') || 'temp';
    }
    return 'temp';
  };
  
  // Initialize uploaded documents from global store
  const [uploadedDocuments, setUploadedDocuments] = useState<Record<string, File>>(() => {
    const storeKey = getStoreKey();
    return globalDocumentStore[storeKey] || {};
  });
  
  // Update global store whenever uploadedDocuments changes
  useEffect(() => {
    const storeKey = getStoreKey();
    globalDocumentStore[storeKey] = uploadedDocuments;
    console.log('Global document store updated for', storeKey, ':', uploadedDocuments);
  }, [uploadedDocuments]);

  // Auto-save draft function
  const saveDraft = async () => {
    // Prevent multiple simultaneous saves
    if (isSaving) {
      console.log('Save already in progress, skipping...');
      return;
    }
    
    try {
      setIsSaving(true);
      const formData = formMethods.getValues();
      
      // Check if we already have an applicationId (from URL or state)
      const currentAppId = applicationId || (typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('applicationId') : null);
      
      if (!currentAppId) {
        // Create new draft application only if we don't have an ID
        console.log('Creating new draft...');
        const response = await createApplication({
          serviceId: service.id,
          formData,
        });
        const newAppId = response.data.data.id;
        setApplicationId(newAppId);
        console.log('Draft created:', newAppId);
        
        // Update URL with applicationId
        if (typeof window !== 'undefined') {
          const url = new URL(window.location.href);
          url.searchParams.set('applicationId', newAppId);
          window.history.replaceState({}, '', url.toString());
        }
      } else {
        // Update existing draft
        console.log('Updating existing draft:', currentAppId);
        await updateApplication(currentAppId, { formData });
        console.log('Draft updated:', currentAppId);
        
        // Make sure applicationId state is set
        if (!applicationId) {
          setApplicationId(currentAppId);
        }
      }
    } catch (error) {
      console.error('Error saving draft:', error);
    } finally {
      setIsSaving(false);
    }
  };

  // Auto-save on form change (debounced)
  useEffect(() => {
    let timer: NodeJS.Timeout;
    
    const subscription = formMethods.watch(() => {
      // Clear previous timer
      clearTimeout(timer);
      
      // Debounce the save
      timer = setTimeout(() => {
        const values = formMethods.getValues();
        // Only save if there's actual data and not during initial load
        if (Object.keys(values).length > 0 && !isLoadingDraft) {
          saveDraft();
        }
      }, 2000); // Save 2 seconds after user stops typing
    });
    
    return () => {
      clearTimeout(timer);
      subscription.unsubscribe();
    };
  }, []); // Remove applicationId from dependencies to prevent recreation

  // Validation function for each step
  const isStepValid = (step: number): boolean => {
    const formValues = formMethods.getValues();

    switch (step) {
      case 1: // Step 1: Your Details - Basic validation
        const requiredFields = service.applicationForm.filter(f => f.required);
        for (const field of requiredFields) {
          if (field.type === 'dynamic-group') {
            const groupData = formValues[field.id] || [];
            // Just check if minimum number of groups exist and have some data
            if (groupData.length < (field.min || 1)) return false;
            // Check if each group has at least the required fields filled
            for (const item of groupData) {
              for (const subField of field.fields || []) {
                if (subField.required) {
                  const value = item[subField.id];
                  if (!value || (typeof value === 'string' && value.trim() === '')) {
                    return false;
                  }
                }
              }
            }
          } else {
            const value = formValues[field.id];
            if (!value || (typeof value === 'string' && value.trim() === '')) {
              return false;
            }
          }
        }
        return true;

      case 2: // Step 2: Document Upload
        // Get all required documents (including dynamic ones)
        const allRequiredDocs: string[] = [];
        service.requiredDocuments.forEach(doc => {
          if (doc.dynamic) {
            const { source } = doc.dynamic;
            const sourceArray = formValues[source] || [];
            sourceArray.forEach((_: any, index: number) => {
              allRequiredDocs.push(`${doc.id}-${index}`);
            });
          } else {
            allRequiredDocs.push(doc.id);
          }
        });
        // Check if all required documents are uploaded
        return allRequiredDocs.every(docId => uploadedDocuments[docId]);

      case 3: // Step 3: Review and beyond - Always allow
      case 4: // Step 4: Payment
      case 5: // Step 5: Confirmation
      default:
        return true;
    }
  };

  // Cleanup documents when navigating away (on unmount)
  useEffect(() => {
    return () => {
      // Don't clean up if we're just navigating between steps
      // Only clean up if we're leaving the application flow entirely
      if (typeof window !== 'undefined') {
        const currentPath = window.location.pathname;
        if (!currentPath.includes('/services/apply/')) {
          const storeKey = getStoreKey();
          delete globalDocumentStore[storeKey];
          console.log('Cleaned up document store for', storeKey);
        }
      }
    };
  }, []);

  return (
    <ApplicationContext.Provider value={{ 
      service, 
      formMethods, 
      uploadedDocuments, 
      setUploadedDocuments, 
      isStepValid,
      applicationId,
      saveDraft,
      isSaving
    }}>
      {/* The FormProvider shares all form methods with nested components */}
      <FormProvider {...formMethods}>
        <form>
          {children}
        </form>
      </FormProvider>
    </ApplicationContext.Provider>
  );
};

// Create a custom hook to easily access the context
export const useApplication = () => {
  const context = useContext(ApplicationContext);
  if (!context) {
    throw new Error(
      "useApplication must be used within an ApplicationProvider"
    );
  }
  return context;
};