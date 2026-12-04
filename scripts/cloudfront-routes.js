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

  if (uri.indexOf("/events/") !== -1 && uri.indexOf("/seed") !== -1) {
    request.headers["x-sthlm-seed"] = { value: "1" };
  }

  if (uri.indexOf("/sthlm/") === 0 && uri.indexOf(".") === -1) {
    request.uri = "/sthlm/index.html";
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
