// src/components/service/ServiceSection.tsx

"use client";

import { useState } from "react";
import { services, categories } from "@/data/servicedata";
import { SearchBar } from "./SearchBar";
import { SidebarFilter } from "./SidebarFilter";
import { ServiceGrid } from "./ServiceGrid";
import type { ServiceCategory } from "@/types/services";

export const ServiceSection = () => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'all'>('all');

  const filteredServices =
    activeCategory === "all"
      ? services
      : services.filter((service) => service.category === activeCategory);

  const activeCategoryName =
    activeCategory === 'all' 
      ? "All Services"
      : categories.find((c) => c.id === activeCategory)?.name || "Services";

  return (
    <>
      {/* 1. Search Bar and Title Section */}
      <SearchBar />

      {/* 2. Main Content Area */}
      <div className="container mx-auto flex max-w-7xl flex-row px-2 py-8 md:px-4 gap-4">
        
        {/* 3. The Sidebar Filter */}
        <SidebarFilter
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        {/* 4. Service Grid Section */}
        <section className="w-full flex-1">
          <h3 className="mb-4 text-xl font-bold text-dark-charcoal md:text-3xl">
            {activeCategoryName}
          </h3>
          <ServiceGrid services={filteredServices} />
        </section>
      </div>
    </>
  );
};