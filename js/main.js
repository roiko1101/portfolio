(() => {
  "use strict";

  /* ---------- YouTube URL → 動画ID ---------- */
  function youtubeId(url) {
    if (!url) return null;
    const m = url.match(
      /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([\w-]{11})/
    );
    return m ? m[1] : null;
  }

  function escapeHtml(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    })[c]);
  }

  /* ---------- 1枠ぶんのメディアを生成 ---------- */
  function mediaHtml(work, vertical) {
    if (work.type === "youtube") {
      const id = youtubeId(work.src);
      if (id) {
        return `<iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0"
          title="${escapeHtml(work.title)}" loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
      }
    } else if (work.type === "mp4" && work.src) {
      const poster = work.poster ? ` poster="${escapeHtml(work.poster)}"` : "";
      return `<video src="${escapeHtml(work.src)}"${poster} controls playsinline preload="metadata"></video>`;
    }
    // プレースホルダー
    return `<div class="placeholder">
        <div class="placeholder__play" aria-hidden="true"></div>
        <span class="placeholder__ratio">${vertical ? "9:16" : "16:9"}</span>
        <span class="placeholder__hint">${work.type === "youtube" ? "YouTube URL を設定" : "MP4 を設定"}</span>
      </div>`;
  }

  function cardHtml(work, vertical) {
    const tags = (work.tags || []).map((t) => `<li>${escapeHtml(t)}</li>`).join("");
    return `<article class="work-card ${vertical ? "is-vertical" : ""}">
        <div class="work-card__media">${mediaHtml(work, vertical)}</div>
        <div class="work-card__body">
          <h3>${escapeHtml(work.title)}</h3>
          ${work.note ? `<p>${escapeHtml(work.note)}</p>` : ""}
          <ul class="tags">${tags}</ul>
        </div>
      </article>`;
  }

  /* ---------- ギャラリー描画 ---------- */
  const works = window.WORKS || { youtube: [], tiktok: [] };
  document.getElementById("grid-youtube").innerHTML =
    works.youtube.map((w) => cardHtml(w, false)).join("");
  document.getElementById("grid-tiktok").innerHTML =
    works.tiktok.map((w) => cardHtml(w, true)).join("");

  /* ---------- タブ切り替え ---------- */
  const tabs = document.querySelectorAll('[role="tab"]');
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        const active = t === tab;
        t.setAttribute("aria-selected", String(active));
        t.tabIndex = active ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !active;
      });
      // 非表示になったパネルの動画は停止
      document.querySelectorAll(".gallery-panel[hidden] video").forEach((v) => v.pause());
    });
    tab.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const list = [...tabs];
      const i = list.indexOf(tab);
      const next = list[(i + (e.key === "ArrowRight" ? 1 : list.length - 1)) % list.length];
      next.focus();
      next.click();
    });
  });

  /* ---------- 料金タブ ---------- */
  const priceTabs = document.querySelectorAll(".price-switch button");
  priceTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      priceTabs.forEach((b) => b.classList.toggle("is-active", b === btn));
      document.querySelectorAll(".price-group").forEach((g) => {
        g.hidden = g.dataset.group !== btn.dataset.group;
      });
    });
  });

  /* ---------- 問い合わせメール（件名・本文を自動入力） ---------- */
  const email = window.CONTACT_EMAIL || "your-email@example.com";
  function mailto(subject, plan) {
    const body = [
      "（以下をご記入ください）",
      plan ? `ご希望プラン：${plan}` : "ご希望プラン：",
      "動画の種類・尺：",
      "本数 / 頻度：",
      "希望納期：",
      "参考動画URL：",
      "ご予算：",
    ].join("\n");
    return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
  document.querySelectorAll("[data-mailto]").forEach((a) => {
    a.href = mailto(a.dataset.mailto);
  });

  const groupNames = { tiktok: "TikTok / ショート", youtube: "YouTube", tool: "ツール開発" };
  document.querySelectorAll(".price").forEach((card) => {
    const group = card.closest(".price-group").dataset.group;
    const plan = `${groupNames[group]}「${card.querySelector("h3").textContent}」`;
    const a = document.createElement("a");
    a.className = "btn btn--sm price__cta" + (card.classList.contains("price--featured") ? "" : " btn--ghost");
    a.href = mailto(`【ご相談】${plan}`, plan);
    a.textContent = "このプランで相談する";
    card.appendChild(a);
  });

  /* ---------- モバイルナビ ---------- */
  const nav = document.querySelector(".nav");
  const toggle = document.querySelector(".nav__toggle");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll(".nav__links a").forEach((a) =>
    a.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );

  /* ---------- スクロールでヘッダー背景 ---------- */
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- フェードイン ---------- */
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("is-visible");
        io.unobserve(en.target);
      }
    }),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  document.getElementById("year").textContent = new Date().getFullYear();
})();
