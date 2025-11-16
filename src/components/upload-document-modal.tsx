'use client';

import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { X, Upload, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { api } from '@/lib/api/axios';

interface UploadDocumentModalProps {
  isOpen: boolean;
  onClose: () => void;
  applicationId: string;
  documentRequest?: {
    id: string;
    documentType: string;
    documentLabel: string;
    instructions?: string;
  };
}

export function UploadDocumentModal({
  isOpen,
  onClose,
  applicationId,
  documentRequest,
}: UploadDocumentModalProps) {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const queryClient = useQueryClient();

  const uploadMutation = useMutation({
    mutationFn: async (fileUrl: string) => {
      const response = await api.post(`/service-applications/${applicationId}/documents`, {
        documentType: documentRequest?.documentType || 'general',
        documentLabel: documentRequest?.documentLabel || file?.name || 'Document',
        fileName: file?.name || 'document',
        fileUrl,
        fileSize: file?.size,
        mimeType: file?.type,
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications-documents'] });
      onClose();
      setFile(null);
      setUploadError(null);
    },
    onError: (error: any) => {
      setUploadError(error.response?.data?.message || 'Failed to upload document');
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      // Validate file size (max 10MB)
      if (selectedFile.size > 10 * 1024 * 1024) {
        setUploadError('File size must be less than 10MB');
        return;
      }
      setFile(selectedFile);
      setUploadError(null);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setUploadError('Please select a file');
      return;
    }

    setUploading(true);
    setUploadError(null);

    try {
      // First, upload file to get URL
      const formData = new FormData();
      formData.append('file', file);

      const uploadResponse = await api.post('/upload/file', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      // Handle wrapped response: { success, message, data: { url } }
      const fileUrl = uploadResponse.data.data?.url || uploadResponse.data.url;

      // Then, create document record
      await uploadMutation.mutateAsync(fileUrl);
    } catch (error: any) {
      setUploadError(error.response?.data?.message || 'Failed to upload file');
    } finally {
      setUploading(false);
    }
  };

  const handleClose = () => {
    if (!uploading) {
      setFile(null);
      setUploadError(null);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Upload Document</h2>
          <button
            onClick={handleClose}
            disabled={uploading}
            className="rounded-lg p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 disabled:opacity-50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Document Info */}
        {documentRequest && (
          <div className="mb-4 rounded-lg bg-blue-50 p-4">
            <p className="mb-1 text-sm font-medium text-gray-900">
              {documentRequest.documentLabel}
            </p>
            {documentRequest.instructions && (
              <p className="text-xs text-gray-600">{documentRequest.instructions}</p>
            )}
          </div>
        )}

        {/* File Input */}
        <div className="mb-4">
          <label
            htmlFor="file-upload"
            className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-8 transition-colors hover:border-[#004D40] hover:bg-gray-100"
          >
            <Upload className="mb-2 h-10 w-10 text-gray-400" />
            <p className="mb-1 text-sm font-medium text-gray-700">
              {file ? file.name : 'Click to upload or drag and drop'}
            </p>
            <p className="text-xs text-gray-500">
              PDF, JPG, PNG up to 10MB
            </p>
            <input
              id="file-upload"
              type="file"
              className="hidden"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleFileChange}
              disabled={uploading}
            />
          </label>
        </div>

        {/* File Info */}
        {file && (
          <div className="mb-4 flex items-center gap-3 rounded-lg bg-green-50 p-3">
            <CheckCircle2 className="h-5 w-5 text-green-600" />
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">{file.name}</p>
              <p className="text-xs text-gray-600">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
            {!uploading && (
              <button
                onClick={() => setFile(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        )}

        {/* Error Message */}
        {uploadError && (
          <div className="mb-4 flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-800">
            <AlertCircle className="h-4 w-4" />
            <p>{uploadError}</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={handleClose}
            disabled={uploading}
            className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2 font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleUpload}
            disabled={!file || uploading}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#004D40] px-4 py-2 font-medium text-white transition-colors hover:bg-[#00695C] disabled:opacity-50"
          >
            {uploading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Upload className="h-4 w-4" />
                Upload
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
