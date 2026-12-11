function handler(event) {
  var request = event.request;
  var uri = request.uri;
  if (uri.indexOf(".") === -1) {
    request.uri = "/sthlm-pickleball-club/index.html";
  }
  return request;
}
