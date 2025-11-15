// import React from 'react';
// import Image from 'next/image';
// import { Feature } from '@/types';

// interface FeatureCardProps {
//   feature: Feature;
// }

// const FeatureCard: React.FC<FeatureCardProps> = ({ feature }) => {
//   const getBorderColor = () => {
//     switch (feature.accent) {
//       case 'primary':
//         return 'border-primary';
//       case 'secondary':
//         return 'border-secondary-accent';
//       case 'tertiary':
//         return 'border-primary/70';
//       default:
//         return 'border-primary';
//     }
//   };

//   const getBackgroundColor = () => {
//     switch (feature.accent) {
//       case 'primary':
//         return 'bg-primary/10';
//       case 'secondary':
//         return 'bg-secondary-accent/10';
//       case 'tertiary':
//         return 'bg-primary/10';
//       default:
//         return 'bg-primary/10';
//     }
//   };

//   return (
//     <div
//       className={`relative flex flex-col items-center p-8 bg-white rounded-xl shadow-lg border-b-4 ${getBorderColor()} overflow-hidden group hover:shadow-xl transition-all duration-300`}
//     >
//       <div
//         className={`absolute ${
//           feature.accent === 'secondary' ? '-bottom-10 -right-10' : '-top-10 -left-10'
//         } w-32 h-32 ${getBackgroundColor()} rounded-full group-hover:scale-110 transition-transform duration-300`}
//       ></div>
//       <Image
//         alt={feature.title}
//         className="w-24 h-24 object-contain mb-6 relative z-10"
//         src={feature.image}
//         width={96}
//         height={96}
//       />
//       <div className="flex flex-col gap-2 text-center relative z-10">
//         <h3 className="text-dark-charcoal text-2xl font-bold font-heading">
//           {feature.title}
//         </h3>
//         <p className="text-dark-charcoal/70 text-base">{feature.description}</p>
//       </div>
//     </div>
//   );
// };

// export default FeatureCard;