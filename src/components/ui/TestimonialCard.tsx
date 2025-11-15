// import React from 'react';
// import Image from 'next/image';
// import { Testimonial } from '@/types';

// interface TestimonialCardProps {
//   testimonial: Testimonial;
// }

// const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial }) => {
//   return (
//     <div
//       className={`bg-white p-6 rounded-lg ${
//         testimonial.featured ? 'border-2 border-primary shadow-lg' : 'border border-gray-200 shadow-sm'
//       } hover:shadow-${testimonial.featured ? 'xl' : 'lg'} transition-shadow duration-300 h-full`}
//     >
//       <p className="text-dark-charcoal/90">{testimonial.content}</p>
//       <div className="flex items-center gap-4 pt-4 border-t border-gray-200 mt-4">
//         <Image
//           className="w-12 h-12 rounded-full object-cover"
//           alt={`Photo of ${testimonial.author.name}`}
//           src={testimonial.author.image}
//           width={48}
//           height={48}
//         />
//         <div>
//           <p className="font-bold text-dark-charcoal">{testimonial.author.name}</p>
//           <p className="text-sm text-dark-charcoal/70">{testimonial.author.position}</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TestimonialCard;