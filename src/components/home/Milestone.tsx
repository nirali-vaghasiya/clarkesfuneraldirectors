// src/components/home/Milestone.tsx

export function Milestone({ year, text }: { year: string; text: string }) {
  return (
    // The top line fills with green on hover
    <li className="group relative border-t-2 border-bg pt-4 after:absolute after:-top-0.5 after:left-0 after:h-0.5 after:w-10 after:bg-primary-alt after:transition-all after:duration-700 hover:after:w-full">
      <div>
        <h3 className="font-serif text-4xl text-accent-deep">{year}</h3>
        <p className="mt-2 text-muted">{text}</p>
      </div>
    </li>
  );
}
