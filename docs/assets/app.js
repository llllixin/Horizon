(() => {
  "use strict";

  const CATEGORY_META = {
    "ai-giants": { label: "AI 巨头", className: "cat-ai-giants" },
    "agent-methodology": { label: "Agent 方法论", className: "cat-agent-methodology" },
    "industrial-ai": { label: "工业与企业 AI", className: "cat-industrial-ai" }
  };

  const STORAGE_KEYS = {
    theme: "horizon_reader_theme",
    bookmarks: "horizon_reader_bookmarks"
  };

  const state = {
    archive: { generated_at: "", issues: [] },
    currentDate: "",
    category: "all",
    query: "",
    searchAllIssues: false,
    minScore: 6.0,
    expandAll: false,
    bookmarks: loadBookmarks()
  };

  const el = {
    progress: document.getElementById("readingProgress"),
    brandReset: document.getElementById("brandReset"),
    issueStamp: document.getElementById("issueStamp"),
    issueStats: document.getElementById("issueStats"),
    searchInput: document.getElementById("searchInput"),
    searchScopeBtn: document.getElementById("searchScopeBtn"),
    expandAllBtn: document.getElementById("expandAllBtn"),
    expandAllLabel: document.getElementById("expandAllLabel"),
    themeToggle: document.getElementById("themeToggle"),
    categoryTabs: document.getElementById("categoryTabs"),
    issueSelect: document.getElementById("issueSelect"),
    leadSpotlight: document.getElementById("leadSpotlight"),
    readingStream: document.getElementById("readingStream"),
    tocList: document.getElementById("tocList"),
    tocCount: document.getElementById("tocCount"),
    minScoreRange: document.getElementById("minScoreRange"),
    minScoreValue: document.getElementById("minScoreValue"),
    archiveList: document.getElementById("archiveList"),
    archiveCount: document.getElementById("archiveCount"),
    footerBuildInfo: document.getElementById("footerBuildInfo")
  };

  function loadBookmarks() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.bookmarks);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveBookmarks() {
    try {
      localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(state.bookmarks));
    } catch {
      // Ignore storage quota errors
    }
  }

  function isBookmarked(itemId) {
    return state.bookmarks.some((b) => b.id === itemId);
  }

  function toggleBookmark(item, issueDate) {
    const idx = state.bookmarks.findIndex((b) => b.id === item.id);
    if (idx >= 0) {
      state.bookmarks.splice(idx, 1);
    } else {
      state.bookmarks.unshift({ ...item, issueDate });
    }
    saveBookmarks();
    renderAll();
  }

  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    const preferred =
      saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", preferred);
  }

  function toggleTheme() {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(STORAGE_KEYS.theme, next);
  }

  function escapeHtml(text) {
    return String(text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderRichMarkdown(text) {
    const lines = String(text || "").split("\n");
    let html = "";
    let inList = false;

    const formatInline = (line) => {
      return escapeHtml(line)
        .replace(/`([^`]+)`/g, "<code>$1</code>")
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
        .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    };

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) {
        if (inList) {
          html += "</ul>";
          inList = false;
        }
        continue;
      }

      if (line.startsWith("- ") || line.startsWith("* ")) {
        if (!inList) {
          html += "<ul>";
          inList = true;
        }
        html += `<li>${formatInline(line.slice(2))}</li>`;
      } else if (line.startsWith("> ")) {
        if (inList) {
          html += "</ul>";
          inList = false;
        }
        html += `<blockquote>${formatInline(line.slice(2))}</blockquote>`;
      } else {
        if (inList) {
          html += "</ul>";
          inList = false;
        }
        html += `<p>${formatInline(line)}</p>`;
      }
    }

    if (inList) html += "</ul>";
    return html;
  }

  function getCurrentIssue() {
    return (
      state.archive.issues.find((i) => i.date === state.currentDate) ||
      state.archive.issues[0] ||
      null
    );
  }

  function getCategoryInfo(catId) {
    return (
      CATEGORY_META[catId] || {
        label: catId || "综合",
        className: "cat-agent-methodology"
      }
    );
  }

  function getFilteredItems() {
    const q = state.query.trim().toLowerCase();
    let pool = [];

    if (state.category === "bookmarks") {
      pool = state.bookmarks.map((item) => ({ ...item }));
    } else if (q && state.searchAllIssues) {
      for (const issue of state.archive.issues) {
        for (const item of issue.items) {
          pool.push({ ...item, issueDate: issue.date });
        }
      }
    } else {
      const issue = getCurrentIssue();
      if (issue) {
        pool = issue.items.map((item) => ({ ...item, issueDate: issue.date }));
      }
    }

    return pool.filter((item) => {
      if (state.category !== "all" && state.category !== "bookmarks" && item.category !== state.category) {
        return false;
      }
      if (state.category !== "bookmarks" && typeof item.score === "number" && item.score < state.minScore) {
        return false;
      }
      if (!q) return true;

      const haystack = [
        item.title,
        item.summary,
        item.source,
        ...(item.sections || []).map((s) => `${s.heading} ${s.content}`)
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }

  function updateCounts() {
    const issue = getCurrentIssue();
    const items = issue ? issue.items : [];
    const byCat = { "ai-giants": 0, "agent-methodology": 0, "industrial-ai": 0 };

    for (const item of items) {
      if (byCat[item.category] !== undefined) byCat[item.category] += 1;
    }

    document.getElementById("count-all").textContent = String(items.length);
    document.getElementById("count-ai-giants").textContent = String(byCat["ai-giants"]);
    document.getElementById("count-agent-methodology").textContent = String(byCat["agent-methodology"]);
    document.getElementById("count-industrial-ai").textContent = String(byCat["industrial-ai"]);
    document.getElementById("count-bookmarks").textContent = String(state.bookmarks.length);
  }

  function renderMasthead() {
    const issue = getCurrentIssue();
    if (!issue) {
      el.issueStamp.textContent = "暂无期号";
      el.issueStats.textContent = "";
      return;
    }
    el.issueStamp.textContent = `${issue.date} 期`;
    const processed = issue.processed_count ? `初筛 ${issue.processed_count} 条 · ` : "";
    el.issueStats.textContent = `${processed}精选 ${issue.items.length} 条`;

    if (state.archive.generated_at) {
      el.footerBuildInfo.textContent = `最近构建：${state.archive.generated_at}`;
    }
  }

  function renderArchiveControls() {
    el.issueSelect.innerHTML = state.archive.issues
      .map(
        (issue) =>
          `<option value="${escapeHtml(issue.date)}" ${
            issue.date === state.currentDate ? "selected" : ""
          }>${escapeHtml(issue.date)} (${issue.items.length} 条)</option>`
      )
      .join("");

    el.archiveCount.textContent = `${state.archive.issues.length} 期`;
    el.archiveList.innerHTML = state.archive.issues
      .map(
        (issue) => `
        <li>
          <button type="button" class="archive-btn ${
            issue.date === state.currentDate ? "active" : ""
          }" data-issue-date="${escapeHtml(issue.date)}">
            <span class="archive-date">${escapeHtml(issue.date)}</span>
            <span class="archive-count">${issue.items.length} 篇</span>
          </button>
        </li>`
      )
      .join("");
  }

  function renderLead(item) {
    if (!item) {
      el.leadSpotlight.innerHTML = "";
      return;
    }

    const cat = getCategoryInfo(item.category);
    const saved = isBookmarked(item.id);
    const sections = item.sections || [];
    const scoreText = typeof item.score === "number" ? item.score.toFixed(1) : "—";
    const subBlocksHtml = sections
      .map(
        (sec) => `<div class="lead-subblock">
                   <strong>${escapeHtml(sec.heading)}</strong>
                   <div class="detail-body">${renderRichMarkdown(sec.content)}</div>
                 </div>`
      )
      .join("");

    el.leadSpotlight.innerHTML = `
      <article class="lead-card" id="story-${escapeHtml(item.id)}">
        <div class="lead-left">
          <div class="lead-kicker">
            <span class="lead-badge">本期头条</span>
            <span class="cat-pill ${cat.className}">${escapeHtml(cat.label)}</span>
            <span class="score-pill">${scoreText} / 10</span>
          </div>
          <h1 class="lead-title">
            ${
              item.url
                ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.title)}</a>`
                : escapeHtml(item.title)
            }
          </h1>
          <div class="story-meta">
            <span class="story-source">来源：${escapeHtml(item.source || "Horizon 聚合")}</span>
            <span class="story-date-tag">${escapeHtml(item.issueDate)}</span>
          </div>
          <div class="story-actions">
            ${
              item.url
                ? `<a class="text-action" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">阅读原文</a>`
                : ""
            }
            <button type="button" class="text-action secondary ${saved ? "is-saved" : ""}" data-bookmark-id="${escapeHtml(item.id)}">
              ${saved ? "已收藏" : "收藏此条"}
            </button>
          </div>
        </div>
        <div class="lead-right">
          <p class="lead-summary">${escapeHtml(item.summary)}</p>
          ${subBlocksHtml}
        </div>
      </article>
    `;
  }

  function renderStream(items, leadId) {
    const remaining = leadId ? items.filter((item) => item.id !== leadId) : items;

    let heading = "本期精选";
    if (state.category === "bookmarks") heading = "个人收藏夹";
    else if (state.query.trim()) {
      heading = state.searchAllIssues ? `跨期检索：${state.query.trim()}` : `本期检索：${state.query.trim()}`;
    } else if (state.category !== "all") {
      heading = getCategoryInfo(state.category).label;
    }

    if (items.length === 0) {
      el.readingStream.innerHTML = `
        <div class="empty-state">
          <h3>没有找到符合条件的条目</h3>
          <p>${
            state.category === "bookmarks"
              ? "点击任意条目下方的「收藏」，即可把值得反复查阅的 Agent 方法论或案例留在这里。"
              : "试试调低右侧的评分门槛，或清空搜索关键词。"
          }</p>
          <button type="button" class="reset-btn" id="resetFiltersBtn">重置筛选条件</button>
        </div>
      `;
      el.tocList.innerHTML = "";
      el.tocCount.textContent = "0 篇";
      return;
    }

    const listHtml = remaining
      .map((item) => {
        const cat = getCategoryInfo(item.category);
        const saved = isBookmarked(item.id);
        const hasDetails = item.sections && item.sections.length > 0;
        const scoreVal = typeof item.score === "number" ? item.score : 0;
        const scorePct = Math.max(0, Math.min(100, scoreVal * 10));

        const sectionsHtml = (item.sections || [])
          .map(
            (sec) => `
            <div class="detail-section">
              <h4 class="detail-heading">${escapeHtml(sec.heading)}</h4>
              <div class="detail-body">${renderRichMarkdown(sec.content)}</div>
            </div>`
          )
          .join("");

        return `
          <article class="story-entry" id="story-${escapeHtml(item.id)}">
            <div class="story-meta">
              <span class="cat-pill ${cat.className}">${escapeHtml(cat.label)}</span>
              <span class="score-pill" title="AI 综合评分">
                <span>${scoreVal ? scoreVal.toFixed(1) : "—"}</span>
                <span class="score-bar"><span class="score-bar-fill" style="width:${scorePct}%"></span></span>
              </span>
              <span class="story-source">${escapeHtml(item.source || "多源聚合")}</span>
              ${
                state.searchAllIssues || state.category === "bookmarks"
                  ? `<span class="story-date-tag">${escapeHtml(item.issueDate)}</span>`
                  : ""
              }
            </div>

            <h3 class="story-title">
              ${
                item.url
                  ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.title)}</a>`
                  : escapeHtml(item.title)
              }
            </h3>

            <p class="story-summary">${escapeHtml(item.summary)}</p>

            ${
              hasDetails
                ? `<div class="story-details" data-details-for="${escapeHtml(item.id)}" ${
                    state.expandAll ? "" : "hidden"
                  }>${sectionsHtml}</div>`
                : ""
            }

            <div class="story-actions">
              ${
                hasDetails
                  ? `<button type="button" class="text-action" data-toggle-details="${escapeHtml(item.id)}">
                       ${state.expandAll ? "收起深度拆解" : "展开深度拆解"}
                     </button>`
                  : ""
              }
              ${
                item.url
                  ? `<a class="text-action secondary" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">原文链接</a>`
                  : ""
              }
              <button type="button" class="text-action secondary ${saved ? "is-saved" : ""}" data-bookmark-id="${escapeHtml(item.id)}">
                ${saved ? "已收藏" : "收藏"}
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    el.readingStream.innerHTML = `
      <div class="stream-header">
        <h2 class="stream-heading">${escapeHtml(heading)}</h2>
        <span class="stream-sub">共 ${items.length} 条</span>
      </div>
      ${listHtml || '<p class="stream-sub" style="padding:18px 0;">本期该筛选条件下仅包含上方头条 1 篇。</p>'}
    `;

    el.tocCount.textContent = `${items.length} 篇`;
    el.tocList.innerHTML = items
      .map(
        (item) => `
        <li class="toc-item">
          <a href="#story-${escapeHtml(item.id)}">
            <span class="toc-score">${typeof item.score === "number" ? item.score.toFixed(1) : "—"}</span>
            <span>${escapeHtml(item.title)}</span>
          </a>
        </li>`
      )
      .join("");
  }

  function renderAll() {
    updateCounts();
    renderMasthead();
    renderArchiveControls();

    const filtered = getFilteredItems();
    const shouldShowLead =
      state.category === "all" && !state.query.trim() && filtered.length > 0;

    let leadItem = null;
    if (shouldShowLead) {
      leadItem = [...filtered].sort((a, b) => (b.score || 0) - (a.score || 0))[0];
    }

    renderLead(leadItem);
    renderStream(filtered, leadItem ? leadItem.id : null);

    // Sync active tab UI
    el.categoryTabs.querySelectorAll(".tab-btn").forEach((btn) => {
      const active = btn.dataset.category === state.category;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    el.expandAllLabel.textContent = state.expandAll ? "收起全部" : "展开全部";
    el.minScoreValue.textContent = `≥ ${state.minScore.toFixed(1)}`;
    el.searchScopeBtn.textContent = state.searchAllIssues ? "全部往期" : "本期";
    el.searchScopeBtn.classList.toggle("is-global", state.searchAllIssues);
  }

  function findItemById(itemId) {
    for (const issue of state.archive.issues) {
      const found = issue.items.find((it) => it.id === itemId);
      if (found) return { item: found, issueDate: issue.date };
    }
    const saved = state.bookmarks.find((it) => it.id === itemId);
    if (saved) return { item: saved, issueDate: saved.issueDate || "" };
    return null;
  }

  function bindEvents() {
    el.themeToggle.addEventListener("click", toggleTheme);

    el.brandReset.addEventListener("click", (e) => {
      e.preventDefault();
      state.category = "all";
      state.query = "";
      state.minScore = 6.0;
      el.searchInput.value = "";
      el.minScoreRange.value = "6.0";
      if (state.archive.issues[0]) state.currentDate = state.archive.issues[0].date;
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    el.categoryTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-btn");
      if (!btn) return;
      state.category = btn.dataset.category;
      renderAll();
    });

    el.issueSelect.addEventListener("change", (e) => {
      state.currentDate = e.target.value;
      if (state.category === "bookmarks") state.category = "all";
      renderAll();
    });

    el.archiveList.addEventListener("click", (e) => {
      const btn = e.target.closest(".archive-btn");
      if (!btn) return;
      state.currentDate = btn.dataset.issueDate;
      if (state.category === "bookmarks") state.category = "all";
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    el.searchInput.addEventListener("input", (e) => {
      state.query = e.target.value;
      renderAll();
    });

    el.searchScopeBtn.addEventListener("click", () => {
      state.searchAllIssues = !state.searchAllIssues;
      renderAll();
    });

    el.minScoreRange.addEventListener("input", (e) => {
      state.minScore = parseFloat(e.target.value);
      renderAll();
    });

    el.expandAllBtn.addEventListener("click", () => {
      state.expandAll = !state.expandAll;
      renderAll();
    });

    document.addEventListener("click", (e) => {
      const toggleBtn = e.target.closest("[data-toggle-details]");
      if (toggleBtn) {
        const id = toggleBtn.dataset.toggleDetails;
        const box = document.querySelector(`[data-details-for="${CSS.escape(id)}"]`);
        if (box) {
          const willOpen = box.hidden;
          box.hidden = !willOpen;
          toggleBtn.textContent = willOpen ? "收起深度拆解" : "展开深度拆解";
        }
        return;
      }

      const bmBtn = e.target.closest("[data-bookmark-id]");
      if (bmBtn) {
        const found = findItemById(bmBtn.dataset.bookmarkId);
        if (found) toggleBookmark(found.item, found.issueDate);
        return;
      }

      if (e.target.id === "resetFiltersBtn") {
        state.category = "all";
        state.query = "";
        state.minScore = 5.0;
        el.searchInput.value = "";
        el.minScoreRange.value = "5.0";
        renderAll();
      }
    });

    document.addEventListener("keydown", (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
        if (e.key === "Escape") document.activeElement.blur();
        return;
      }
      if (e.key === "/") {
        e.preventDefault();
        el.searchInput.focus();
      } else if (e.key === "d" || e.key === "D") {
        toggleTheme();
      }
    });

    window.addEventListener(
      "scroll",
      () => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
        el.progress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
      },
      { passive: true }
    );
  }

  async function bootstrap() {
    initTheme();
    bindEvents();

    // 1) Prefer embedded offline-safe bundle (works via file:// and static hosting)
    if (window.__HORIZON_ARCHIVE__ && Array.isArray(window.__HORIZON_ARCHIVE__.issues)) {
      state.archive = window.__HORIZON_ARCHIVE__;
      if (state.archive.issues[0]) state.currentDate = state.archive.issues[0].date;
      renderAll();
    }

    // 2) When served over HTTP(S), try fetching fresh manifest.json
    if (window.location.protocol.startsWith("http")) {
      try {
        const res = await fetch(`./data/manifest.json?v=${Date.now()}`);
        if (res.ok) {
          const remote = await res.json();
          if (remote && Array.isArray(remote.issues) && remote.issues.length > 0) {
            state.archive = remote;
            if (!state.currentDate || !remote.issues.some((i) => i.date === state.currentDate)) {
              state.currentDate = remote.issues[0].date;
            }
            renderAll();
          }
        }
      } catch {
        // Fallback silently to bundle
      }
    }
  }

  bootstrap();
})();
