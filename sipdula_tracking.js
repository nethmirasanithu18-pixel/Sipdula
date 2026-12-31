(function () {
  "use strict";
  const ENDPOINT = "https://nethmirasanithu18.pythonanywhere.com";
  const KEY = "nethmira_visitor_id_v1";
  let visitorId = localStorage.getItem(KEY);
  if (!visitorId) {
    visitorId = (window.crypto && crypto.randomUUID)
      ? crypto.randomUUID()
      : "v-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
    localStorage.setItem(KEY, visitorId);
  }
  function sourceFromUrl() {
    const p = new URLSearchParams(location.search);
    return p.get("utm_source") || "";
  }
  function payload() {
    return {
      visitor_id: visitorId,
      page: location.pathname + location.search,
      referrer: document.referrer || "",
      source: sourceFromUrl()
    };
  }
  function send(path) {
    fetch(ENDPOINT + path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload()),
      keepalive: true
    }).catch(function () {});
  }
  send("/track");
  window.setInterval(function () { send("/heartbeat"); }, 30000);
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) send("/heartbeat");
  });
})();