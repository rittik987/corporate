// src/components/service/apply/DynamicDocumentList.tsx
"use client";

import { useState, useRef } from "react";
import { useApplication } from "@/contexts/ApplicationContext";
import { DocumentField } from "@/types/services";
import { useWatch } from "react-hook-form";

// Reusable component for a single upload item
const DocumentItem = ({ label, docId }: { label: string; docId: string }) => {
  const { uploadedDocuments, setUploadedDocuments } = useApplication();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const uploadedFile = uploadedDocuments[docId];

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const isValidType = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'].includes(file.type);
      const isValidSize = file.size <= 5 * 1024 * 1024; // 5MB
      
      if (!isValidType) {
        const toast = (await import('react-hot-toast')).default;
        toast.error('Please upload PDF, JPG, or PNG files only.');
        return;
      }
      if (!isValidSize) {
        const toast = (await import('react-hot-toast')).default;
        toast.error('File size must be less than 5MB.');
        return;
      }
      setUploadedDocuments(prev => {
        const updated = { ...prev, [docId]: file };
        console.log('Document uploaded:', docId, file.name);
        console.log('All uploaded documents:', updated);
        return updated;
      });
      const toast = (await import('react-hot-toast')).default;
      toast.success(`${file.name} uploaded successfully!`);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemove = () => {
    setUploadedDocuments(prev => {
      const newDocs = { ...prev };
      delete newDocs[docId];
      return newDocs;
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <li className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded-lg border border-gray-200 p-4">
      <div className="flex-1 min-w-0">
        <span className="font-medium text-dark-charcoal block mb-1">{label}</span>
        {uploadedFile && (
          <div className="flex items-center gap-2 text-sm text-green-600">
            <span className="material-symbols-outlined text-base">check_circle</span>
            <span className="truncate">{uploadedFile.name}</span>
          </div>
        )}
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        onChange={handleFileSelect}
        className="hidden"
      />
      {uploadedFile ? (
        <div className="flex gap-2">
          <button 
            type="button"
            onClick={handleUploadClick}
            className="flex items-center justify-center gap-2 h-9 px-4 rounded-lg bg-gray-100 text-dark-charcoal text-sm font-bold hover:bg-gray-200 transition-colors"
          >
            <span className="material-symbols-outlined text-base">refresh</span>
            <span>Replace</span>
          </button>
          <button 
            type="button"
            onClick={handleRemove}
            className="flex items-center justify-center w-9 h-9 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition-colors"
          >
            <span className="material-symbols-outlined text-base">delete</span>
          </button>
        </div>
      ) : (
        <button 
          type="button"
          onClick={handleUploadClick}
          className="flex w-full sm:w-auto min-w-[110px] cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg h-9 px-4 bg-gray-100 text-dark-charcoal text-sm font-bold hover:bg-gray-200 transition-colors"
        >
          <span className="material-symbols-outlined text-base">upload_file</span>
          <span>Upload</span>
        </button>
      )}
    </li>
  );
};

interface Props {
  documents: DocumentField[];
}

export const DynamicDocumentList = ({ documents }: Props) => {
  const { formMethods: { control } } = useApplication();
  
  // Create a list of all dynamic sources we need to "watch"
  const dynamicSources = Array.from(
    new Set(documents.filter(d => d.dynamic).map(d => d.dynamic!.source))
  );
  
  // Watch the values of those sources (e.g., the 'directors' array)
  const watchedValues = useWatch({ control, name: dynamicSources });
  const sourceMap = dynamicSources.reduce((acc, key, index) => {
    acc[key] = watchedValues[index];
    return acc;
  }, {} as Record<string, any[]>);

  return (
    <ul className="space-y-3">
      {documents.map((doc) => {
        // Case 1: Static Document
        if (!doc.dynamic) {
          return <DocumentItem key={doc.id} label={doc.label} docId={doc.id} />;
        }
        
        // Case 2: Dynamic Document
        const { source, nameKey } = doc.dynamic;
        const sourceArray = sourceMap[source] || [];

        return sourceArray.map((item: any, index: number) => {
          // Replace placeholders like {name} and {index}
          const label = doc.label
            .replace('{name}', item[nameKey] || `Item ${index + 1}`)
            .replace('{index}', (index + 1).toString());
          
          const key = `${doc.id}-${index}`;
          return <DocumentItem key={key} label={label} docId={key} />;
        });
      })}
    </ul>
  );
};