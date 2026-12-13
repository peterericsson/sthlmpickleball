function handler(event) {
  var request = event.request;
  var uri = request.uri;

  if (uri === "/" || uri === "/index.html") {
    return redirect("/sthlm-pickleball-club");
  }

  // The club page still reads the published data from here.
  if (uri.indexOf("/sthlm/data/") === 0) {
    return request;
  }

  // The old ranking site now lives under the club address. Match "/sthlm" and
  // everything below it, but not "/sthlm-pickleball-club" (a separate behavior).
  if (uri === "/sthlm" || uri.indexOf("/sthlm/") === 0) {
    return redirect("/sthlm-pickleball-club");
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
