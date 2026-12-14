// src/lib/wp-content.ts
// Audio and video are pulled out of the post body so they can be shown as their own players

const AUDIO = /<audio[\s\S]*?<\/audio>/i;
const VIDEO = /(<div[^>]*avia-iframe-wrap[^>]*>\s*)?<iframe[\s\S]*?<\/iframe>(\s*<\/div>)?/i;

function toHttps(url: string): string {
  // Plain http media is blocked on an https site
  return url.replace(/^(http:)?\/\//, "https://");
}

export function parsePostContent(raw: string) {
  const audio = raw.match(AUDIO)?.[0];
  const audioSrc = audio?.match(/src="([^"]+)"/)?.[1].replace(/\?_=\d+$/, "");
  const video = raw.match(VIDEO)?.[0];
  const videoSrc = video?.match(/src="([^"]+)"/)?.[1];

  const html = raw
    .replace(AUDIO, "")
    .replace(VIDEO, "")
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, "")
    // Empty paragraphs only add gaps
    .replace(/<p>(\s|&nbsp;|<!--more-->)*<\/p>/gi, "")
    .replace(/<blockquote>\s*<\/blockquote>/gi, "");

  return {
    html: html.trim(),
    audioSrc: audioSrc ? toHttps(audioSrc) : undefined,
    videoSrc: videoSrc ? toHttps(videoSrc) : undefined,
  };
}
