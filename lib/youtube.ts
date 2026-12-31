// YouTube helpers, ported from the AI Portland site (aipdx.info, src/lib/youtube.ts).
// No API key: the latest upload comes from the channel's public Videos tab,
// its title from YouTube's public oEmbed endpoint.

import { cacheLife } from "next/cache";

/** The video id from a youtu.be, watch?v=, /embed/ or /shorts/ URL, or null if it isn't a YouTube link. */
export function getYoutubeVideoId(url: string): string | null {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\.|^m\./, "");
    if (host === "youtu.be") return parsed.pathname.slice(1) || null;
    if (host !== "youtube.com" && host !== "youtube-nocookie.com") return null;
    const path = parsed.pathname.match(/^\/(?:embed|shorts|live)\/([^/?]+)/);
    return path?.[1] ?? parsed.searchParams.get("v");
  } catch {
    return null;
  }
}

/** The privacy-enhanced embed URL (no cookies until the visitor plays it). */
export function youtubeEmbedUrl(videoId: string): string {
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}`;
}

export interface YoutubeVideo {
  id: string;
  title: string;
}

/**
 * The channel's most recent upload: the first video on its public Videos tab
 * (newest first), titled via oEmbed. Cached for five minutes, like the AI
 * Portland site. Null if YouTube can't be reached or its page shape changes,
 * so callers can fall back to whatever they had.
 */
export async function getLatestYoutubeVideo(channelUrl: string): Promise<YoutubeVideo | null> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300, expire: 3600 });

  try {
    const page = await fetch(`${channelUrl.replace(/\/$/, "")}/videos`, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; IterationsBot/1.0)" },
      signal: AbortSignal.timeout(5000),
    });
    if (!page.ok) return null;
    const id = (await page.text()).match(/"videoId":"([^"]+)"/)?.[1];
    if (!id) return null;

    const oembed = await fetch(
      `https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}&format=json`,
      { signal: AbortSignal.timeout(5000) },
    );
    const title = oembed.ok ? ((await oembed.json()) as { title?: string }).title : undefined;
    return { id, title: title ?? "" };
  } catch {
    return null;
  }
}
