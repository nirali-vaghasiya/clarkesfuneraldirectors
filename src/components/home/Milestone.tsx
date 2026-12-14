// src/components/home/Milestone.tsx
import { BODY, H3 } from "@/lib/typography";

export function Milestone({ year, text }: { year: string; text: string }) {
  return (
    // The top line fills with green on hover
    <li className="group relative border-t-2 border-bg pt-4 after:absolute after:-top-0.5 after:left-0 after:h-0.5 after:w-10 after:bg-primary-alt after:transition-all after:duration-700 hover:after:w-full">
      <div>
        <h3 className={`${H3} text-accent-deep`}>{year}</h3>
        <p className={`mt-2 ${BODY} text-muted`}>{text}</p>
      </div>
    </li>
  );
}
