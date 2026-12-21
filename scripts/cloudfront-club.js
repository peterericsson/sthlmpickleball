function handler(event) {
  var request = event.request;
  var uri = request.uri;
  var base = "/sthlm-pickleball-club";
  var legacy = base + "/legacy";
  var legacyIndex = legacy + "/index.html";

  // Old app paths move to the new root app.
  if (uri === base + "/app" || uri.indexOf(base + "/app/") === 0) {
    var tail = uri.slice((base + "/app").length);
    var target = base + "/";
    if (tail && tail !== "/" && tail.indexOf("/") === 0) {
      target = base + tail;
    }
    return redirect(target);
  }

  // Archived static club page.
  if (uri === legacy || uri === legacy + "/") {
    request.uri = legacyIndex;
    return request;
  }
  if (uri.indexOf(legacy + "/") === 0) {
    if (uri.indexOf(".") === -1) {
      request.uri = legacyIndex;
    }
    return request;
  }

  // Club-web SPA at the club root.
  if (uri === base || uri === base + "/" || uri.indexOf(base + "/") === 0) {
    if (uri.indexOf(".") === -1) {
      request.uri = base + "/index.html";
    }
    return request;
  }

  return request;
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
