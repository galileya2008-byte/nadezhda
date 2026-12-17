(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* Motion: hero stagger + scroll reveal */
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll(".hero-copy > *").forEach(function (el, i) {
      el.style.animationDelay = 0.08 * i + "s";
      el.classList.add("hero-in");
    });
  }

  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var revealObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal").forEach(function (el) {
      revealObs.observe(el);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("is-visible");
    });
  }
})();

/* Кнопки обмена текущей страницей */
(function () {
  var main = document.querySelector("main"); if (!main) return;
  var canonical = document.querySelector('link[rel="canonical"]');
  var url = canonical && canonical.href ? canonical.href : location.href.split("#")[0];
  var title = ((document.querySelector("h1") || {}).textContent || document.title).trim();
  var section = document.createElement("section"); section.className = "site-share"; section.setAttribute("aria-label", "Поделиться страницей");
  var heading = document.createElement("p"); heading.className = "site-share__title"; heading.textContent = "Поделиться"; section.appendChild(heading);
  var actions = document.createElement("div"); actions.className = "site-share__actions";
  function link(label, href) { var a = document.createElement("a"); a.className = "site-share__button"; a.href = href; a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = label; actions.appendChild(a); }
  link("Telegram", "https://t.me/share/url?url=" + encodeURIComponent(url) + "&text=" + encodeURIComponent(title));
  link("ВКонтакте", "https://vk.com/share.php?url=" + encodeURIComponent(url) + "&title=" + encodeURIComponent(title));
  var copy = document.createElement("button"); copy.type = "button"; copy.className = "site-share__button"; copy.textContent = "Скопировать ссылку";
  var status = document.createElement("span"); status.className = "site-share__status"; status.setAttribute("role", "status"); status.setAttribute("aria-live", "polite");
  copy.addEventListener("click", async function () {
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(url);
      else {
        var input = document.createElement("textarea"); input.value = url; input.setAttribute("readonly", ""); input.style.position = "fixed"; input.style.left = "-9999px";
        document.body.appendChild(input); input.select(); var ok = document.execCommand("copy"); input.remove(); if (!ok) throw new Error("copy failed");
      }
      status.textContent = "Ссылка скопирована";
    } catch (e) { status.textContent = "Скопируйте ссылку из адресной строки браузера"; }
  });
  actions.appendChild(copy); section.appendChild(actions); section.appendChild(status);
  var article = main.querySelector(".article-container"); if (article) article.appendChild(section); else main.appendChild(section);
})();
