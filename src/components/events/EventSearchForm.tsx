// src/components/events/EventSearchForm.tsx
// Plain GET form: no client JavaScript needed. It stays on the current view and date.
type Props = { action: string; defaultValue?: string; hidden?: Record<string, string> };

export default function EventSearchForm({ action, defaultValue = "", hidden = {} }: Props) {
  return (
    <form action={action} method="get" role="search" className="flex flex-1 gap-2">
      {Object.entries(hidden).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
      <input
        type="search"
        name="tribe-bar-search"
        defaultValue={defaultValue}
        placeholder="Search for events"
        aria-label="Search for events"
        className="flex-1 border px-3 py-2"
      />
      <button type="submit" className="border px-4 py-2">
        Find Events
      </button>
    </form>
  );
}
