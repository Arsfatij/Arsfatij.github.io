(function () {
  const data = window.SITE_DATA;
  if (!data) return;

  const SOCIAL_ICONS = {
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.6" cy="6.4" r="0.9" fill="currentColor" stroke="none"/></svg>`,
    youtube: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><polygon points="10 9.5 15.5 12 10 14.5" fill="currentColor" stroke="none"/></svg>`,
    blog: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22V5.5z"/><line x1="8" y1="8" x2="16" y2="8"/><line x1="8" y1="12" x2="14" y2="12"/></svg>`,
    email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><polyline points="4 6.5 12 13 20 6.5"/></svg>`,
    link: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.07 0l2.12-2.12a5 5 0 0 0-7.07-7.07L10.9 5"/><path d="M14 11a5 5 0 0 0-7.07 0L4.8 13.12a5 5 0 0 0 7.07 7.07L13.1 19"/></svg>`,
  };

  const ARROW_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="8 7 17 7 17 16"/></svg>`;

  let activeCategory = "전체";
  let toastTimer = null;

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2200);
  }

  function renderProfile() {
    const { profile, socials, notice, footer } = data;

    document.title = `${profile.name} — Curated Links`;
    document.getElementById("profile-badge").textContent = profile.badge || "";
    document.getElementById("profile-name").textContent = profile.name || "";
    document.getElementById("profile-handle").textContent = profile.handle || "";
    document.getElementById("profile-bio").textContent = profile.bio || "";

    const avatar = document.getElementById("profile-avatar");
    avatar.src = profile.avatar || "./assets/avatar.svg";
    avatar.alt = `${profile.name || "프로필"} 사진`;

    const socialsEl = document.getElementById("socials");
    const validSocials = (socials || []).filter(
      (item) => (item.url && item.url.trim()) || (item.toast && item.toast.trim())
    );
    socialsEl.innerHTML = validSocials
      .map((item) => {
        const icon = SOCIAL_ICONS[item.type] || SOCIAL_ICONS.link;
        if (item.toast && item.toast.trim()) {
          return `
            <button type="button" class="social-link" data-toast-msg="${escapeHtml(item.toast.trim())}" aria-label="${escapeHtml(item.label || item.type)}" title="${escapeHtml(item.label || item.type)}">
              ${icon}
            </button>
          `;
        }
        const isMail = item.type === "email" || item.url.startsWith("mailto:");
        if (isMail) {
          const email = item.url.replace(/^mailto:/i, "").trim();
          return `
            <button type="button" class="social-link" data-copy-email="${escapeHtml(email)}" aria-label="${escapeHtml(item.label || "이메일 복사")}" title="${escapeHtml(email)} 복사">
              ${icon}
            </button>
          `;
        }
        return `
          <a class="social-link" href="${escapeHtml(item.url)}" aria-label="${escapeHtml(item.label || item.type)}" title="${escapeHtml(item.label || item.type)}" target="_blank" rel="noopener noreferrer">
            ${icon}
          </a>
        `;
      })
      .join("");

    socialsEl.querySelectorAll("[data-toast-msg]").forEach((btn) => {
      btn.addEventListener("click", () => {
        showToast(btn.dataset.toastMsg);
      });
    });

    socialsEl.querySelectorAll("[data-copy-email]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const email = btn.dataset.copyEmail;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(email);
          } else {
            const ta = document.createElement("textarea");
            ta.value = email;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            document.body.removeChild(ta);
          }
          showToast("이메일 주소가 복사되었어요!");
        } catch {
          showToast(email);
        }
      });
    });

    const noticeWrap = document.getElementById("notice-wrap");
    if (notice && notice.enabled && notice.text) {
      noticeWrap.hidden = false;
      const hasUrl = Boolean(notice.url && notice.url.trim());
      const tag = hasUrl ? "a" : "div";
      const linkAttrs = hasUrl
        ? `href="${escapeHtml(notice.url)}" target="_blank" rel="noopener noreferrer"`
        : "";
      noticeWrap.innerHTML = `
        <${tag} class="notice-card" ${linkAttrs}>
          <span class="notice-card__eyebrow">${escapeHtml(notice.eyebrow || "NOTICE")}</span>
          <span class="notice-card__text">${escapeHtml(notice.text)}</span>
        </${tag}>
      `;
    } else {
      noticeWrap.hidden = true;
    }

    document.getElementById("footer-note").textContent = footer?.note || "";
    document.getElementById("footer-copy").textContent = footer?.copyright || "";
  }

  function renderCategories() {
    const container = document.getElementById("category-pills");
    const categories = ["전체", ...(data.categories || [])];

    container.innerHTML = categories
      .map((category) => {
        const isActive = category === activeCategory;
        return `
          <button
            type="button"
            role="tab"
            aria-selected="${isActive}"
            class="filter-pill ${isActive ? "is-active" : ""}"
            data-category="${escapeHtml(category)}"
          >
            ${escapeHtml(category)}
          </button>
        `;
      })
      .join("");

    container.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.category;
        renderCategories();
        renderProducts();
      });
    });
  }

  function renderProducts() {
    const container = document.getElementById("products");
    const emptyState = document.getElementById("empty-state");

    const list = (data.products || []).filter((item) => {
      if (activeCategory === "전체") return true;
      return item.category === activeCategory;
    });

    if (list.length === 0) {
      container.innerHTML = "";
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    container.innerHTML = list
      .map((item, idx) => {
        const delay = `${Math.min(idx * 55, 280)}ms`;
        const tagHtml = item.tag ? `<span class="card-tag">${escapeHtml(item.tag)}</span>` : "";
        const priceHtml = item.price ? `<span class="card-price">${escapeHtml(item.price)}</span>` : `<span></span>`;

        if (item.featured) {
          return `
            <a
              class="card-featured"
              href="${escapeHtml(item.url)}"
              target="_blank"
              rel="noopener noreferrer"
              style="animation-delay: ${delay}"
            >
              <div class="card-featured__media">
                <img src="${escapeHtml(item.image || "./assets/item-1.svg")}" alt="${escapeHtml(item.title)}" loading="lazy" />
                ${tagHtml}
              </div>
              <div class="card-featured__body">
                <div class="card-featured__meta">
                  <span class="card-category">${escapeHtml(item.category || "")}</span>
                </div>
                <h2 class="card-featured__title">${escapeHtml(item.title)}</h2>
                <p class="card-featured__subtitle">${escapeHtml(item.subtitle || "")}</p>
                <div class="card-featured__footer">
                  ${priceHtml}
                  <span class="card-cta">보러가기 ${ARROW_ICON}</span>
                </div>
              </div>
            </a>
          `;
        }

        return `
          <a
            class="card-item"
            href="${escapeHtml(item.url)}"
            target="_blank"
            rel="noopener noreferrer"
            style="animation-delay: ${delay}"
          >
            <div class="card-item__thumb">
              <img src="${escapeHtml(item.image || "./assets/item-2.svg")}" alt="${escapeHtml(item.title)}" loading="lazy" />
            </div>
            <div class="card-item__content">
              <div class="card-item__top">
                <span class="card-category">${escapeHtml(item.category || "")}</span>
                ${tagHtml}
              </div>
              <h2 class="card-item__title">${escapeHtml(item.title)}</h2>
              <p class="card-item__subtitle">${escapeHtml(item.subtitle || "")}</p>
              <div class="card-item__bottom">
                ${priceHtml}
              </div>
            </div>
            <span class="card-item__arrow" aria-hidden="true">${ARROW_ICON}</span>
          </a>
        `;
      })
      .join("");
  }

  function setupShare() {
    const shareBtn = document.getElementById("share-btn");
    shareBtn.addEventListener("click", async () => {
      const shareUrl = window.location.href;
      try {
        if (navigator.share) {
          await navigator.share({
            title: data.profile?.name || document.title,
            text: data.profile?.bio || "",
            url: shareUrl,
          });
          return;
        }
        await navigator.clipboard.writeText(shareUrl);
        showToast("링크가 복사되었어요");
      } catch {
        // 사용자가 공유 창을 닫은 경우 등 무시
      }
    });
  }

  renderProfile();
  renderCategories();
  renderProducts();
  setupShare();
})();
