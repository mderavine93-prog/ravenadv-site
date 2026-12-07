// Raven Advance visitor counting beacon.
// Sends one anonymous page-view ping per page load to the OmniPhone app,
// which counts daily-rotating visitors server-side. Sets no cookies and
// stores no personal data. Silent on failure; never blocks the page.
(function () {
  try {
    var url = "https://app.omniphone.app/api/site-visits";
    var payload = JSON.stringify({ site: "ravenadv.biz", path: location.pathname });
    var sent = false;
    if (navigator.sendBeacon) {
      try {
        sent = navigator.sendBeacon(url, new Blob([payload], { type: "application/json" }));
      } catch (e) {
        sent = false;
      }
    }
    if (!sent && window.fetch) {
      fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
        mode: "cors",
        credentials: "omit"
      }).catch(function () {});
    }
  } catch (e) {
    // Counting must never break the page.
  }
})();
