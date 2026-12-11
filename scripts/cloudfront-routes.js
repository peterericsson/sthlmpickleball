function handler(event) {
  var request = event.request;
  var uri = request.uri;

  if (uri === "/" || uri === "/index.html") {
    return redirect("/sthlm/");
  }

  if (uri === "/sthlm" || uri === "/sthlm/") {
    request.uri = "/sthlm/index.html";
    return request;
  }

  if (uri === "/sthlm-pickleball-club" || uri === "/sthlm-pickleball-club/") {
    request.uri = "/sthlm/index.html";
    return request;
  }

  if (isRetiredSeed(uri)) {
    return {
      statusCode: 404,
      statusDescription: "Not Found",
      headers: {
        "cache-control": { value: "no-store" },
        "content-type": { value: "text/plain; charset=utf-8" },
        "x-robots-tag": { value: "noindex, nofollow" },
      },
    };
  }

  if (uri.indexOf("/events/") !== -1 && uri.indexOf("/seed") !== -1) {
    request.headers["x-sthlm-seed"] = { value: "1" };
  }

  if (uri === "/sthlm/historik" || uri.indexOf("/sthlm/historik/") === 0) {
    request.headers["x-sthlm-hidden"] = { value: "1" };
  }

  if (uri.indexOf("/sthlm/") === 0 && uri.indexOf(".") === -1) {
    request.uri = "/sthlm/index.html";
  }

  return request;
}

function isRetiredSeed(uri) {
  var at = uri.indexOf("/events/");
  if (at === -1) return false;
  var rest = uri.substring(at + "/events/".length);
  if (rest.length < 15 || rest.charAt(4) !== "-" || rest.charAt(7) !== "-") return false;
  if (!isDigits(rest.substring(0, 4)) || !isDigits(rest.substring(5, 7)) || !isDigits(rest.substring(8, 10))) return false;
  var tail = rest.substring(10);
  return tail === "/seed" || tail.indexOf("/seed/") === 0;
}

function isDigits(text) {
  if (!text) return false;
  for (var i = 0; i < text.length; i++) {
    var code = text.charCodeAt(i);
    if (code < 48 || code > 57) return false;
  }
  return true;
}

function redirect(location) {
  return {
    statusCode: 301,
    statusDescription: "Moved Permanently",
    headers: {
      location: { value: location },
    },
  };
}
