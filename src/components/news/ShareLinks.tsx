// src/components/news/ShareLinks.tsx
// Same networks as "Share this entry" on the live site
function shareTargets(url: string, title: string) {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);

  return [
    ["Facebook", `https://www.facebook.com/sharer.php?u=${u}&t=${t}`],
    ["X", `https://twitter.com/share?text=${t}&url=${u}`],
    ["WhatsApp", `https://api.whatsapp.com/send?text=${u}`],
    ["Pinterest", `https://pinterest.com/pin/create/button/?url=${u}&description=${t}`],
    ["LinkedIn", `https://linkedin.com/shareArticle?mini=true&title=${t}&url=${u}`],
    ["Tumblr", `https://www.tumblr.com/share/link?url=${u}&name=${t}`],
    ["Vk", `https://vk.com/share.php?url=${u}`],
    ["Reddit", `https://reddit.com/submit?url=${u}&title=${t}`],
    ["Mail", `mailto:?subject=${t}&body=${u}`],
  ];
}

export function ShareLinks({ url, title }: { url: string; title: string }) {
  return (
    <div>
      <p className="text-xs font-semibold tracking-widest text-ink-dark uppercase">Share this entry</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {shareTargets(url, title).map(([label, href]) => (
          <li key={label}>
            <a href={href} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center rounded-full border border-border px-4 text-sm text-muted transition-colors hover:border-accent hover:bg-tint hover:text-primary-deep">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
