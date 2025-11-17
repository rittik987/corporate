// src/components/service/ServiceSection.tsx

"use client";

import { useState, useEffect } from "react";
import { getServices, getCategories } from "@/lib/api/services";
import type { Service, CategoryInfo } from "@/lib/api/services";
import { SearchBar } from "./SearchBar";
import { SidebarFilter } from "./SidebarFilter";
import { ServiceGrid } from "./ServiceGrid";
import type { ServiceCategory } from "@/types/services";

export const ServiceSection = () => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'all'>('all');
  const [services, setServices] = useState<Service[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const [servicesData, categoriesData] = await Promise.all([
          getServices(),
          getCategories()
        ]);
        
        if (servicesData.success) {
          setServices(servicesData.data.services);
        }
        
        if (categoriesData.success) {
          // Add default color if missing
          const categoriesWithColor = categoriesData.data.map((cat: any) => ({
            ...cat,
            color: cat.color || '#004D40',
          }));
          setCategories(categoriesWithColor);
        }
      } catch (error) {
        console.error('Error fetching services:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredServices =
    activeCategory === "all"
      ? services
      : services.filter((service) => service.category === activeCategory);

  const activeCategoryName =
    activeCategory === 'all' 
      ? "All Services"
      : categories.find((c) => c.id === activeCategory)?.name || "Services";

  if (isLoading) {
    return (
      <div className="container mx-auto flex min-h-[400px] items-center justify-center px-4 py-8">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
          <p className="mt-4 text-dark-charcoal">Loading services...</p>
        </div>
      </div>
    );
  }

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