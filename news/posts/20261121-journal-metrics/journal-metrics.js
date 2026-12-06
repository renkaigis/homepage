(() => {
  const table = document.querySelector(".journal-table");
  const filterPanel = document.querySelector(".journal-filter-panel");
  if (!table || !filterPanel) return;

  const searchInput = document.getElementById("filter-search");
  const searchClearBtn = document.getElementById("filter-search-clear");
  const subjectSelect = document.getElementById("filter-subject");
  const casSelect = document.getElementById("filter-cas");
  const xinruiSelect = document.getElementById("filter-xinrui");
  const oaSelect = document.getElementById("filter-oa");
  const indexSelect = document.getElementById("filter-index");
  const resetBtn = document.getElementById("filter-reset");
  const summaryNode = document.getElementById("filter-summary");
  const activeTagsNode = document.getElementById("filter-active-tags");
  const emptyRow = document.getElementById("journal-empty-row");
  const emptyResetBtn = document.getElementById("journal-empty-reset");

  const tbodies = Array.from(table.querySelectorAll("tbody"));
  const mainTbody = tbodies[0];
  const natureTbody = tbodies[1];
  const natureHeaderRow = natureTbody?.querySelector('tr:has(th[scope="rowgroup"])') || natureTbody?.querySelector("tr");

  const cleanText = (el) => (el ? el.textContent.replace(/\s+/g, " ").trim() : "");

  // Parse all journal rows once from the DOM
  const records = [];
  const subjectCounts = new Map();

  const collectRows = (tbody, group) => {
    if (!tbody) return;
    Array.from(tbody.querySelectorAll("tr")).forEach((tr) => {
      if (tr.querySelector('th[scope="rowgroup"]') || tr.id === "journal-empty-row") return;
      const nameCell = tr.querySelector('th[scope="row"]');
      const tds = Array.from(tr.querySelectorAll("td"));
      if (!nameCell || tds.length < 8) return;

      const name = cleanText(nameCell);
      const subject = cleanText(tds[1]);
      const cas = cleanText(tds[4]);
      const xinrui = cleanText(tds[5]);
      const oaRaw = cleanText(tds[6]);
      const index = cleanText(tds[7]);

      const oa = oaRaw === "" ? "未标注" : oaRaw.startsWith("OA") ? "OA" : oaRaw;

      records.push({
        tr,
        group,
        nameLower: name.toLowerCase(),
        subject,
        cas,
        xinrui,
        oa,
        index
      });

      if (subject) {
        subjectCounts.set(subject, (subjectCounts.get(subject) || 0) + 1);
      }
    });
  };

  collectRows(mainTbody, "main");
  collectRows(natureTbody, "nature");

  // Populate Subject options dynamically sorted by count descending
  if (subjectSelect) {
    const sortedSubjects = Array.from(subjectCounts.entries()).sort((a, b) => b[1] - a[1]);
    sortedSubjects.forEach(([subj, count]) => {
      const opt = document.createElement("option");
      opt.value = subj;
      opt.textContent = `${subj} (${count})`;
      subjectSelect.append(opt);
    });
  }

  function matchesTier(cellValue, filterValue) {
    if (filterValue === "all") return true;
    if (filterValue === "top") return cellValue.includes("Top");
    if (filterValue === "1-all") return cellValue.startsWith("1 区");
    if (filterValue === "1-top") return cellValue === "1 区 Top";
    if (filterValue === "2-all") return cellValue.startsWith("2 区");
    if (filterValue === "2-top") return cellValue === "2 区 Top";
    if (filterValue === "3-all") return cellValue.startsWith("3 区");
    if (filterValue === "none") return cellValue === "暂无" || cellValue === "";
    return cellValue === filterValue;
  }

  function matchesIndex(cellValue, filterValue) {
    if (filterValue === "all") return true;
    if (filterValue === "no-esci") return !cellValue.includes("ESCI");
    if (filterValue === "SCIE") return cellValue.includes("SCIE");
    if (filterValue === "SSCI") return cellValue.includes("SSCI");
    if (filterValue === "SCIE / SSCI") return cellValue === "SCIE / SSCI";
    if (filterValue === "ESCI") return cellValue.includes("ESCI");
    return cellValue === filterValue;
  }

  function matchesOa(oaValue, filterValue) {
    if (filterValue === "all") return true;
    return oaValue === filterValue;
  }

  const filterMeta = [
    { el: subjectSelect, label: "学科" },
    { el: casSelect, label: "中科院" },
    { el: xinruiSelect, label: "新锐" },
    { el: oaSelect, label: "OA" },
    { el: indexSelect, label: "收录" }
  ];

  function getSelectedOptionLabel(selectEl) {
    if (!selectEl) return "";
    const opt = selectEl.options[selectEl.selectedIndex];
    return opt ? opt.textContent.replace(/\s*\(\d+\)$/, "").trim() : selectEl.value;
  }

  function applyFilters() {
    const query = (searchInput?.value || "").trim().toLowerCase();
    const subjectVal = subjectSelect?.value || "all";
    const casVal = casSelect?.value || "all";
    const xinruiVal = xinruiSelect?.value || "all";
    const oaVal = oaSelect?.value || "all";
    const indexVal = indexSelect?.value || "all";

    let mainVisible = 0;
    let natureVisible = 0;

    records.forEach((rec) => {
      const ok =
        (!query || rec.nameLower.includes(query) || rec.subject.toLowerCase().includes(query)) &&
        (subjectVal === "all" || rec.subject === subjectVal) &&
        matchesTier(rec.cas, casVal) &&
        matchesTier(rec.xinrui, xinruiVal) &&
        matchesOa(rec.oa, oaVal) &&
        matchesIndex(rec.index, indexVal);

      rec.tr.hidden = !ok;
      rec.tr.classList.remove("is-alt-row");

      if (ok) {
        if (rec.group === "main") {
          if (mainVisible % 2 === 1) rec.tr.classList.add("is-alt-row");
          mainVisible += 1;
        } else {
          if (natureVisible % 2 === 1) rec.tr.classList.add("is-alt-row");
          natureVisible += 1;
        }
      }
    });

    const totalVisible = mainVisible + natureVisible;
    const totalCount = records.length;

    if (natureTbody && natureHeaderRow) {
      natureHeaderRow.hidden = natureVisible === 0;
      natureTbody.hidden = natureVisible === 0;
    }

    if (emptyRow) {
      emptyRow.hidden = totalVisible > 0;
    }

    if (searchClearBtn) {
      searchClearBtn.hidden = !query;
    }

    // Highlight active selects & collect active chips
    const activeChips = [];
    if (query) {
      activeChips.push({
        text: `关键词：${searchInput.value.trim()}`,
        clear: () => {
          searchInput.value = "";
          applyFilters();
          searchInput.focus();
        }
      });
    }

    filterMeta.forEach(({ el, label }) => {
      if (!el) return;
      const isActive = el.value !== "all";
      el.closest(".journal-filter-field")?.classList.toggle("is-active", isActive);
      if (isActive) {
        activeChips.push({
          text: `${label}：${getSelectedOptionLabel(el)}`,
          clear: () => {
            el.value = "all";
            applyFilters();
          }
        });
      }
    });

    const hasActiveFilter = activeChips.length > 0;
    if (resetBtn) {
      resetBtn.disabled = !hasActiveFilter;
    }

    if (summaryNode) {
      if (!hasActiveFilter) {
        summaryNode.innerHTML = `共 <strong>${totalCount}</strong> 本期刊 <small>（主表 ${mainVisible} · Nature 子刊 ${natureVisible}）</small>`;
      } else {
        summaryNode.innerHTML = `匹配 <strong>${totalVisible}</strong> / ${totalCount} 本 <small>（主表 ${mainVisible} · Nature 子刊 ${natureVisible}）</small>`;
      }
    }

    if (activeTagsNode) {
      activeTagsNode.innerHTML = "";
      activeTagsNode.hidden = !hasActiveFilter;
      activeChips.forEach((chip) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "journal-active-chip";
        btn.innerHTML = `<span>${chip.text}</span><i class="fa-solid fa-xmark" aria-hidden="true"></i>`;
        btn.setAttribute("aria-label", `移除筛选：${chip.text}`);
        btn.addEventListener("click", chip.clear);
        activeTagsNode.append(btn);
      });
    }
  }

  function resetAll() {
    if (searchInput) searchInput.value = "";
    filterMeta.forEach(({ el }) => {
      if (el) el.value = "all";
    });
    applyFilters();
  }

  searchInput?.addEventListener("input", applyFilters);
  searchClearBtn?.addEventListener("click", () => {
    if (searchInput) {
      searchInput.value = "";
      applyFilters();
      searchInput.focus();
    }
  });

  filterMeta.forEach(({ el }) => {
    el?.addEventListener("change", applyFilters);
  });

  resetBtn?.addEventListener("click", resetAll);
  emptyResetBtn?.addEventListener("click", resetAll);

  table.classList.add("is-filter-ready");
  applyFilters();
})();
