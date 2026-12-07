/* Helpers shared by the Week 14 API lab and its Node tests. */
(function (root) {
  function isJsonContentType(contentType) {
    const mediaType = String(contentType || "").split(";", 1)[0].trim();
    return /^application\/(?:[a-z0-9!#$&^_.+-]+\+)?json$/i.test(mediaType);
  }

  function parseJsonText(text) {
    return JSON.parse(text);
  }

  function waitWithAbort(ms, signal) {
    return new Promise((resolve, reject) => {
      if (!signal) {
        reject(new TypeError("An AbortSignal is required."));
        return;
      }

      if (signal.aborted) {
        reject(new DOMException("Request aborted", "AbortError"));
        return;
      }

      const finish = () => {
        signal.removeEventListener("abort", cancel);
        resolve();
      };

      const cancel = () => {
        clearTimeout(timeout);
        signal.removeEventListener("abort", cancel);
        reject(new DOMException("Request aborted", "AbortError"));
      };

      const timeout = setTimeout(finish, ms);
      signal.addEventListener("abort", cancel, { once: true });
    });
  }

  async function inspectResponse(response) {
    const type = response.headers.get("content-type") || "(header missing)";
    const body = await response.text();
    let parsed = null;
    let parseError = "";
    let gate = "not checked";

    if (!response.ok) {
      gate = "blocked by HTTP status";
    } else if (response.status === 204) {
      gate = "no content to decode";
    } else if (!isJsonContentType(type)) {
      gate = "blocked by content type";
    } else {
      try {
        parsed = parseJsonText(body);
        gate = "passed";
      } catch (error) {
        parseError = error.message;
        gate = "invalid JSON";
      }
    }

    return { status: response.status, ok: response.ok, type, body, parsed, parseError, gate };
  }

  root.Week14ApiUtils = { isJsonContentType, parseJsonText, waitWithAbort, inspectResponse };
})(typeof globalThis !== "undefined" ? globalThis : window);
