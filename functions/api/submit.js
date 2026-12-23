const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEFAULT_TO_EMAIL = "hello@dncr.app";
const DEFAULT_FROM_EMAIL = "DNCR Radio <noreply@dncr.app>";
const MAX_BODY_BYTES = 16384;
const FETCH_TIMEOUT_MS = 5000;

const JSON_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: JSON_HEADERS });
}

function cleanText(val, maxLen = 2000) {
  return String(val ?? "")
    .replace(/\r\n/g, "\n")
    .trim()
    .slice(0, maxLen);
}

function isValidHttpUrl(val) {
  if (!val) return true;
  try {
    const u = new URL(val);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

export async function onRequestPost(context) {
  const { request, env } = context;

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    return json({ ok: false, error: "Expected application/json body." }, 415);
  }

  let rawBody;
  try {
    const contentLen = Number(request.headers.get("content-length") || "0");
    if (contentLen > MAX_BODY_BYTES) {
      return json({ ok: false, error: "Submission is too large." }, 413);
    }
    rawBody = await request.text();
    if (rawBody.length > MAX_BODY_BYTES) {
      return json({ ok: false, error: "Submission is too large." }, 413);
    }
  } catch {
    return json({ ok: false, error: "Could not read request body." }, 400);
  }

  let payload;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return json({ ok: false, error: "Invalid JSON payload." }, 400);
  }

  if (!payload || typeof payload !== "object") {
    return json({ ok: false, error: "Invalid submission object." }, 400);
  }

  // Spam honeypot: pretend success so bots move on
  if (cleanText(payload.website, 200)) {
    return json({ ok: true, delivered: true, mode: "sent" }, 200);
  }

  // Optional Cloudflare Turnstile verification (active when TURNSTILE_SECRET_KEY is configured)
  if (env && env.TURNSTILE_SECRET_KEY) {
    const token = cleanText(payload.turnstileToken, 2048);
    if (!token) {
      return json({ ok: false, error: "Please complete the verification check." }, 400);
    }
    try {
      const form = new URLSearchParams({
        secret: env.TURNSTILE_SECRET_KEY,
        response: token,
      });
      const ip = request.headers.get("cf-connecting-ip");
      if (ip) form.set("remoteip", ip);

      const verifyRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        body: form,
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      });
      const verifyData = await verifyRes.json();
      if (!verifyData || !verifyData.success) {
        return json({ ok: false, error: "Verification failed. Please try again." }, 403);
      }
    } catch (err) {
      console.error(JSON.stringify({ event: "turnstile_verify_failed", error: String(err) }));
      return json({ ok: false, error: "Verification service unavailable." }, 502);
    }
  }

  const role = payload.role === "volunteer" ? "volunteer" : payload.role === "host" ? "host" : "";
  if (!role) {
    return json({ ok: false, error: "Invalid submission role." }, 400);
  }

  const name = cleanText(payload.name, 120);
  const email = cleanText(payload.email, 180);
  const instagram = cleanText(payload.instagram, 180);
  const location = cleanText(payload.location, 180);

  if (!name) return json({ ok: false, error: "Name is required." }, 400);
  if (!email || !EMAIL_RE.test(email)) return json({ ok: false, error: "A valid email is required." }, 400);

  let subject = "";
  let summaryLines = [];

  if (role === "host") {
    const format = cleanText(payload.format, 80);
    const win = cleanText(payload.window, 120);
    const genres = cleanText(payload.genres, 240);
    const mixLink = cleanText(payload.mixLink, 500);
    const bio = cleanText(payload.bio, 3000);

    if (!format) return json({ ok: false, error: "Show format is required." }, 400);
    if (!isValidHttpUrl(mixLink)) return json({ ok: false, error: "Mix link must be a valid http(s) URL." }, 400);
    if (!bio || bio.length < 15) return json({ ok: false, error: "Please include a short show concept & bio." }, 400);

    subject = `[DNCR Show Pitch] ${name} (${format})`;
    summaryLines = [
      "DNCR — Show / DJ Set Pitch",
      "--------------------------------",
      `Name / Artist: ${name}`,
      `Email: ${email}`,
      `Instagram: ${instagram || "—"}`,
      `Location / Dates: ${location || "—"}`,
      `Show Format: ${format}`,
      `Preferred Sunday Window: ${win || "Flexible"}`,
      `Genres / Sounds: ${genres || "—"}`,
      `Mix / Clip Link: ${mixLink || "—"}`,
      "",
      "Show Concept & Bio:",
      bio,
    ];
  } else {
    const roles = Array.isArray(payload.roles)
      ? payload.roles.map((r) => cleanText(r, 80)).filter(Boolean).slice(0, 10)
      : [];
    const availability = cleanText(payload.availability, 240);
    const portfolio = cleanText(payload.portfolio, 500);
    const experience = cleanText(payload.experience, 3000);

    if (roles.length === 0) return json({ ok: false, error: "Select at least one crew role." }, 400);
    if (!isValidHttpUrl(portfolio)) return json({ ok: false, error: "Portfolio link must be a valid http(s) URL." }, 400);
    if (!experience || experience.length < 15) return json({ ok: false, error: "Please share a short note about your experience." }, 400);

    subject = `[DNCR Volunteer] ${name} (${roles[0]})`;
    summaryLines = [
      "DNCR — Volunteer Crew Application",
      "--------------------------------",
      `Name: ${name}`,
      `Email: ${email}`,
      `Instagram: ${instagram || "—"}`,
      `Location: ${location || "—"}`,
      `Crew Roles: ${roles.join(", ")}`,
      `Availability: ${availability || "—"}`,
      `Portfolio Link: ${portfolio || "—"}`,
      "",
      "Experience & Why DNCR:",
      experience,
    ];
  }

  const textBody = summaryLines.join("\n");
  const hasResend = Boolean(env && env.RESEND_API_KEY);
  const hasWebhook = Boolean(env && env.WEBHOOK_URL);

  if (!hasResend && !hasWebhook) {
    return json({ ok: true, delivered: false, mode: "summary" }, 200);
  }

  let delivered = false;
  const errors = [];

  if (hasResend) {
    try {
      const toEmail = env.NOTIFY_EMAIL || DEFAULT_TO_EMAIL;
      const fromEmail = env.RESEND_FROM || DEFAULT_FROM_EMAIL;
      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          authorization: `Bearer ${env.RESEND_API_KEY}`,
          "content-type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject,
          text: textBody,
        }),
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      });
      if (emailRes.ok) {
        delivered = true;
      } else {
        const errTxt = await emailRes.text();
        errors.push(`resend:${emailRes.status}:${errTxt.slice(0, 160)}`);
      }
    } catch (err) {
      errors.push(`resend_exception:${String(err)}`);
    }
  }

  if (hasWebhook) {
    try {
      const webhookUrl = String(env.WEBHOOK_URL);
      const isDiscord = webhookUrl.includes("discord.com/api/webhooks") || webhookUrl.includes("discordapp.com/api/webhooks");
      const webhookPayload = isDiscord
        ? { username: "DNCR Submissions", content: `**${subject}**\n\`\`\`\n${textBody.slice(0, 1850)}\n\`\`\`` }
        : { text: `${subject}\n\n${textBody}`, subject, role, name, email };

      const hookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(webhookPayload),
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      });
      if (hookRes.ok) {
        delivered = true;
      } else {
        errors.push(`webhook:${hookRes.status}`);
      }
    } catch (err) {
      errors.push(`webhook_exception:${String(err)}`);
    }
  }

  if (errors.length > 0) {
    console.error(JSON.stringify({ event: "submission_delivery_partial_or_failed", role, errors }));
  }

  if (!delivered) {
    return json({ ok: false, error: "Could not deliver submission automatically. Please send via email or copy the summary." }, 502);
  }

  return json({ ok: true, delivered: true, mode: "sent" }, 200);
}
