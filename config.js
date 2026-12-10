/* Kanji Name — Site Config (Release Switch, Contact Form & Cross-App Link) */
window.KANJI_NAME_CONFIG = {
  // リリース時に isLive を true にして appStoreUrl にApp StoreのURLを入れるだけで全ボタンが切り替わります
  isLive: true,
  appStoreUrl: "https://apps.apple.com/app/id6840485330",
  // 日本語ページだけは日本のApp Store（日本語表示）を開く
  appStoreUrlJa: "https://apps.apple.com/jp/app/id6840485330",
  // Googleフォームの公開URL（英日両方のサポートページに自動反映）
  googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSeNtfr70qzgl36lw0NxTQNDcVZ5j9xLhF1aMGSJvxhBbcRL2w/viewform",
  // フッター「Takt Time Count」のリンク先（全6ページに自動反映）
  taktTimeCountUrl: "/takt-time-count/",
  // Apple公式「Download on the App Store」バッジ（Appleのサーバーから表示）
  badgeUrl: {
    en: "https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store/black/en-us?releaseDate=1796774400",
    ja: "https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store/black/ja-jp?releaseDate=1796774400"
  },
  ctaText: {
    en: {
      prelaunch: "Coming soon on the App Store",
      live: "Download on the App Store"
    },
    ja: {
      prelaunch: "近日公開",
      live: "App Storeからダウンロード"
    }
  }
};

(function () {
  var EXAMPLES = [
    { latin: "John", kanji: "慈恩", meaningEn: "compassion + grace", meaningJa: "慈しみ・恩恵" },
    { latin: "Emma", kanji: "恵真", meaningEn: "blessing + truth", meaningJa: "恵み・真実" },
    { latin: "Mia", kanji: "実愛", meaningEn: "fruitful + love", meaningJa: "実り・愛" },
    { latin: "Olivia", kanji: "央理美愛", meaningEn: "center + harmony + beauty + love", meaningJa: "中心・理・美・愛" }
  ];

  document.addEventListener("DOMContentLoaded", function () {
    var lang = document.documentElement.lang === "ja" ? "ja" : "en";
    var cfg = window.KANJI_NAME_CONFIG;

    document.querySelectorAll("[data-cta]").forEach(function (el) {
      if (cfg.isLive && cfg.appStoreUrl) {
        var badge = document.createElement("img");
        badge.src = cfg.badgeUrl[lang];
        badge.alt = cfg.ctaText[lang].live;
        badge.height = 54;
        el.textContent = "";
        el.appendChild(badge);
        el.classList.add("appstore-badge");
        el.setAttribute("href", (lang === "ja" && cfg.appStoreUrlJa) || cfg.appStoreUrl);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
        el.removeAttribute("aria-disabled");
      } else {
        el.textContent = cfg.ctaText[lang].prelaunch;
        el.removeAttribute("href");
        el.setAttribute("aria-disabled", "true");
      }
    });

    document.querySelectorAll("[data-form-link]").forEach(function (el) {
      el.setAttribute("href", cfg.googleFormUrl);
    });

    document.querySelectorAll('a[href="TAKT_TIME_COUNT_URL_HERE"]').forEach(function (el) {
      el.setAttribute("href", cfg.taktTimeCountUrl);
    });

    var card = document.getElementById("liveNameCard");
    if (card) {
      var latinEl = card.querySelector(".live-latin");
      var kanjiEl = card.querySelector(".live-kanji");
      var meaningEl = card.querySelector(".live-meaning");
      var idx = 0;

      setInterval(function () {
        card.classList.add("fading");
        setTimeout(function () {
          idx = (idx + 1) % EXAMPLES.length;
          var item = EXAMPLES[idx];
          latinEl.textContent = item.latin;
          kanjiEl.textContent = item.kanji;
          meaningEl.textContent = lang === "ja" ? item.meaningJa : item.meaningEn;
          card.classList.remove("fading");
        }, 350);
      }, 3600);
    }

    var menuToggle = document.getElementById("menuToggle");
    var mobileNav = document.getElementById("mobileNav");
    if (menuToggle && mobileNav) {
      menuToggle.addEventListener("click", function () {
        var open = mobileNav.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
  });
})();
