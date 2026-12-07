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
    const tokens = q.split(/\s+/).filter(Boolean);
    const haystack = [
      item.name,
      item.subject,
      item.cas,
      item.xinrui,
      item.oa,
      item.oaNote || "",
      ...getItemIndexes(item),
      item.group === "nature" ? "nature 子刊" : "",
      ...(Array.isArray(item.aliases) ? item.aliases : []),
    ]
      .join(" ")
      .toLowerCase();
    return tokens.every((tok) => haystack.includes(tok));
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
        : "tier-3";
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

  function renderRow(item, rowNumber, isAlt, showNatureTag) {
    const delta = getDelta(item);
    const deltaHtml = delta
      ? `<span class="jm-if-delta is-${delta.type}" title="较 2024 年 IF 变化">${escapeHtml(delta.text)}</span>`
      : "";
    const natureTag = showNatureTag && item.group === "nature"
      ? '<span class="jm-nature-tag" lang="en">Nature</span>'
      : "";

    return `
      <tr class="jm-data-row${isAlt ? " is-alt-row" : ""}">
        <td class="jm-col-num">${rowNumber}</td>
        <th scope="row" lang="en">
          <span class="jm-journal-title-wrap">
            <span>${escapeHtml(item.name)}</span>
            ${natureTag}
          </span>
        </th>
        <td class="jm-col-subject">${escapeHtml(item.subject)}</td>
        <td class="jm-if-current"><span class="jm-if-main">${formatIf(item.if25)}</span>${deltaHtml}</td>
        <td class="jm-if-previous">${formatIf(item.if24)}</td>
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

  function syncSortHeaders() {
    els.sortButtons.forEach((btn) => {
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
      els.tbody.innerHTML = `
        <tr>
          <td colspan="9" class="jm-empty-cell">
            <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
            <p>没有符合当前组合条件的期刊，请尝试放宽筛选或清空关键词。</p>
            <button type="button" class="jm-btn" id="jm-empty-reset">
              <i class="fa-solid fa-rotate-left" aria-hidden="true"></i>
              <span>重置全部筛选</span>
            </button>
          </td>
        </tr>
      `;
      const emptyBtn = document.getElementById("jm-empty-reset");
      if (emptyBtn) emptyBtn.addEventListener("click", resetAll);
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
            <td colspan="9">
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
    btn.addEventListener("click", () => {
      const col = btn.dataset.sortCol;
      if (col === "if25") {
        state.sort = state.sort === "if25-desc" ? "if25-asc" : "if25-desc";
      } else if (col === "if24") {
        state.sort = state.sort === "if24-desc" ? "if24-asc" : "if24-desc";
      } else if (col === "name") {
        state.sort = state.sort === "name-asc" ? "name-desc" : "name-asc";
      }
      els.sort.value = state.sort;
      render();
    });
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

  populateSubjects();
  render();

  if (window.location.hash) {
    const hashTarget = document.getElementById(window.location.hash.slice(1));
    if (hashTarget) {
      hashTarget.scrollIntoView({ block: "start" });
    }
  }
})();
