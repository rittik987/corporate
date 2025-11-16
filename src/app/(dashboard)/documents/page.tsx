import { DocumentList } from "@/components/document-list";
import { SearchAndFilterBar } from "@/components/search-and-filter-bar";

export default function MyDocumentsPage() {
  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-poppins text-3xl font-bold leading-tight tracking-tight text-[#0f172a] sm:text-4xl">My Documents</h1>
      </div>
      <SearchAndFilterBar />
      <DocumentList />
    </div>
  );
}