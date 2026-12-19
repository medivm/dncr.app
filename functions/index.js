const YOUTUBE_ID_RE = /^[a-zA-Z0-9_-]{11}$/;
const DEFAULT_SITE_NAME = "Da Nang Community Radio";
const DEFAULT_DESC =
  "Independent audiovisual radio platform spotlighting DJs, selectors, and live electronic sessions from central Vietnam.";

export async function onRequestGet(context) {
  const { request, next } = context;
  const url = new URL(request.url);
  const videoId = url.searchParams.get("v");

  if (!videoId || !YOUTUBE_ID_RE.test(videoId)) {
    return next();
  }

  const response = await next();
  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("text/html")) {
    return response;
  }

  let title = `${DEFAULT_SITE_NAME} — Archive Session`;
  let description = DEFAULT_DESC;
  const image = `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`;
  const canonicalUrl = `https://dncr.app/?v=${encodeURIComponent(videoId)}`;

  try {
    const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(
      `https://www.youtube.com/watch?v=${videoId}`
    )}&format=json`;
    const oembedRes = await fetch(oembedUrl, {
      cf: { cacheTtl: 3600, cacheEverything: true },
    });
    if (oembedRes.ok) {
      const data = await oembedRes.json();
      if (data && typeof data.title === "string" && data.title.trim()) {
        title = `${data.title.trim()} — ${DEFAULT_SITE_NAME}`;
        description = `Watch "${data.title.trim()}" on Da Nang Community Radio — independent audiovisual radio from central Vietnam.`;
      }
    }
  } catch (_) {
    // Keep sensible fallback metadata when YouTube oEmbed is unreachable
  }

  return new HTMLRewriter()
    .on("title", {
      element(el) {
        el.setInnerContent(title);
      },
    })
    .on('meta[property="og:title"]', {
      element(el) {
        el.setAttribute("content", title);
      },
    })
    .on('meta[property="og:description"]', {
      element(el) {
        el.setAttribute("content", description);
      },
    })
    .on('meta[property="og:image"]', {
      element(el) {
        el.setAttribute("content", image);
      },
    })
    .on('meta[property="og:url"]', {
      element(el) {
        el.setAttribute("content", canonicalUrl);
      },
    })
    .on('meta[name="twitter:title"]', {
      element(el) {
        el.setAttribute("content", title);
      },
    })
    .on('meta[name="twitter:description"]', {
      element(el) {
        el.setAttribute("content", description);
      },
    })
    .on('meta[name="twitter:image"]', {
      element(el) {
        el.setAttribute("content", image);
      },
    })
    .on('meta[name="description"]', {
      element(el) {
        el.setAttribute("content", description);
      },
    })
    .on('link[rel="canonical"]', {
      element(el) {
        el.setAttribute("href", canonicalUrl);
      },
    })
    .transform(response);
}
