function handler(event) {
  var response = event.response;
  var headers = event.request.headers || {};
  if (headers["x-sthlm-seed"]) {
    response.headers["x-robots-tag"] = { value: "noindex, nofollow" };
  }
  return response;
}
