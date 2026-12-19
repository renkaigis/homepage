(() => {
  const data = Array.isArray(window.JOURNAL_METRICS_DATA) ? window.JOURNAL_METRICS_DATA : [];
  const meta = window.JOURNAL_METRICS_META || {};

  const els = {
    tbody: document.getElementById("jm-tbody"),
    search: document.getElementById("filter-search"),
    searchClear: document.getElementById("filter-search-clear"),
    subject: document.getElementById("filter-subject"),
    cas: document.getElementById("filter-cas"),
    xinrui: document.getElementById("filter-xinrui"),
    oa: document.getElementById("filter-oa"),
    index: document.getElementById("filter-index"),
    sort: document.getElementById("filter-sort"),
    reset: document.getElementById("filter-reset"),
    exportCsv: document.getElementById("jm-export-csv"),
    summary: document.getElementById("filter-summary"),
    activeChips: document.getElementById("jm-active-chips"),
    kpiTotal: document.getElementById("kpi-total"),
    kpiCasTop: document.getElementById("kpi-cas-top"),
    kpiCoreIndex: document.getElementById("kpi-core-index"),
    kpiOa: document.getElementById("kpi-oa"),
    updatedLabel: document.getElementById("jm-updated-label"),
    jumpNature: document.getElementById("jm-jump-nature"),
    popover: document.getElementById("jm-popover"),
    popoverContent: document.getElementById("jm-popover-content"),
    popoverBackdrop: document.getElementById("jm-popover-backdrop"),
    presetButtons: Array.from(document.querySelectorAll("[data-preset]")),
    sortButtons: Array.from(document.querySelectorAll(".jm-sort-btn")),
  };

  if (!els.tbody || !data.length) return;

  if (els.updatedLabel && meta.updatedLabel) {
    els.updatedLabel.textContent = meta.updatedLabel;
  }

  const state = {
    query: "",
    subject: "all",
    cas: "all",
    xinrui: "all",
    oa: "all",
    index: "all",
    onlyNature: false,
    sort: "if25-desc",
  };

  let currentFiltered = data.slice();
  const dataById = new Map(data.map((item) => [String(item.id), item]));
  const indexCodes = new Set(data.flatMap(getItemIndexes));
  const shortCodes = new Set(data.flatMap((item) => item.aliases || []).filter((alias) => /^[A-Z]{2,3}$/.test(alias)));
  let activeJournalId = null;
  let activeTriggerEl = null;
  let repositionRaf = 0;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatIf(val) {
    return typeof val === "number" && !Number.isNaN(val) ? val.toFixed(1) : "—";
  }

  function getDelta(item) {
    if (typeof item.if25 !== "number") return null;
    if (typeof item.if24 !== "number") return { type: "new", text: "New", value: Infinity };
    const diff = Number((item.if25 - item.if24).toFixed(1));
    if (diff > 0) return { type: "up", text: `+${diff.toFixed(1)}`, value: diff };
    if (diff < 0) return { type: "down", text: `${diff.toFixed(1)}`, value: diff };
    return { type: "flat", text: "0.0", value: 0 };
  }

  function populateSubjects() {
    const counts = new Map();
    data.forEach((item) => {
      counts.set(item.subject, (counts.get(item.subject) || 0) + 1);
    });
    const sorted = Array.from(counts.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "zh-Hans"));
    sorted.forEach(([subject, count]) => {
      const opt = document.createElement("option");
      opt.value = subject;
      opt.textContent = `${subject} (${count})`;
      els.subject.appendChild(opt);
    });
  }

  function matchesTier(rawValue, filterValue) {
    if (filterValue === "all") return true;
    const text = (rawValue || "").trim();
    const isTop = text.includes("Top");
    switch (filterValue) {
      case "1-all":
        return text.startsWith("1 区");
      case "1-top":
        return text.startsWith("1 区") && isTop;
      case "2-all":
        return text.startsWith("2 区");
      case "2-top":
        return text.startsWith("2 区") && isTop;
      case "3-all":
        return text.startsWith("3 区");
      case "4-all":
        return text.startsWith("4 区");
      case "top":
        return isTop;
      case "none":
        return text === "暂无" || text === "";
      default:
        return true;
    }
  }

  function matchesOa(item, filterValue) {
    if (filterValue === "all") return true;
    const val = (item.oa || "").trim();
    if (filterValue === "hybrid") return val === "Hybrid";
    if (filterValue === "oa") return val === "OA";
    if (filterValue === "unspecified") return val === "";
    return true;
  }

  function getItemIndexes(item) {
    if (Array.isArray(item.indexes)) return item.indexes;
    if (typeof item.index === "string" && item.index.trim()) {
      return item.index.split("/").map((s) => s.trim()).filter(Boolean);
    }
    return [];
  }

  function matchesIndex(item, filterValue) {
    if (filterValue === "all") return true;
    const list = getItemIndexes(item);
    if (filterValue === "scie") return list.includes("SCIE");
    if (filterValue === "ssci") return list.includes("SSCI");
    if (filterValue === "both") return list.includes("SCIE") && list.includes("SSCI");
    if (filterValue === "ei") return list.includes("EI");
    if (filterValue === "esci") return list.includes("ESCI");
    if (filterValue === "no-esci") return !list.includes("ESCI");
    return true;
  }

  function matchesQuery(item, rawQuery) {
    const q = rawQuery.trim().toLowerCase();
    if (!q) return true;
    // Match initials like WR without also returning WRR.
    const code = q.toUpperCase();
    if (shortCodes.has(code) && !indexCodes.has(code)) return item.aliases?.includes(code);
    const tokens = q.split(/\s+/).filter(Boolean);
    const indexes = getItemIndexes(item);
    const haystack = [
      item.name,
      item.subject,
      item.cas,
      item.xinrui,
      item.oa,
      item.oaNote || "",
      ...indexes,
      item.group === "nature" ? "nature 子刊" : "",
      ...(Array.isArray(item.aliases) ? item.aliases : []),
    ]
      .join(" ")
      .toLowerCase();
    // SCIE must match the index, not the first letters of "Science".
    return tokens.every((tok) => {
      const index = tok.toUpperCase();
      return indexCodes.has(index) ? indexes.includes(index) : haystack.includes(tok);
    });
  }

  function compareItems(a, b, sortKey) {
    const numOrNeg = (v) => (typeof v === "number" ? v : -1);
    const numOrPos = (v) => (typeof v === "number" ? v : 9999);
    switch (sortKey) {
      case "if25-asc":
        return numOrPos(a.if25) - numOrPos(b.if25) || a.name.localeCompare(b.name, "en");
      case "if24-desc":
        return numOrNeg(b.if24) - numOrNeg(a.if24) || numOrNeg(b.if25) - numOrNeg(a.if25);
      case "if24-asc":
        return numOrPos(a.if24) - numOrPos(b.if24) || numOrPos(a.if25) - numOrPos(b.if25);
      case "delta-desc": {
        const da = typeof a.if25 === "number" && typeof a.if24 === "number" ? a.if25 - a.if24 : -999;
        const db = typeof b.if25 === "number" && typeof b.if24 === "number" ? b.if25 - b.if24 : -999;
        return db - da || numOrNeg(b.if25) - numOrNeg(a.if25);
      }
      case "name-asc":
        return a.name.localeCompare(b.name, "en");
      case "name-desc":
        return b.name.localeCompare(a.name, "en");
      case "if25-desc":
      default:
        return numOrNeg(b.if25) - numOrNeg(a.if25) || a.id - b.id;
    }
  }

  function renderTierCell(raw) {
    const val = (raw || "").trim();
    if (!val || val === "暂无") {
      return `<span class="tier-none">${escapeHtml(val || "暂无")}</span>`;
    }
    const isTop = val.includes("Top");
    const tierBase = val.replace(/\s*Top/i, "").trim();
    const tierCls = tierBase.startsWith("1")
      ? "tier-1"
      : tierBase.startsWith("2")
        ? "tier-2"
        : tierBase.startsWith("3")
          ? "tier-3"
          : "tier-4";
    return `<span class="${tierCls}">${escapeHtml(tierBase)}</span>${isTop ? ' <strong class="journal-top" lang="en">Top</strong>' : ""}`;
  }

  function renderOaCell(item) {
    if (!item.oa) {
      return "";
    }
    if (item.oa === "OA") {
      const noteHtml = item.oaNote
        ? `<small class="oa-note">（${escapeHtml(item.oaNote)}）</small>`
        : "";
      return `<span class="journal-oa" lang="en">OA</span>${noteHtml}`;
    }
    if (item.oa === "Hybrid") {
      return '<span class="journal-hybrid" lang="en">Hybrid</span>';
    }
    return escapeHtml(item.oa);
  }

  function renderIndexCell(item) {
    const list = getItemIndexes(item);
    if (!list.length) return "";
    const badges = list.map((db) => {
      if (db === "ESCI") {
        return '<span class="journal-index index-esci" lang="en"><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i>ESCI</span>';
      }
      if (db === "SSCI") {
        return '<span class="journal-index index-ssci" lang="en">SSCI</span>';
      }
      if (db === "EI") {
        return '<span class="journal-index index-ei" lang="en">EI</span>';
      }
      return `<span class="journal-index index-scie" lang="en">${escapeHtml(db)}</span>`;
    });
    return `<span class="jm-index-group">${badges.join("")}</span>`;
  }

  function getIfHistory(item) {
    const map = new Map();
    const curYear = String(meta.ifCurrentYear || "2025");
    const prevYear = String(meta.ifPreviousYear || "2024");
    if (item.ifHistory && typeof item.ifHistory === "object") {
      Object.entries(item.ifHistory).forEach(([yr, val]) => {
        map.set(String(yr), typeof val === "number" && !Number.isNaN(val) ? val : null);
      });
    }
    if (!map.has(curYear) && "if25" in item) {
      map.set(curYear, typeof item.if25 === "number" && !Number.isNaN(item.if25) ? item.if25 : null);
    }
    if (!map.has(prevYear) && "if24" in item) {
      map.set(prevYear, typeof item.if24 === "number" && !Number.isNaN(item.if24) ? item.if24 : null);
    }
    return Array.from(map.entries())
      .map(([year, value]) => ({ year, value }))
      .sort((a, b) => Number(b.year) - Number(a.year));
  }

  function getRankingHistory(item, historyKey, fallbackYear, fallbackValue) {
    const map = new Map();
    if (item[historyKey] && typeof item[historyKey] === "object") {
      Object.entries(item[historyKey]).forEach(([yr, val]) => {
        map.set(String(yr), (val || "").trim());
      });
    }
    const yr = String(fallbackYear);
    if (!map.has(yr)) {
      map.set(yr, (fallbackValue || "").trim());
    }
    return Array.from(map.entries())
      .map(([year, value]) => ({ year, value }))
      .sort((a, b) => Number(b.year) - Number(a.year));
  }

  function renderRow(item, rowNumber, isAlt, showNatureTag) {
    const delta = getDelta(item);
    const deltaHtml = delta
      ? `<span class="jm-if-delta is-${delta.type}" title="较 2024 年 IF 变化">${escapeHtml(delta.text)}</span>`
      : "";
    const natureTag = showNatureTag && item.group === "nature"
      ? '<span class="jm-nature-tag" lang="en">Nature</span>'
      : "";
    const isSelected = activeJournalId === String(item.id);

    return `
      <tr class="jm-data-row${isAlt ? " is-alt-row" : ""}${isSelected ? " is-selected-row" : ""}" data-row-id="${item.id}">
        <td class="jm-col-num">${rowNumber}</td>
        <th scope="row" lang="en">
          <span class="jm-journal-title-wrap">
            <button type="button" class="jm-journal-trigger" data-journal-id="${item.id}" aria-haspopup="dialog" aria-expanded="${isSelected ? "true" : "false"}" title="点击查看 ${escapeHtml(item.name)} 历年指标卡片">
              <span class="jm-journal-name">${escapeHtml(item.name)}</span>
              <i class="fa-solid fa-chart-simple jm-journal-cue" aria-hidden="true"></i>
            </button>
            ${natureTag}
          </span>
        </th>
        <td class="jm-col-subject">${escapeHtml(item.subject)}</td>
        <td class="jm-if-current"><span class="jm-if-main">${formatIf(item.if25)}</span><span class="jm-if-change">${deltaHtml}</span></td>
        <td class="jm-tier-cell">${renderTierCell(item.cas)}</td>
        <td class="jm-tier-cell">${renderTierCell(item.xinrui)}</td>
        <td class="jm-oa-cell">${renderOaCell(item)}</td>
        <td>${renderIndexCell(item)}</td>
      </tr>
    `;
  }

  function isFilteredState() {
    return (
      state.query.trim() !== "" ||
      state.subject !== "all" ||
      state.cas !== "all" ||
      state.xinrui !== "all" ||
      state.oa !== "all" ||
      state.index !== "all" ||
      state.onlyNature ||
      state.sort !== "if25-desc"
    );
  }

  function updateKpis(filtered) {
    const totalAll = data.length;
    const isSubset = filtered.length !== totalAll;
    const casTopCount = filtered.filter((d) => d.cas.startsWith("1 区") && d.cas.includes("Top")).length;
    const coreCount = filtered.filter((d) => {
      const idx = getItemIndexes(d);
      return idx.includes("SCIE") || idx.includes("SSCI");
    }).length;
    const oaCount = filtered.filter((d) => d.oa === "OA").length;

    if (els.kpiTotal) {
      els.kpiTotal.innerHTML = isSubset
        ? `${filtered.length}<small>/ ${totalAll}</small>`
        : `${totalAll}<small>本</small>`;
    }
    if (els.kpiCasTop) {
      els.kpiCasTop.innerHTML = `${casTopCount}<small>本</small>`;
    }
    if (els.kpiCoreIndex) {
      els.kpiCoreIndex.innerHTML = `${coreCount}<small>本</small>`;
    }
    if (els.kpiOa) {
      els.kpiOa.innerHTML = `${oaCount}<small>本</small>`;
    }
  }

  function syncFieldHighlights() {
    const pairs = [
      [els.subject, state.subject !== "all"],
      [els.cas, state.cas !== "all"],
      [els.xinrui, state.xinrui !== "all"],
      [els.oa, state.oa !== "all"],
      [els.index, state.index !== "all"],
      [els.sort, state.sort !== "if25-desc"],
    ];
    pairs.forEach(([el, active]) => {
      if (el && el.closest(".jm-field")) {
        el.closest(".jm-field").classList.toggle("is-active", active);
      }
    });
  }

  function syncPresetButtons() {
    els.presetButtons.forEach((btn) => {
      const preset = btn.dataset.preset;
      let active = false;
      if (preset === "cas-1-top") active = state.cas === "1-top";
      else if (preset === "xinrui-1-top") active = state.xinrui === "1-top";
      else if (preset === "no-esci") active = state.index === "no-esci";
      else if (preset === "ei") active = state.index === "ei";
      else if (preset === "hybrid") active = state.oa === "hybrid";
      else if (preset === "oa") active = state.oa === "oa";
      else if (preset === "nature") active = state.onlyNature;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function handleSortCol(col) {
    if (col === "if25") {
      state.sort = state.sort === "if25-desc" ? "if25-asc" : "if25-desc";
    } else if (col === "if24") {
      state.sort = state.sort === "if24-desc" ? "if24-asc" : "if24-desc";
    } else if (col === "name") {
      state.sort = state.sort === "name-asc" ? "name-desc" : "name-asc";
    }
    els.sort.value = state.sort;
    render();
  }

  function syncSortHeaders() {
    document.querySelectorAll(".jm-sort-btn").forEach((btn) => {
      const col = btn.dataset.sortCol;
      const icon = btn.querySelector(".jm-sort-icon");
      let active = false;
      let dir = "";
      if (col === "if25" && (state.sort === "if25-desc" || state.sort === "if25-asc")) {
        active = true;
        dir = state.sort === "if25-desc" ? "desc" : "asc";
      } else if (col === "if24" && (state.sort === "if24-desc" || state.sort === "if24-asc")) {
        active = true;
        dir = state.sort === "if24-desc" ? "desc" : "asc";
      } else if (col === "name" && (state.sort === "name-asc" || state.sort === "name-desc")) {
        active = true;
        dir = state.sort === "name-asc" ? "asc" : "desc";
      }
      btn.dataset.active = active ? "true" : "false";
      const th = btn.closest("th");
      if (active) th.setAttribute("aria-sort", dir === "asc" ? "ascending" : "descending");
      else th.removeAttribute("aria-sort");
      if (icon) {
        icon.className = "jm-sort-icon fa-solid " + (
          !active ? "fa-sort" : dir === "asc" ? "fa-sort-up" : "fa-sort-down"
        );
      }
    });
  }

  function renderActiveChips() {
    const chips = [];
    const getOptionLabel = (selectEl) =>
      selectEl && selectEl.selectedOptions[0] ? selectEl.selectedOptions[0].textContent.replace(/\s*\(\d+\)$/, "") : "";

    if (state.query.trim()) {
      chips.push({ key: "query", label: `搜索：${state.query.trim()}` });
    }
    if (state.subject !== "all") {
      chips.push({ key: "subject", label: `学科：${getOptionLabel(els.subject)}` });
    }
    if (state.cas !== "all") {
      chips.push({ key: "cas", label: `中科院：${getOptionLabel(els.cas)}` });
    }
    if (state.xinrui !== "all") {
      chips.push({ key: "xinrui", label: `新锐：${getOptionLabel(els.xinrui)}` });
    }
    if (state.oa !== "all") {
      chips.push({ key: "oa", label: `OA：${getOptionLabel(els.oa)}` });
    }
    if (state.index !== "all") {
      chips.push({ key: "index", label: `收录：${getOptionLabel(els.index)}` });
    }
    if (state.onlyNature) {
      chips.push({ key: "nature", label: "仅看 Nature 子刊" });
    }

    if (!chips.length) {
      els.activeChips.hidden = true;
      els.activeChips.innerHTML = "";
      return;
    }

    els.activeChips.hidden = false;
    els.activeChips.innerHTML = chips
      .map(
        (c) => `
        <span class="jm-chip">
          <span>${escapeHtml(c.label)}</span>
          <button type="button" data-clear-chip="${c.key}" aria-label="移除筛选 ${escapeHtml(c.label)}">
            <i class="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>
        </span>`
      )
      .join("");
  }

  function render() {
    const filtered = data.filter((item) => {
      if (state.onlyNature && item.group !== "nature") return false;
      if (state.subject !== "all" && item.subject !== state.subject) return false;
      if (!matchesTier(item.cas, state.cas)) return false;
      if (!matchesTier(item.xinrui, state.xinrui)) return false;
      if (!matchesOa(item, state.oa)) return false;
      if (!matchesIndex(item, state.index)) return false;
      if (!matchesQuery(item, state.query)) return false;
      return true;
    });

    currentFiltered = filtered.slice();
    updateKpis(filtered);
    syncFieldHighlights();
    syncPresetButtons();
    syncSortHeaders();
    renderActiveChips();

    if (els.searchClear) {
      els.searchClear.hidden = state.query.length === 0;
    }
    if (els.reset) {
      els.reset.disabled = !isFilteredState();
    }
    if (els.exportCsv) {
      els.exportCsv.disabled = filtered.length === 0;
    }
    if (els.summary) {
      els.summary.innerHTML =
        filtered.length === data.length
          ? `共 <strong>${data.length}</strong> 本期刊`
          : `已筛选 <strong>${filtered.length}</strong> / ${data.length} 本`;
    }

    if (!filtered.length) {
      closePopover();
      if (els.jumpNature) els.jumpNature.hidden = true;
      els.tbody.innerHTML = `
        <tr>
          <td colspan="8" class="jm-empty-cell">
            <div class="jm-empty-content">
              <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
              <p>没有符合当前组合条件的期刊，请尝试放宽筛选或清空关键词。</p>
              <button type="button" class="jm-btn" id="jm-empty-reset">
                <i class="fa-solid fa-rotate-left" aria-hidden="true"></i>
                <span>重置全部筛选</span>
              </button>
            </div>
          </td>
        </tr>
      `;
      const emptyBtn = document.getElementById("jm-empty-reset");
      if (emptyBtn) emptyBtn.addEventListener("click", resetAll);
      scheduleStickyHeadSync(true);
      return;
    }

    const useGroupedView = state.sort === "if25-desc" && !state.onlyNature;
    const rowsHtml = [];

    if (useGroupedView) {
      const mainRows = filtered
        .filter((d) => d.group === "main")
        .sort((a, b) => compareItems(a, b, "if25-desc"));
      const natureRows = filtered
        .filter((d) => d.group === "nature")
        .sort((a, b) => compareItems(a, b, "if25-desc"));

      mainRows.forEach((item, i) => {
        rowsHtml.push(renderRow(item, i + 1, i % 2 === 1, false));
      });

      if (natureRows.length) {
        rowsHtml.push(`
          <tr class="jm-group-row" id="nature-journals">
            <td colspan="8">
              <div class="jm-group-heading">
                <span><i class="fa-solid fa-star" aria-hidden="true"></i> Nature 子刊（单独按 2025 IF 降序排列）</span>
                <small>共 ${natureRows.length} 本</small>
              </div>
            </td>
          </tr>
        `);
        natureRows.forEach((item, i) => {
          rowsHtml.push(renderRow(item, i + 1, i % 2 === 1, false));
        });
      }

      if (els.jumpNature) {
        els.jumpNature.hidden = natureRows.length === 0;
      }
    } else {
      const sorted = filtered.slice().sort((a, b) => compareItems(a, b, state.sort));
      sorted.forEach((item, i) => {
        rowsHtml.push(renderRow(item, i + 1, i % 2 === 1, true));
      });
      if (els.jumpNature) {
        els.jumpNature.hidden = true;
      }
    }

    els.tbody.innerHTML = rowsHtml.join("");

    if (activeJournalId) {
      const stillVisible = els.tbody.querySelector(`.jm-journal-trigger[data-journal-id="${activeJournalId}"]`);
      if (stillVisible) {
        activeTriggerEl = stillVisible;
        positionPopover();
      } else {
        closePopover();
      }
    }

    scheduleStickyHeadSync(true);
  }

  function resetAll() {
    state.query = "";
    state.subject = "all";
    state.cas = "all";
    state.xinrui = "all";
    state.oa = "all";
    state.index = "all";
    state.onlyNature = false;
    state.sort = "if25-desc";

    els.search.value = "";
    els.subject.value = "all";
    els.cas.value = "all";
    els.xinrui.value = "all";
    els.oa.value = "all";
    els.index.value = "all";
    els.sort.value = "if25-desc";
    render();
  }

  function exportCurrentCsv() {
    if (!currentFiltered.length) return;
    const headers = [
      "分组",
      "期刊名称",
      "学科",
      "2025 IF",
      "2024 IF",
      "2025 中科院分区",
      "2026 新锐分区",
      "OA 模式",
      "收录",
    ];
    const csvEscape = (v) => `"${String(v == null ? "" : v).replace(/"/g, '""')}"`;
    const rows = currentFiltered.map((item) => [
      item.group === "nature" ? "Nature 子刊" : "主表",
      item.name,
      item.subject,
      typeof item.if25 === "number" ? item.if25.toFixed(1) : "",
      typeof item.if24 === "number" ? item.if24.toFixed(1) : "",
      item.cas,
      item.xinrui,
      item.oaNote ? `${item.oa} (${item.oaNote})` : item.oa,
      getItemIndexes(item).join(" / "),
    ]);
    const csv = "\uFEFF" + [headers, ...rows].map((r) => r.map(csvEscape).join(",")).join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `journal-metrics-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  // Bind controls
  els.search.addEventListener("input", () => {
    state.query = els.search.value;
    render();
  });

  els.searchClear.addEventListener("click", () => {
    state.query = "";
    els.search.value = "";
    els.search.focus();
    render();
  });

  els.subject.addEventListener("change", () => {
    state.subject = els.subject.value;
    render();
  });
  els.cas.addEventListener("change", () => {
    state.cas = els.cas.value;
    render();
  });
  els.xinrui.addEventListener("change", () => {
    state.xinrui = els.xinrui.value;
    render();
  });
  els.oa.addEventListener("change", () => {
    state.oa = els.oa.value;
    render();
  });
  els.index.addEventListener("change", () => {
    state.index = els.index.value;
    render();
  });
  els.sort.addEventListener("change", () => {
    state.sort = els.sort.value;
    render();
  });

  els.reset.addEventListener("click", resetAll);
  if (els.exportCsv) {
    els.exportCsv.addEventListener("click", exportCurrentCsv);
  }

  els.presetButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const preset = btn.dataset.preset;
      if (preset === "cas-1-top") {
        state.cas = state.cas === "1-top" ? "all" : "1-top";
        els.cas.value = state.cas;
      } else if (preset === "xinrui-1-top") {
        state.xinrui = state.xinrui === "1-top" ? "all" : "1-top";
        els.xinrui.value = state.xinrui;
      } else if (preset === "no-esci") {
        state.index = state.index === "no-esci" ? "all" : "no-esci";
        els.index.value = state.index;
      } else if (preset === "ei") {
        state.index = state.index === "ei" ? "all" : "ei";
        els.index.value = state.index;
      } else if (preset === "hybrid") {
        state.oa = state.oa === "hybrid" ? "all" : "hybrid";
        els.oa.value = state.oa;
      } else if (preset === "oa") {
        state.oa = state.oa === "oa" ? "all" : "oa";
        els.oa.value = state.oa;
      } else if (preset === "nature") {
        state.onlyNature = !state.onlyNature;
      }
      render();
    });
  });

  els.sortButtons.forEach((btn) => {
    btn.addEventListener("click", () => handleSortCol(btn.dataset.sortCol));
  });

  els.activeChips.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-clear-chip]");
    if (!btn) return;
    const key = btn.dataset.clearChip;
    if (key === "query") {
      state.query = "";
      els.search.value = "";
    } else if (key === "subject") {
      state.subject = "all";
      els.subject.value = "all";
    } else if (key === "cas") {
      state.cas = "all";
      els.cas.value = "all";
    } else if (key === "xinrui") {
      state.xinrui = "all";
      els.xinrui.value = "all";
    } else if (key === "oa") {
      state.oa = "all";
      els.oa.value = "all";
    } else if (key === "index") {
      state.index = "all";
      els.index.value = "all";
    } else if (key === "nature") {
      state.onlyNature = false;
    }
    render();
  });

  function renderPopoverContent(item) {
    const ifHistory = getIfHistory(item);
    const casHistory = getRankingHistory(item, "casHistory", meta.casYear || "2025", item.cas);
    const xinruiHistory = getRankingHistory(item, "xinruiHistory", meta.xinruiYear || "2026", item.xinrui);
    const delta = getDelta(item);
    const latestIf = ifHistory[0] || { year: meta.ifCurrentYear || "2025", value: item.if25 };
    const numericIfs = ifHistory.map((d) => d.value).filter((v) => typeof v === "number" && v > 0);
    const maxIf = numericIfs.length ? Math.max(...numericIfs) : 1;

    const deltaHtml = delta
      ? `<span class="jm-if-delta is-${delta.type}">${escapeHtml(delta.text)}</span>`
      : "";
    const aliasesHtml = Array.isArray(item.aliases) && item.aliases.length
      ? item.aliases.map((a) => `<span class="jm-pop-alias" lang="en">${escapeHtml(a)}</span>`).join("")
      : "";
    const natureHtml = item.group === "nature"
      ? '<span class="jm-nature-tag" lang="en">Nature 子刊</span>'
      : "";

    const ifBarsHtml = ifHistory
      .map((entry, idx) => {
        const hasNum = typeof entry.value === "number";
        const pct = hasNum ? (entry.value / maxIf) * 100 : 0;
        return `
          <div class="jm-pop-if-row${idx === 0 ? " is-latest" : ""}">
            <span class="jm-pop-year">${escapeHtml(entry.year)}</span>
            <span class="jm-pop-bar-track" aria-hidden="true">
              ${hasNum ? `<span class="jm-pop-bar-fill" style="width:${pct}%"></span>` : '<span class="jm-pop-bar-empty"></span>'}
            </span>
            <strong class="jm-pop-if-val">${formatIf(entry.value)}</strong>
          </div>
        `;
      })
      .join("");

    const renderRankList = (list) =>
      list
        .map(
          (entry, idx) => `
          <div class="jm-pop-rank-row${idx === 0 ? " is-latest" : ""}">
            <span class="jm-pop-year">${escapeHtml(entry.year)}</span>
            <span class="jm-pop-rank-val">${renderTierCell(entry.value)}</span>
          </div>
        `
        )
        .join("");

    const showOaInCard = item.group !== "nature";
    const oaHtml = renderOaCell(item) || '<span class="tier-none">未标注</span>';
    const indexHtml = renderIndexCell(item) || '<span class="tier-none">暂无</span>';
    const oaFooterItemHtml = showOaInCard
      ? `
        <div class="jm-pop-meta-item">
          <span class="jm-pop-meta-label">OA 模式</span>
          <div class="jm-pop-meta-val">${oaHtml}</div>
        </div>`
      : "";

    return `
      <header class="jm-pop-head">
        <div class="jm-pop-kicker-row">
          <span class="jm-pop-subject">${escapeHtml(item.subject)}</span>
          ${natureHtml}
          ${aliasesHtml}
        </div>
        <h3 class="jm-pop-title" id="jm-popover-title" lang="en">${escapeHtml(item.name)}</h3>
      </header>

      <div class="jm-pop-section">
        <div class="jm-pop-sec-head">
          <span>影响因子 <span lang="en">Impact Factor</span></span>
          <small>${ifHistory.length} 年记录</small>
        </div>
        <div class="jm-pop-if-grid">
          <div class="jm-pop-if-hero">
            <span class="jm-pop-if-hero-label">${escapeHtml(latestIf.year)} IF</span>
            <div class="jm-pop-if-hero-val">
              <strong>${formatIf(latestIf.value)}</strong>
              ${deltaHtml}
            </div>
          </div>
          <div class="jm-pop-if-bars" aria-label="历年影响因子">
            ${ifBarsHtml}
          </div>
        </div>
      </div>

      <div class="jm-pop-section">
        <div class="jm-pop-sec-head">
          <span>期刊分区 <span lang="en">Rankings</span></span>
          <small>历年记录</small>
        </div>
        <div class="jm-pop-rank-grid">
          <div class="jm-pop-rank-box">
            <span class="jm-pop-rank-label">中科院分区</span>
            <div class="jm-pop-rank-list">${renderRankList(casHistory)}</div>
          </div>
          <div class="jm-pop-rank-box">
            <span class="jm-pop-rank-label">新锐分区</span>
            <div class="jm-pop-rank-list">${renderRankList(xinruiHistory)}</div>
          </div>
        </div>
      </div>

      <div class="jm-pop-footer">
        ${oaFooterItemHtml}
        <div class="jm-pop-meta-item">
          <span class="jm-pop-meta-label">数据库收录</span>
          <div class="jm-pop-meta-val">${indexHtml}</div>
        </div>
      </div>
    `;
  }

  function clearRowSelection() {
    els.tbody.querySelectorAll("tr.is-selected-row").forEach((tr) => tr.classList.remove("is-selected-row"));
    els.tbody.querySelectorAll('.jm-journal-trigger[aria-expanded="true"]').forEach((btn) => {
      btn.setAttribute("aria-expanded", "false");
    });
  }

  function closePopover(restoreFocus) {
    if (!els.popover || els.popover.hidden) return;
    const prevTrigger = activeTriggerEl;
    activeJournalId = null;
    activeTriggerEl = null;
    els.popover.hidden = true;
    els.popover.classList.remove("is-visible");
    if (els.popoverBackdrop) els.popoverBackdrop.hidden = true;
    clearRowSelection();
    if (restoreFocus && prevTrigger && document.contains(prevTrigger)) {
      prevTrigger.focus({ preventScroll: true });
    }
  }

  function positionPopover() {
    if (!els.popover || els.popover.hidden || !activeTriggerEl) return;
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    const isMobileSheet = window.innerWidth <= 640;
    els.popover.setAttribute("aria-modal", String(isMobileSheet));
    els.popoverContent.style.removeProperty("max-height");
    els.popover.classList.remove("is-compact");

    if (isMobileSheet) {
      els.popover.dataset.placement = "sheet";
      els.popover.style.left = "";
      els.popover.style.top = "";
      els.popover.style.removeProperty("--caret");
      if (els.popoverBackdrop) els.popoverBackdrop.hidden = false;
      return;
    }

    if (els.popoverBackdrop) els.popoverBackdrop.hidden = true;
    const rect = activeTriggerEl.getBoundingClientRect();
    const scroller = scrollWrap.getBoundingClientRect();
    if (rect.bottom < 68 || rect.top > vh || rect.right < scroller.left || rect.left > scroller.right) {
      closePopover(false);
      return;
    }

    // Measure the desktop card after leaving the mobile sheet layout.
    els.popover.dataset.placement = "bottom";
    const popW = els.popover.offsetWidth;
    const margin = 14;
    const topSafe = siteHeader.getBoundingClientRect().bottom + 9;
    const left = Math.max(margin, Math.min(rect.left, vw - popW - margin));
    const spaceBelow = vh - rect.bottom - margin - 10;
    const spaceAbove = rect.top - topSafe - 10;
    const fullHeight = els.popover.offsetHeight;
    const above = spaceBelow < fullHeight && spaceAbove > spaceBelow;
    const placement = above ? "top" : "bottom";

    // Tighten spacing before resorting to scrolling inside the card.
    const available = above ? spaceAbove : spaceBelow;
    els.popover.classList.toggle("is-compact", available < fullHeight);
    els.popoverContent.style.maxHeight = Math.max(0, available) + "px";
    const top = above ? rect.top - els.popover.offsetHeight - 10 : rect.bottom + 10;

    const anchorCenter = rect.left + Math.min(rect.width * 0.35, 110);
    const caretX = Math.max(24, Math.min(anchorCenter - left, popW - 24));

    els.popover.dataset.placement = placement;
    els.popover.style.left = `${Math.round(left)}px`;
    els.popover.style.top = `${Math.round(top)}px`;
    els.popover.style.setProperty("--caret", `${Math.round(caretX)}px`);
  }

  function openPopover(journalId, triggerEl) {
    if (!els.popover) return;
    const idStr = String(journalId);
    if (activeJournalId === idStr && !els.popover.hidden) {
      closePopover(false);
      return;
    }
    const item = dataById.get(idStr);
    if (!item) return;

    clearRowSelection();
    activeJournalId = idStr;
    activeTriggerEl = triggerEl;

    const row = triggerEl.closest("tr");
    if (row) row.classList.add("is-selected-row");
    triggerEl.setAttribute("aria-expanded", "true");

    els.popoverContent.innerHTML = renderPopoverContent(item);
    els.popoverContent.scrollTop = 0;
    els.popover.hidden = false;
    positionPopover();
    requestAnimationFrame(() => {
      if (els.popover && !els.popover.hidden) {
        els.popover.classList.add("is-visible");
      }
    });

    if (!els.popover.hidden && (els.popover.dataset.placement === "sheet" || triggerEl.matches(":focus-visible"))) {
      els.popoverContent.focus({ preventScroll: true });
    }
  }

  function scheduleReposition() {
    if (!activeJournalId || repositionRaf) return;
    repositionRaf = requestAnimationFrame(() => {
      repositionRaf = 0;
      positionPopover();
    });
  }

  els.tbody.addEventListener("click", (event) => {
    const trigger = event.target.closest(".jm-journal-trigger");
    if (!trigger) return;
    openPopover(trigger.dataset.journalId, trigger);
  });

  document.addEventListener("click", (event) => {
    if (!activeJournalId || !els.popover || els.popover.hidden) return;
    if (els.popover.contains(event.target)) return;
    if (event.target.closest(".jm-journal-trigger")) return;
    closePopover(false);
  });

  if (els.popoverBackdrop) {
    els.popoverBackdrop.addEventListener("click", () => closePopover(true));
  }

  document.addEventListener("keydown", (event) => {
    if (!activeJournalId) return;
    // Restore the trigger before Tab moves to the next or previous journal.
    if (event.key === "Tab" || event.key === "Escape") {
      closePopover(true);
    }
  });

  const siteHeader = document.querySelector(".site-header");
  const scrollWrap = document.querySelector(".jm-table-scroll");
  const realTable = document.querySelector(".jm-table");
  const realThead = realTable ? realTable.querySelector("thead") : null;
  let stickyHeadWrap = null;
  let stickyHeadTable = null;
  let stickyHeadRaf = 0;
  let stickyNeedsMeasure = true;

  function ensureStickyHead() {
    if (stickyHeadWrap || !realTable || !realThead || !scrollWrap) return;
    stickyHeadWrap = document.createElement("div");
    stickyHeadWrap.className = "jm-sticky-head-wrap";
    stickyHeadWrap.hidden = true;
    stickyHeadWrap.setAttribute("aria-hidden", "true");

    stickyHeadTable = document.createElement("table");
    stickyHeadTable.className = "jm-table jm-sticky-head-table";
    const clonedHead = realThead.cloneNode(true);
    clonedHead.querySelectorAll(".jm-sort-btn").forEach((btn) => {
      btn.setAttribute("tabindex", "-1");
      btn.addEventListener("click", () => handleSortCol(btn.dataset.sortCol));
    });
    stickyHeadTable.appendChild(clonedHead);
    stickyHeadWrap.appendChild(stickyHeadTable);
    (document.querySelector(".jm-page") || document.body).appendChild(stickyHeadWrap);

    stickyHeadWrap.addEventListener(
      "scroll",
      () => {
        if (scrollWrap.scrollLeft !== stickyHeadWrap.scrollLeft) {
          scrollWrap.scrollLeft = stickyHeadWrap.scrollLeft;
        }
      },
      { passive: true }
    );
  }

  function syncStickyHeadColumns() {
    if (!stickyHeadTable || !realTable || !realThead) return;
    const realThs = realThead.querySelectorAll("th");
    const clonedThs = stickyHeadTable.querySelectorAll("th");
    if (realThs.length !== clonedThs.length) return;
    const tableW = realTable.getBoundingClientRect().width;
    if (tableW <= 0) return;
    stickyHeadTable.style.width = `${tableW.toFixed(2)}px`;
    realThs.forEach((th, idx) => {
      const w = th.getBoundingClientRect().width;
      clonedThs[idx].style.width = `${w.toFixed(2)}px`;
    });
    stickyNeedsMeasure = false;
  }

  function updateStickyHead() {
    if (!scrollWrap || !realTable || !realThead) return;
    if (window.innerWidth > 960) {
      if (stickyHeadWrap) stickyHeadWrap.hidden = true;
      return;
    }

    ensureStickyHead();
    if (!stickyHeadWrap) return;

    const headerBottom = siteHeader ? Math.max(0, Math.round(siteHeader.getBoundingClientRect().bottom)) : 69;
    const theadRect = realThead.getBoundingClientRect();
    const tableRect = realTable.getBoundingClientRect();
    const scrollRect = scrollWrap.getBoundingClientRect();

    const shouldShow =
      theadRect.height > 0 &&
      theadRect.top < headerBottom &&
      tableRect.bottom > headerBottom + theadRect.height + 10;

    if (!shouldShow) {
      stickyHeadWrap.hidden = true;
      return;
    }

    const wasHidden = stickyHeadWrap.hidden;
    if (wasHidden || stickyNeedsMeasure) {
      syncStickyHeadColumns();
      syncSortHeaders();
    }

    stickyHeadWrap.style.top = `${headerBottom}px`;
    stickyHeadWrap.style.left = `${scrollRect.left.toFixed(2)}px`;
    stickyHeadWrap.style.width = `${scrollRect.width.toFixed(2)}px`;
    stickyHeadWrap.hidden = false;

    if (stickyHeadWrap.scrollLeft !== scrollWrap.scrollLeft) {
      stickyHeadWrap.scrollLeft = scrollWrap.scrollLeft;
    }
  }

  function scheduleStickyHeadSync(forceMeasure) {
    if (forceMeasure) stickyNeedsMeasure = true;
    if (stickyHeadRaf) return;
    stickyHeadRaf = requestAnimationFrame(() => {
      stickyHeadRaf = 0;
      updateStickyHead();
    });
  }

  window.addEventListener(
    "scroll",
    () => {
      scheduleReposition();
      scheduleStickyHeadSync(false);
    },
    { passive: true }
  );
  window.addEventListener(
    "resize",
    () => {
      scheduleReposition();
      scheduleStickyHeadSync(true);
    },
    { passive: true }
  );
  if (scrollWrap) {
    scrollWrap.addEventListener(
      "scroll",
      () => {
        scheduleReposition();
        if (stickyHeadWrap && !stickyHeadWrap.hidden && stickyHeadWrap.scrollLeft !== scrollWrap.scrollLeft) {
          stickyHeadWrap.scrollLeft = scrollWrap.scrollLeft;
        }
      },
      { passive: true }
    );
  }

  populateSubjects();
  render();

  if (window.location.hash) {
    const hashTarget = document.getElementById(window.location.hash.slice(1));
    if (hashTarget) {
      hashTarget.scrollIntoView({ block: "start" });
    }
  }
})();
