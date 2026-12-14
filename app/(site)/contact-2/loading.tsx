// app/contact-2/loading.tsx
import { SubHeroSkeleton } from "@/components/ui/SubHeroSkeleton";
import { ContactSectionSkeleton } from "@/components/ui/ContactSectionSkeleton";

export default function Loading() {
  return (
    <main>
      <SubHeroSkeleton />
      <ContactSectionSkeleton />
    </main>
  );
}
