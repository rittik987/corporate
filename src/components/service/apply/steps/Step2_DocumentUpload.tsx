// src/components/service/apply/steps/Step2_DocumentUpload.tsx
"use client";

import { useState, useRef, DragEvent, ChangeEvent } from "react";
import { useApplication } from "@/contexts/ApplicationContext";
import { FormControls } from "../FormControls";
import { DynamicDocumentList } from "../DynamicDocumentList";
import toast from 'react-hot-toast';

export const Step2_DocumentUpload = () => {
  const { service, isStepValid } = useApplication();
  const serviceSlug = `?service=${service.slug}`;
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const isValid = isStepValid(2);

  const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? Array.from(e.target.files) : [];
    handleFiles(files);
  };

  const handleFiles = (files: File[]) => {
    const validFiles = files.filter(file => {
      const isValidType = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'].includes(file.type);
      const isValidSize = file.size <= 5 * 1024 * 1024; // 5MB
      
      if (!isValidType) {
        alert(`${file.name} is not a supported format. Please upload PDF, JPG, or PNG files.`);
        return false;
      }
      if (!isValidSize) {
        alert(`${file.name} exceeds the 5MB size limit.`);
        return false;
      }
      return true;
    });

    setUploadedFiles(prev => [...prev, ...validFiles]);
  };

  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <>
      <div className="p-6 sm:p-8">
        <h1 className="text-dark-charcoal tracking-tight text-2xl sm:text-3xl font-bold leading-tight text-center pb-6">
          Step 2: Document Upload
        </h1>
        
        {/* File Uploader Dropzone */}
        <div 
          className={`flex flex-col items-center gap-6 rounded-xl border-2 border-dashed px-6 py-10 text-center mb-8 cursor-pointer transition-colors ${
            isDragging 
              ? 'border-primary bg-primary/20' 
              : 'border-primary bg-primary/5 hover:bg-primary/10'
          }`}
          onDragEnter={handleDragEnter}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={handleBrowseClick}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={handleFileSelect}
            className="hidden"
          />
          <span className="material-symbols-outlined text-5xl text-primary">
            {isDragging ? 'download' : 'cloud_upload'}
          </span>
          <div className="flex max-w-md flex-col items-center gap-1">
            <p className="text-dark-charcoal text-lg font-bold leading-tight">
              {isDragging ? 'Drop files here' : 'Drag & drop files here, or click to browse'}
            </p>
            <p className="text-dark-charcoal/70 text-sm font-normal leading-normal">
              Supported formats: PDF, JPG, PNG. Max size: 5MB.
            </p>
          </div>
        </div>

        {/* Uploaded Files Preview */}
        {uploadedFiles.length > 0 && (
          <div className="mb-8 space-y-3">
            <h2 className="text-dark-charcoal text-lg font-semibold">Uploaded Files</h2>
            <div className="space-y-2">
              {uploadedFiles.map((file, index) => (
                <div 
                  key={index} 
                  className="flex items-center justify-between gap-3 rounded-lg border border-gray-200 bg-gray-50 p-3"
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <span className="material-symbols-outlined text-primary">
                      {file.type === 'application/pdf' ? 'picture_as_pdf' : 'image'}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-dark-charcoal truncate">{file.name}</p>
                      <p className="text-xs text-dark-charcoal/60">{formatFileSize(file.size)}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFile(index)}
                    className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-red-100 text-red-500 transition-colors"
                  >
                    <span className="material-symbols-outlined text-xl">close</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Document Checklist */}
        <div className="space-y-4">
          <h2 className="text-dark-charcoal text-xl font-bold">
            Required Documents
          </h2>
          <DynamicDocumentList documents={service.requiredDocuments} />
        </div>
      </div>

      <FormControls
        backHref={`/services/apply/step1-details${serviceSlug}`}
        nextHref={`/services/apply/step3-review${serviceSlug}`}
        nextLabel="Next: Review"
        isNextDisabled={!isValid}
      />
    </>
  );
};