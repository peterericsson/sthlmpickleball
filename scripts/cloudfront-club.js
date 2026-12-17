function handler(event) {
  var request = event.request;
  var uri = request.uri;
  var appBase = "/sthlm-pickleball-club/app";

  if (uri === appBase) {
    return {
      statusCode: 301,
      statusDescription: "Moved Permanently",
      headers: { location: { value: appBase + "/" } },
    };
  }

  if (uri === appBase + "/" || uri.indexOf(appBase + "/") === 0) {
    if (uri.indexOf(".") === -1) {
      request.uri = appBase + "/index.html";
    }
    return request;
  }

  if (uri.indexOf(".") === -1) {
    request.uri = "/sthlm-pickleball-club/index.html";
  }
  return request;
}
