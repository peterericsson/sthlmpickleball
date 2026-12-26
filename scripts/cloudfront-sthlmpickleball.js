function handler(event) {
  var request = event.request;
  var uri = request.uri;
  var host =
    request.headers && request.headers.host && request.headers.host.value
      ? request.headers.host.value.toLowerCase()
      : "";

  // The public site lives on the apex domain; keep www as a permanent redirect.
  if (host === "www.sthlmpickleball.se") {
    var target = "https://sthlmpickleball.se" + uri;
    var query = request.querystring || {};
    var params = [];
    for (var key in query) {
      if (!Object.prototype.hasOwnProperty.call(query, key)) continue;
      var entry = query[key];
      if (!entry || typeof entry !== "object" || !("value" in entry)) continue;
      var encodedKey = encodeURIComponent(key);
      params.push(
        entry.value === ""
          ? encodedKey
          : encodedKey + "=" + encodeURIComponent(entry.value),
      );
    }
    if (params.length > 0) {
      target += "?" + params.join("&");
    }
    return {
      statusCode: 301,
      statusDescription: "Moved Permanently",
      headers: {
        location: { value: target },
      },
    };
  }

  // SPA routes are extensionless; static files keep their S3 paths.
  if (uri === "/" || uri.indexOf(".") === -1) {
    request.uri = "/index.html";
  }

  return request;
}
