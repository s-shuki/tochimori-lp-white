(function () {
  var root = document.documentElement;
  var targets = document.querySelectorAll("[data-reveal]");
  if (!targets.length) return;
  root.classList.add("motion");

  function reveal(el) {
    el.classList.add("is-in");
  }

  if (!("IntersectionObserver" in window)) {
    targets.forEach(reveal);
    return;
  }

  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var sibs = Array.prototype.filter.call(
          el.parentNode.children,
          function (c) {
            return c.hasAttribute && c.hasAttribute("data-reveal");
          }
        );
        var idx = sibs.indexOf(el);
        el.style.transitionDelay = (idx > 0 ? idx * 80 : 0) + "ms";
        reveal(el);
        io.unobserve(el);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );

  targets.forEach(function (el) {
    io.observe(el);
  });

  /* Safety net: never leave content above the fold hidden. */
  setTimeout(function () {
    document
      .querySelectorAll("[data-reveal]:not(.is-in)")
      .forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight) reveal(el);
      });
  }, 1600);
})();
