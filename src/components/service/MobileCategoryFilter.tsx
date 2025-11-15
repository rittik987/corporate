import { Category } from "./data";

interface MobileCategoryFilterProps {
  categories: Category[];
  activeCategory: string;
  onCategoryChange: (slug: string) => void;
}

export const MobileCategoryFilter = ({
  categories,
  activeCategory,
  onCategoryChange,
}: MobileCategoryFilterProps) => {
  return (
    <div className="md:hidden w-full px-4 mb-6">
      <div className="no-scrollbar flex space-x-3 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.slug)}
            // Removed `cn` and used template literals for conditional classes
            className={`flex-shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors
              ${activeCategory === category.slug
                ? "bg-primary text-white"
                : "bg-white text-gray-700 border border-gray-200"
              }
            `}
          >
            {category.name}
          </button>
        ))}
      </div>
    </div>
  );
};