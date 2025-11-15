// src/components/service/apply/DynamicFormGroup.tsx
"use client";

import { useFieldArray } from "react-hook-form";
import { useApplication } from "@/contexts/ApplicationContext";
import { FormField } from "@/types/services";
import { Input } from "./ui/Input";

interface Props {
  fieldConfig: FormField;
}

export const DynamicFormGroup = ({ fieldConfig }: Props) => {
  const { formMethods: { control, formState: { errors } } } = useApplication();
  
  const { fields, append, remove } = useFieldArray({
    control,
    name: fieldConfig.id, // e.g., "directors"
  });

  return (
    <div>
      <h3 className="text-lg font-semibold text-dark-charcoal">{fieldConfig.label}</h3>
      <div className="mt-4 space-y-6">
        {fields.map((item, index) => {
          const groupLabel = `${fieldConfig.groupLabel || 'Item'} ${index + 1}`;
          
          return (
            <div key={item.id} className="space-y-4 rounded-lg border border-gray-300 p-4 relative">
              <div className="flex justify-between items-center">
                <p className="font-medium text-dark-charcoal">{groupLabel}</p>
                {/* Only allow removing if more than the minimum */}
                {fields.length > (fieldConfig.min || 1) && (
                  <button 
                    type="button" 
                    onClick={() => remove(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                )}
              </div>
              
              <div className="grid grid-cols-1 gap-x-6 gap-y-4 md:grid-cols-3">
                {fieldConfig.fields?.map(subField => {
                  const fieldName = `${fieldConfig.id}[${index}].${subField.id}`;
                  const fieldError = (errors[fieldConfig.id] as any)?.[index]?.[subField.id]?.message;

                  return (
                    <Input
                      key={subField.id}
                      label={subField.label}
                      placeholder={subField.placeholder}
                      type={subField.type}
                      registration={control.register(fieldName, { 
                        required: subField.required ? 'This field is required' : false 
                      })}
                      error={fieldError}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
        
        {/* Add Another Button */}
        {fields.length < (fieldConfig.max || 15) && (
          <button
            type="button"
            onClick={() => append({})} // Appends a new empty object
            className="flex cursor-pointer items-center justify-center gap-2 rounded-lg h-11 px-4 bg-primary/10 text-primary text-sm font-bold hover:bg-primary/20 transition-colors"
          >
            <span className="material-symbols-outlined text-base">add</span>
            <span>{fieldConfig.addLabel || 'Add Another'}</span>
          </button>
        )}
      </div>
    </div>
  );
};