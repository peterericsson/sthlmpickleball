function handler(event) {
  var request = event.request;
  var uri = request.uri;

  // SPA routes are extensionless; static files keep their S3 paths.
  if (uri === "/" || uri.indexOf(".") === -1) {
    request.uri = "/index.html";
  }

  return request;
}
