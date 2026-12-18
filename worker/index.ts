// Answers byte-range requests for the course videos.
//
// Workers Static Assets always returns the whole file with 200, even when the browser asks
// for a byte range. Safari (including every browser on iPhone) refuses to play MP4 without
// 206 Partial Content, so wrangler.jsonc routes /videos/* through this Worker
// ("run_worker_first"). Every other URL is served directly as a static asset, without
// running this code.
//
// _headers rules are not applied to responses built here, so the same security and cache
// headers are added from security-headers.mjs.

import { cacheRules, securityHeaders } from "../security-headers.mjs";

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

const VIDEO_CACHE_CONTROL =
  cacheRules.find((rule) => rule.path === "/videos/*")?.value ?? "public, max-age=2592000";

/** Headers that would make the asset server answer 304 or otherwise skip the body. */
const CONDITIONAL_HEADERS = ["if-none-match", "if-modified-since", "if-match", "if-unmodified-since"];

function withSiteHeaders(response: Response, init?: ResponseInit) {
  const headers = new Headers(init?.headers ?? response.headers);
  for (const { key, value } of securityHeaders()) {
    headers.set(key, value);
  }
  if (response.ok || response.status === 304) {
    headers.set("Cache-Control", VIDEO_CACHE_CONTROL);
    headers.set("Accept-Ranges", "bytes");
  } else {
    // Do not let a 404 for a video that is added later stay in browser caches for 30 days.
    headers.set("Cache-Control", "public, max-age=0, must-revalidate");
  }
  return headers;
}

/**
 * Parses a single "bytes=" range against a file size. Returns null when the header should be
 * ignored (multiple ranges or another unit: answer with the whole file), or "unsatisfiable".
 */
function parseRange(header: string, size: number): { start: number; end: number } | null | "unsatisfiable" {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!match) {
    return null;
  }

  const [, rawStart, rawEnd] = match;
  if (rawStart === "" && rawEnd === "") {
    return null;
  }

  let start: number;
  let end: number;
  if (rawStart === "") {
    // "bytes=-500": the last 500 bytes.
    const suffix = Number(rawEnd);
    if (suffix === 0) {
      return "unsatisfiable";
    }
    start = Math.max(size - suffix, 0);
    end = size - 1;
  } else {
    start = Number(rawStart);
    end = rawEnd === "" ? size - 1 : Math.min(Number(rawEnd), size - 1);
  }

  if (start >= size || start > end) {
    return "unsatisfiable";
  }
  return { start, end };
}

const videoWorker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const range = request.headers.get("Range");
    const ifRange = request.headers.get("If-Range");

    if ((request.method !== "GET" && request.method !== "HEAD") || !range) {
      const response = await env.ASSETS.fetch(request);
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers: withSiteHeaders(response),
      });
    }

    // Ask for the whole file, without the conditions that could turn it into a 304.
    const headers = new Headers(request.headers);
    headers.delete("Range");
    headers.delete("If-Range");
    for (const name of CONDITIONAL_HEADERS) {
      headers.delete(name);
    }
    const full = await env.ASSETS.fetch(new Request(request.url, { method: "GET", headers }));

    if (!full.ok) {
      return new Response(full.body, {
        status: full.status,
        statusText: full.statusText,
        headers: withSiteHeaders(full),
      });
    }

    // If-Range: only honor the range when the browser's copy is still the current file.
    const etag = full.headers.get("ETag");
    if (ifRange && ifRange !== etag) {
      return new Response(request.method === "HEAD" ? null : full.body, {
        status: 200,
        headers: withSiteHeaders(full),
      });
    }

    const body = await full.arrayBuffer();
    const size = body.byteLength;
    const parsed = parseRange(range, size);

    if (parsed === null) {
      return new Response(request.method === "HEAD" ? null : body, {
        status: 200,
        headers: withSiteHeaders(full),
      });
    }

    if (parsed === "unsatisfiable") {
      const responseHeaders = withSiteHeaders(full);
      responseHeaders.set("Content-Range", `bytes */${size}`);
      responseHeaders.delete("Content-Length");
      return new Response(null, { status: 416, headers: responseHeaders });
    }

    const { start, end } = parsed;
    const responseHeaders = withSiteHeaders(full);
    responseHeaders.set("Content-Range", `bytes ${start}-${end}/${size}`);
    responseHeaders.set("Content-Length", String(end - start + 1));

    return new Response(request.method === "HEAD" ? null : body.slice(start, end + 1), {
      status: 206,
      headers: responseHeaders,
    });
  },
};

export default videoWorker;
