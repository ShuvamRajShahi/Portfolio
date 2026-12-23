// Applies the visitor's saved theme/layout before the page paints (avoids a flash of the default theme).
// Loaded without `defer` in <head>; the full interactive logic lives in script.js.
(function () {
  try {
    var root = document.documentElement;
    var theme = localStorage.getItem('portfolio_theme');
    var layout = localStorage.getItem('portfolio_layout');
    if (theme) root.setAttribute('data-theme', theme);
    if (layout) root.setAttribute('data-layout', layout);
  } catch (e) { /* storage blocked - keep defaults */ }
})();
