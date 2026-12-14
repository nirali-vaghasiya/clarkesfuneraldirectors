// src/components/ui/RichText.tsx
// Styles the HTML written in the WordPress editor
const STYLES = [
  "text-base leading-8 break-words text-muted lg:text-lg lg:leading-9",
  "[&_p]:mt-5 [&>*:first-child]:mt-0",
  "[&_strong]:font-semibold [&_strong]:text-ink-dark",
  "[&_a]:text-accent-deep [&_a]:underline",
  "[&_h2]:mt-8 [&_h2]:font-serif [&_h2]:text-3xl [&_h2]:text-ink-dark",
  "[&_h3]:mt-6 [&_h3]:font-serif [&_h3]:text-2xl [&_h3]:text-ink-dark",
  "[&_blockquote]:mt-6 [&_blockquote]:border-l-4 [&_blockquote]:border-accent [&_blockquote]:pl-4 sm:[&_blockquote]:pl-6 [&_blockquote]:font-serif [&_blockquote]:text-xl [&_blockquote]:text-ink-dark lg:[&_blockquote]:text-2xl",
  "[&_ul]:mt-5 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:mt-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_li]:mt-1 [&_li]:marker:text-accent",
  "[&_img]:h-auto [&_img]:max-w-full [&_iframe]:max-w-full",
].join(" ");

export function RichText({ html }: { html: string }) {
  return <div className={STYLES} dangerouslySetInnerHTML={{ __html: html }} />;
}
