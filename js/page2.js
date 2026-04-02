(function () {
  "use strict";

  var revealSections = document.querySelectorAll("[data-reveal]");
  if (revealSections.length) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("p2-show");
          }
        });
      },
      { threshold: 0.25 }
    );

    revealSections.forEach(function (section) {
      revealObserver.observe(section);
    });
  }

  var links = Array.prototype.slice.call(document.querySelectorAll(".p2-link"));
  var sections = Array.prototype.slice.call(document.querySelectorAll(".p2-scene[id]"));

  if (links.length && sections.length) {
    var updateActiveLink = function () {
      var pivot = window.scrollY + window.innerHeight * 0.45;
      var activeId = sections[0].id;

      sections.forEach(function (section) {
        if (pivot >= section.offsetTop) activeId = section.id;
      });

      links.forEach(function (link) {
        var target = link.getAttribute("href").slice(1);
        link.classList.toggle("p2-active", target === activeId);
      });
    };

    updateActiveLink();
    window.addEventListener("scroll", updateActiveLink, { passive: true });
    window.addEventListener("resize", updateActiveLink);
  }
})();
