// src/components/ui/ButtonLink.tsx
import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";

const VARIANTS = {
  primary: "border-primary-alt bg-primary-alt text-bg shadow-md before:bg-ink-dark",
  light: "border-primary-alt bg-primary-alt text-bg shadow-md before:bg-primary-deep",
  outline: "border-primary-alt text-primary-deep before:bg-tint",
  white: "border-bg bg-bg text-primary-deep shadow-md before:bg-tint",
};

interface ButtonLinkProps {
  href: string;
  variant?: keyof typeof VARIANTS;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  // Links to other websites open in a new tab
  external?: boolean;
}

export function ButtonLink({ href, variant = "primary", icon, children, className = "", external = false }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      // The ::before layer is the colour that sweeps across on hover
      className={`group relative isolate inline-flex min-h-13 items-center justify-center gap-3 overflow-hidden rounded-full border py-1.5 pr-5 text-center text-xs font-semibold tracking-widest uppercase transition duration-300 ease-out before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:transition-transform before:duration-500 before:ease-out hover:-translate-y-0.5 hover:shadow-xl hover:before:scale-x-100 focus-visible:before:scale-x-100 active:translate-y-0 motion-reduce:transform-none motion-reduce:before:transition-none ${icon ? "pl-1.5" : "pl-7"} ${VARIANTS[variant]} ${className}`}
    >
      {icon && (
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-current/15 transition-transform duration-500 group-hover:rotate-12 motion-reduce:transform-none">
          {icon}
        </span>
      )}
      {children}
      <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none" />
    </Link>
  );
}
