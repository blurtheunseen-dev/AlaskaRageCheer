// Keep the generated cards usable offline and when JavaScript is disabled.
(() => {
  const main = document.getElementById("main");
  const empty = document.getElementById("empty-events");
  if (!main || !empty) return;

  const calendar = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Anchorage", year: "numeric", month: "2-digit", day: "2-digit"
  });
  function refresh() {
    const parts = Object.fromEntries(calendar.formatToParts(new Date())
      .map(({ type, value }) => [type, value]));
    const today = [parts.year, parts.month, parts.day].join("-");
    for (const card of main.querySelectorAll("[data-end-date]")) {
      if (card.dataset.endDate < today) card.remove();
    }
    if (!main.childElementCount) main.append(empty.content.cloneNode(true));
  }

  refresh();
  window.addEventListener("pageshow", refresh);
  document.addEventListener("visibilitychange", refresh);
  window.setInterval(refresh, 60000);
})();
