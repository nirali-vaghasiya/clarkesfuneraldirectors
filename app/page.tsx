// app/page.tsx
const links = [
  { label: "Documentation", href: "https://nextjs.org/docs" },
  { label: "Learn Next.js", href: "https://nextjs.org/learn" },
];

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between bg-white px-16 py-32 sm:items-start dark:bg-black">
        <p className="text-xl font-bold tracking-tight text-black dark:text-zinc-50">
          NEXT.js
        </p>
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            To get started, edit the page.tsx file.
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Read the Next.js documentation or follow the Learn course to get
            started.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          {links.map((link) => (
            <a
              key={link.href}
              className="flex h-12 w-40 items-center justify-center rounded-full border border-black/10 text-black transition-colors hover:bg-black/5 dark:border-white/15 dark:text-zinc-50 dark:hover:bg-white/10"
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
            </a>
          ))}
        </div>
      </main>
    </div>
  );
}
