// src/components/service/SidebarFilter.tsx

import { CategoryInfo, ServiceCategory } from "@/types/services";

interface SidebarFilterProps {
  categories: CategoryInfo[];
  activeCategory: ServiceCategory | 'all';
  onCategoryChange: (category: ServiceCategory | 'all') => void;
}

export const SidebarFilter = ({
  categories,
  activeCategory,
  onCategoryChange,
}: SidebarFilterProps) => {
  return (
    <aside className="w-1/3 shrink-0 md:w-1/4 sticky top-32 z-20 max-h-[calc(100vh-9rem)] overflow-hidden">
      <div className="rounded-lg border border-gray-200 bg-white p-4 h-full flex flex-col">
        <h4 className="mb-3 text-base font-semibold text-dark-charcoal md:text-lg shrink-0">
          Filter by Category
        </h4>
        <nav className="flex flex-col space-y-1 overflow-y-auto scrollbar-hide pr-2">
          {/* All Services Option */}
          <button
            onClick={() => onCategoryChange('all')}
            className={`rounded-md px-2 py-1.5 text-left text-sm font-normal text-gray-700 transition-colors hover:bg-gray-100 
              ${activeCategory === 'all'
                ? "bg-primary-light font-bold text-primary"
                : ""
              }
            `}
          >
            All Services
          </button>
          {/* Category Options */}
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`rounded-md px-2 py-1.5 text-left text-sm font-normal text-gray-700 transition-colors hover:bg-gray-100 
                ${activeCategory === category.id
                  ? "bg-primary-light font-bold text-primary"
                  : ""
                }
              `}
            >
              {category.name}
            </button>
          ))}
        </nav>
      </div>
    </aside>
  );
};