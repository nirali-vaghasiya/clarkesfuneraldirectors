// app/not-found.tsx
import { SiteShell } from "@/components/layout/SiteShell";

export default function NotFound() {
  return (
    <SiteShell>
      <main className="px-4 py-24 text-center">
        <h1 className="font-heading text-4xl">Page not found</h1>
        <p className="mt-4">We could not find the page you were looking for.</p>
      </main>
    </SiteShell>
  );
}
