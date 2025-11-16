'use client';

import Link from "next/link";
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getMyTickets, type SupportTicket } from '@/lib/api/support';

type FilterStatus = 'ALL' | 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';

export default function SupportPage() {
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('ALL');
  
  const { data, isLoading, refetch } = useQuery({
    queryKey: ['support-tickets', statusFilter],
    queryFn: () => getMyTickets({ 
      status: statusFilter === 'ALL' ? undefined : statusFilter,
      limit: 100 
    }),
    staleTime: 1000 * 60 * 2, // 2 minutes
  });
  
  const tickets = data?.data?.data?.tickets || [];
  
  const statusCounts = {
    ALL: tickets.length,
    OPEN: tickets.filter((t: SupportTicket) => t.status === 'OPEN').length,
    IN_PROGRESS: tickets.filter((t: SupportTicket) => t.status === 'IN_PROGRESS').length,
    RESOLVED: tickets.filter((t: SupportTicket) => t.status === 'RESOLVED').length,
    CLOSED: tickets.filter((t: SupportTicket) => t.status === 'CLOSED').length,
  };
  
  const statusTabs: { label: string; value: FilterStatus; color: string }[] = [
    { label: 'All', value: 'ALL', color: 'gray' },
    { label: 'Open', value: 'OPEN', color: 'blue' },
    { label: 'In Progress', value: 'IN_PROGRESS', color: 'yellow' },
    { label: 'Resolved', value: 'RESOLVED', color: 'green' },
    { label: 'Closed', value: 'CLOSED', color: 'gray' },
  ];
  
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'URGENT': return 'bg-red-100 text-red-700';
      case 'HIGH': return 'bg-orange-100 text-orange-700';
      case 'MEDIUM': return 'bg-yellow-100 text-yellow-700';
      case 'LOW': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'OPEN': return 'bg-blue-100 text-blue-700';
      case 'IN_PROGRESS': return 'bg-yellow-100 text-yellow-700';
      case 'RESOLVED': return 'bg-green-100 text-green-700';
      case 'CLOSED': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <h1 className="text-3xl lg:text-4xl font-bold text-dark-charcoal">Support / Help</h1>
        <Link href="/dashboard/support/new">
          <button className="flex items-center justify-center gap-2 rounded-lg h-10 px-5 bg-primary text-white text-sm font-bold hover:bg-primary/90 transition-colors">
            <span className="material-symbols-outlined text-lg">add</span>
            <span>Create New Issue</span>
          </button>
        </Link>
      </div>
      
      {/* Status Filter Tabs */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
        {statusTabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setStatusFilter(tab.value)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              statusFilter === tab.value
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-dark-charcoal hover:bg-gray-200'
            }`}
          >
            {tab.label} ({statusCounts[tab.value]})
          </button>
        ))}
      </div>
      
      {/* Tickets List */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
          </div>
        ) : tickets.length === 0 ? (
          <div className="text-center py-12">
            <span className="material-symbols-outlined text-6xl text-dark-charcoal/30 mb-4">support_agent</span>
            <p className="text-dark-charcoal/70 mb-4">No support tickets yet</p>
            <Link href="/dashboard/support/new">
              <button className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-semibold">
                Create Your First Ticket
              </button>
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {tickets.map((ticket: SupportTicket) => (
              <Link
                key={ticket.id}
                href={`/dashboard/support/${ticket.id}`}
                className="block p-6 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-dark-charcoal truncate">
                        {ticket.subject}
                      </h3>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(ticket.priority)}`}>
                        {ticket.priority}
                      </span>
                    </div>
                    <p className="text-sm text-dark-charcoal/70 line-clamp-2 mb-3">
                      {ticket.description}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-dark-charcoal/60">
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">calendar_today</span>
                        {new Date(ticket.createdAt).toLocaleDateString('en-IN')}
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">category</span>
                        {ticket.category.replace(/_/g, ' ')}
                      </span>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap ${getStatusColor(ticket.status)}`}>
                    {ticket.status.replace(/_/g, ' ')}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}