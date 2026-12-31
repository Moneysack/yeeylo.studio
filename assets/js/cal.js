// Load the official Cal.com inline embed when the booking section approaches the viewport.
function loadBookingCalendar() {
// Official Cal.com embed loader. Instructions: https://cal.com/help/embedding/embed-instructions
(function (C, A, L) {
  const p = function (api, args) { api.q.push(args); };
  const d = C.document;
  C.Cal = C.Cal || function () {
    const cal = C.Cal;
    const ar = arguments;
    if (!cal.loaded) {
      cal.ns = {};
      cal.q = cal.q || [];
      const script = d.createElement('script');
      script.src = A;
      script.async = true;
      d.head.appendChild(script);
      cal.loaded = true;
    }
    if (ar[0] === L) {
      const api = function () { p(api, arguments); };
      const namespace = ar[1];
      api.q = api.q || [];
      if (typeof namespace === 'string') {
        cal.ns[namespace] = cal.ns[namespace] || api;
        p(cal.ns[namespace], ar);
        p(cal, ['initNamespace', namespace]);
      } else p(cal, ar);
      return;
    }
    p(cal, ar);
  };
})(window, 'https://app.cal.com/embed/embed.js', 'init');

Cal('init', 'ideas', { origin: 'https://app.cal.com' });
Cal.ns.ideas('inline', {
  elementOrSelector: '#cal-inline-15min',
  calLink: 'jonas-yeeylo-studio/15min',
  config: { layout: 'month_view', theme: 'dark' }
});
Cal.ns.ideas('ui', {
  theme: 'dark',
  cssVarsPerTheme: { dark: { 'cal-brand': '#F4FF45', 'cal-brand-emphasis': '#F8FF80', 'cal-brand-text': '#17141E' } },
  hideEventTypeDetails: true,
  showTimezoneWhenEventDetailsHidden: true,
  layout: 'month_view'
});

}
const bookingCalendar = document.querySelector("#cal-inline-15min");
if (bookingCalendar) {
  if ("IntersectionObserver" in window) {
    const bookingObserver = new IntersectionObserver((entries) => {
      if (entries.some(entry => entry.isIntersecting)) {
        bookingObserver.disconnect();
        loadBookingCalendar();
      }
    }, { rootMargin: "600px 0px" });
    bookingObserver.observe(bookingCalendar);
  } else {
    loadBookingCalendar();
  }
}
