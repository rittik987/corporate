// 'use client';

// import React, { useState } from 'react';
// import ServiceCard from '@/components/ui/ServiceCard';
// import { services } from '@/lib/constants';

// const categories = [
//   'All Services',
//   'Registrations',
//   'Tax & GST',
//   'Compliance',
//   'Intellectual Property',
//   'Advisory',
// ];

// const ServicesGallery: React.FC = () => {
//   const [activeCategory, setActiveCategory] = useState('All Services');

//   const filteredServices =
//     activeCategory === 'All Services'
//       ? services
//       : services.filter((service) => service.category === activeCategory);

//   return (
//     <section className="py-20 lg:py-24 bg-background-light relative">
//       <div className="absolute inset-0 bg-blueprint-grid"></div>
//       <div className="container mx-auto px-4 lg:px-8 relative z-10">
//         <div className="flex flex-col gap-4 text-center max-w-3xl mx-auto mb-12">
//           <h2 className="text-3xl lg:text-4xl font-heading font-bold text-dark-charcoal">
//             Explore Our Services Gallery
//           </h2>
//           <p className="text-lg text-dark-charcoal/80">
//             Discover our comprehensive range of services designed to empower your business.
//           </p>
//         </div>

//         {/* Category Filters */}
//         <div className="flex flex-wrap justify-center gap-3 mb-12">
//           {categories.map((category) => (
//             <button
//               key={category}
//               onClick={() => setActiveCategory(category)}
//               className={`px-5 py-2 rounded-full text-sm font-medium transition-colors shadow-md ${
//                 activeCategory === category
//                   ? 'bg-primary text-white'
//                   : 'bg-primary/10 text-primary hover:bg-primary/20'
//               }`}
//             >
//               {category}
//             </button>
//           ))}
//         </div>

//         {/* Services Grid */}
//         <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
//           {filteredServices.map((service) => (
//             <ServiceCard key={service.id} service={service} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ServicesGallery;