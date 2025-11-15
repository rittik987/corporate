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
    // We can set default values here if needed
    // e.g., for directors, setting the minimum required
    defaultValues: {
      directors: Array(service.applicationForm.find(f => f.id === 'directors')?.min || 1).fill({ name: '', email: '', phone: '' })
    }
  });

  // Track uploaded documents
  const [uploadedDocuments, setUploadedDocuments] = useState<Record<string, File>>({});
  
  // Track application ID for draft saving
  const [applicationId, setApplicationId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Auto-save draft function
  const saveDraft = async () => {
    try {
      setIsSaving(true);
      const formData = formMethods.getValues();
      
      if (!applicationId) {
        // Create new draft application
        const response = await createApplication({
          serviceId: service.id,
          formData,
        });
        setApplicationId(response.data.data.id);
        console.log('Draft created:', response.data.data.id);
      } else {
        // Update existing draft
        await updateApplication(applicationId, { formData });
        console.log('Draft updated:', applicationId);
      }
    } catch (error) {
      console.error('Error saving draft:', error);
    } finally {
      setIsSaving(false);
    }
  };

  // Auto-save on form change (debounced)
  useEffect(() => {
    const subscription = formMethods.watch(() => {
      // Debounce the save
      const timer = setTimeout(() => {
        if (Object.keys(formMethods.getValues()).length > 0) {
          saveDraft();
        }
      }, 2000); // Save 2 seconds after user stops typing
      
      return () => clearTimeout(timer);
    });
    
    return () => subscription.unsubscribe();
  }, [formMethods, applicationId]);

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