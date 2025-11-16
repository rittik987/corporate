import { TicketsTable } from "@/components/tickets-table";
import { TicketFilters } from "@/components/ticket-filters";
import Link from "next/link";

export default function SupportPage() {
  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <h1 className="text-3xl lg:text-4xl font-bold font-heading text-gray-800">Support / Help</h1>
        <Link href="/dashboard/support/new">
          <button className="flex min-w-[84px] items-center justify-center rounded-lg h-10 px-5 bg-secondary-accent text-white text-sm font-bold leading-normal tracking-[0.015em] shadow-sm hover:bg-opacity-90 transition-colors">
            <span>Create New Issue</span>
          </button>
        </Link>
      </div>
      <TicketFilters />
      <TicketsTable />
    </div>
  );
}