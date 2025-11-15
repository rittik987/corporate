'use client';

// components/service/ServiceStats.tsx
interface ServiceStatsProps {
  deliveryTime: string;
  clientsServed?: number;
  successRate?: number;
}

export function ServiceStats({ deliveryTime, clientsServed, successRate }: ServiceStatsProps) {
  return (
    <div className="mb-8 grid grid-cols-3 gap-4">
      {/* Stat 1 */}
      <div className="rounded-lg border border-gray-200 bg-background-light p-4">
        <p className="text-sm text-dark-charcoal/70">Avg. Completion Time</p>
        <p className="mt-1 text-2xl font-bold text-dark-charcoal">
          {deliveryTime}
        </p>
      </div>

      {/* Stat 2 */}
      <div className="rounded-lg border border-gray-200 bg-background-light p-4">
        <p className="text-sm text-dark-charcoal/70">Clients Served</p>
        <p className="mt-1 text-2xl font-bold text-dark-charcoal">
          {clientsServed ? `${clientsServed.toLocaleString('en-IN')}+` : 'N/A'}
        </p>
      </div>

      {/* Stat 3 */}
      <div className="rounded-lg border border-gray-200 bg-background-light p-4">
        <p className="text-sm text-dark-charcoal/70">Success Rate</p>
        <p className="mt-1 text-2xl font-bold text-dark-charcoal">
          {successRate ? `${successRate}%` : 'N/A'}
        </p>
      </div>
    </div>
  );
}