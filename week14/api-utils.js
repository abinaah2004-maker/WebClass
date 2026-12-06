/* Shared response-validation logic used by the Week 14 lab and Node tests. */
(function (root) {
  function isJsonContentType(contentType) {
    return /(?:application\/|\+)json/i.test(contentType || "");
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
        parsed = JSON.parse(body);
        gate = "passed";
      } catch (error) {
        parseError = error.message;
        gate = "invalid JSON";
      }
    }

    return { status: response.status, ok: response.ok, type, body, parsed, parseError, gate };
  }

  root.Week14ApiUtils = { isJsonContentType, inspectResponse };
})(typeof globalThis !== "undefined" ? globalThis : window);
