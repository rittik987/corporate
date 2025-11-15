// This assumes you have a page at `app/services/page.tsx`
// Use your own page file
import { ServiceSection } from "@/components/service/ServiceSection";

export default function ServicesPage() {
  return (
    // Your Header and Footer are already in `src/app/layout.tsx`
    <main>
      <ServiceSection />
    </main>
  );
}