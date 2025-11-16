'use client';

import { UploadIcon } from "@/components/icons";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createTicket, type CreateTicketDto } from '@/lib/api/support';
import toast from 'react-hot-toast';
import Link from 'next/link';

export default function CreateNewIssuePage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<CreateTicketDto>({
    subject: '',
    description: '',
    category: 'GENERAL_INQUIRY',
    priority: 'MEDIUM',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.subject || !formData.description) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    // Validate minimum lengths (backend requirements)
    if (formData.subject.trim().length < 5) {
      toast.error('Subject must be at least 5 characters');
      return;
    }
    
    if (formData.description.trim().length < 20) {
      toast.error('Description must be at least 20 characters');
      return;
    }
    
    try {
      setIsSubmitting(true);
      toast.loading('Creating support ticket...', { id: 'create-ticket' });
      
      await createTicket(formData);
      
      toast.success('Support ticket created successfully!', { id: 'create-ticket' });
      router.push('/dashboard/support');
    } catch (error: any) {
      console.error('Error creating ticket:', error);
      toast.error(error.response?.data?.message || 'Failed to create ticket', { id: 'create-ticket' });
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 md:p-8">
        <div className="mb-8">
        <h2 className="font-display text-2xl md:text-3xl font-semibold text-dark-charcoal">
          Create New Issue
        </h2>
        <p className="text-dark-charcoal/60 mt-1">
          Fill out the form below to submit a new support ticket. Subject must be at least 5 characters and description at least 20 characters.
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label
              className="block text-sm font-medium text-dark-charcoal pb-2"
              htmlFor="subject"
            >
              Subject <span className="text-red-500">*</span>
            </label>
            <input
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              id="subject"
              placeholder="e.g., Unable to login"
              type="text"
              required
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            />
          </div>
          <div>
            <label
              className="block text-sm font-medium text-dark-charcoal pb-2"
              htmlFor="category"
            >
              Category
            </label>
            <select
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              id="category"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
            >
              <option value="GENERAL_INQUIRY">General Inquiry</option>
              <option value="TECHNICAL_ISSUE">Technical Issue</option>
              <option value="BILLING_PAYMENT">Billing/Payment</option>
              <option value="APPLICATION_STATUS">Application Status</option>
              <option value="DOCUMENT_HELP">Document Help</option>
              <option value="OTHER">Other</option>
            </select>
          </div>
        </div>
        <div>
          <label
            className="block text-sm font-medium text-dark-charcoal pb-2"
            htmlFor="priority"
          >
            Priority
          </label>
          <select
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            id="priority"
            value={formData.priority}
            onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
          >
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
            <option value="URGENT">Urgent</option>
          </select>
        </div>
        <div>
          <label
            className="block text-sm font-medium text-dark-charcoal pb-2"
            htmlFor="description"
          >
            Description <span className="text-red-500">*</span>
          </label>
          <textarea
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            id="description"
            placeholder="Please provide a detailed description of your issue..."
            rows={6}
            required
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          ></textarea>
        </div>
        <div className="flex justify-end items-center gap-4 pt-4">
          <Link href="/dashboard/support">
            <button
              className="px-6 py-2.5 text-sm font-medium text-dark-charcoal bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              type="button"
            >
              Cancel
            </button>
          </Link>
          <button
            className="px-6 py-2.5 text-sm font-medium text-white bg-primary hover:bg-primary/90 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting && (
              <span className="material-symbols-outlined animate-spin text-lg">progress_activity</span>
            )}
            {isSubmitting ? 'Creating...' : 'Submit Issue'}
          </button>
        </div>
      </form>
    </div>
  );
}