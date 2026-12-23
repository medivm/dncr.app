const CHANNEL_HANDLE = "@DaNangCommunityRadio";
const CHANNEL_ID = "UCD5FT28shfTGuiUIuPw3OXw";
const FALLBACK_VIDEO_ID = "75LBuMC3vFA";
const FALLBACK_TITLE = "DNCR On The Air";
const DEFAULT_DESC =
  "Latest transmission from Da Nang Community Radio — an independent audiovisual radio platform spotlighting DJs, selectors, and live electronic sessions from central Vietnam.";
const EXCLUDED_VIDEO_IDS = new Set(["Fu4K2h1nSPY"]);
const FETCH_TIMEOUT_MS = 4000;

const JSON_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "public, max-age=30, s-maxage=30",
};

export async function onRequestHead() {
  return new Response(null, { status: 200, headers: JSON_HEADERS });
}

export async function onRequestGet() {
  const headers = JSON_HEADERS;
  let liveStream = null;

  // 1. Check if the channel is currently broadcasting live
  try {
    const liveRes = await fetch(`https://www.youtube.com/${CHANNEL_HANDLE}/live`, {
      headers: {
        "user-agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        "accept-language": "en-US,en;q=0.9",
        cookie: "CONSENT=YES+cb.20210328-17-p0.en+FX+999;",
      },
      redirect: "follow",
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });

    if (liveRes.ok) {
      const html = await liveRes.text();
      const isLive = /"isLiveNow"\s*:\s*true/.test(html);
      const canonicalMatch = html.match(
        /<link rel="canonical" href="https:\/\/www\.youtube\.com\/watch\?v=([a-zA-Z0-9_-]{11})"/
      );

      if (isLive && canonicalMatch) {
        const titleMatch = html.match(/<title>([^<]+)<\/title>/);
        const rawTitle = titleMatch
          ? titleMatch[1].replace(/\s*-\s*YouTube$/, "").trim()
          : "DNCR Live";

        liveStream = {
          videoId: canonicalMatch[1],
          title: decodeHtmlEntities(rawTitle),
        };
      }
    }
  } catch (err) {
    console.error(JSON.stringify({ event: "live_check_failed", error: String(err) }));
  }

  // 2. Fetch up to 15 full-length uploads (excluding Shorts & placeholder streams) from YouTube RSS
  const archive = [];
  try {
    const rssRes = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`,
      {
        cf: { cacheTtl: 30 },
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      }
    );

    if (rssRes.ok) {
      const xml = await rssRes.text();
      const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)];

      for (const match of entries) {
        if (archive.length >= 15) break;
        const entry = match[1];

        // Skip YouTube Shorts
        if (entry.includes("/shorts/")) continue;

        const idMatch = entry.match(/<yt:videoId>([a-zA-Z0-9_-]{11})<\/yt:videoId>/);
        const titleMatch = entry.match(/<title>([\s\S]*?)<\/title>/);
        const publishedMatch = entry.match(/<published>([^<]+)<\/published>/);
        const descMatch = entry.match(/<media:description>([\s\S]*?)<\/media:description>/);

        if (idMatch) {
          const videoId = idMatch[1];
          if (EXCLUDED_VIDEO_IDS.has(videoId)) continue;

          const title = titleMatch ? decodeHtmlEntities(stripCdata(titleMatch[1])).trim() : FALLBACK_TITLE;
          if (/#shorts\b/i.test(title)) continue;

          archive.push({
            videoId,
            title,
            published: publishedMatch ? publishedMatch[1] : null,
            description: formatDescription(
              descMatch ? decodeHtmlEntities(stripCdata(descMatch[1])) : ""
            ),
          });
        }
      }
    }
  } catch (err) {
    console.error(JSON.stringify({ event: "rss_fetch_failed", error: String(err) }));
  }

  const latest = archive[0] || {
    videoId: FALLBACK_VIDEO_ID,
    title: FALLBACK_TITLE,
    published: null,
    description: DEFAULT_DESC,
  };

  if (liveStream) {
    return new Response(
      JSON.stringify({
        live: true,
        videoId: liveStream.videoId,
        title: liveStream.title,
        published: null,
        description: "Live broadcast from Da Nang Community Radio in central Vietnam.",
        archive,
      }),
      { headers }
    );
  }

  return new Response(
    JSON.stringify({
      live: false,
      videoId: latest.videoId,
      title: latest.title,
      published: latest.published,
      description: latest.description,
      archive,
    }),
    { headers }
  );
}

function stripCdata(str) {
  return str.replace(/^<!\[CDATA\[([\s\S]*?)\]\]>$/, "$1");
}

function formatDescription(raw) {
  const firstBlock = raw
    .split(/\r?\n\s*\r?\n/)[0]
    .replace(/\s+/g, " ")
    .trim();

  if (!firstBlock) return DEFAULT_DESC;
  if (firstBlock.length <= 220) return firstBlock;
  return firstBlock.slice(0, 217).replace(/\s+\S*$/, "") + "...";
}

function decodeHtmlEntities(str) {
  return str
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&nbsp;/g, " ")
    .replace(/&apos;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}