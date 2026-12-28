/* PS5 Homebrew & Mods Directory &mdash; app.js */
(function () {
  "use strict";

  const linksEl = document.getElementById("results");
  const listEl = document.querySelector(".link-list");
  const emptyEl = document.getElementById("empty-state");
  const searchInput = document.getElementById("search");
  const tabBtns = document.querySelectorAll(".tab-btn");
  const announceEl = document.getElementById("results-announce");
  const summaryCountEl = document.getElementById("summary-count");
  const summaryTotalEl = document.getElementById("summary-total");
  const clearBtn = document.getElementById("clear-filters");

  let links = [];
  let state = {
    search: "",
    category: "all",
    firmware: "all"
  };

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function badgeClass(status) {
    switch (status) {
      case "active": return "badge-active";
      case "beta": return "badge-beta";
      case "alpha": return "badge-alpha";
      case "discontinued": return "badge-discontinued";
      default: return "badge-active";
    }
  }

  function bucketFor(fwRange) {
    const f = (fwRange || "").toLowerCase();
    if (f.includes("14")) return "current";
    if (f.includes("7") || f.includes("8") || f.includes("9") || f.includes("10") || f.includes("11") || f.includes("12") || f.includes("13")) return "classic";
    if (f.includes("4") || f.includes("5") || f.includes("6")) return "legacy";
    if (f.includes("n/a") || f.includes("multiple") || f.includes("any")) return "any";
    if (f.includes("loader-dependent")) return "any";
    return "any";
  }

  function matches(link) {
    const haystack = (
      link.name + " " + link.notes + " " + link.category
    ).toLowerCase();
    const searchOk = state.search === "" || haystack.includes(state.search.toLowerCase());
    const catOk = state.category === "all" || link.category === state.category;

    if (state.firmware === "all") return searchOk && catOk;
    const linkBucket = bucketFor(link.fw_range);
    const fwOk = linkBucket === state.firmware;
    return searchOk && catOk && fwOk;
  }

  function announce(text) {
    announceEl.textContent = text;
  }

  function render() {
    const filtered = links.filter(matches);
    listEl.innerHTML = "";

    const total = links.length;
    const count = filtered.length;

    summaryCountEl.textContent = count;
    summaryTotalEl.textContent = total;

    if (state.search || state.category !== "all" || state.firmware !== "all") {
      announce(count + " results found");
    } else {
      announce(count + " total links");
    }

    if (filtered.length === 0) {
      emptyEl.hidden = false;
      return;
    }
    emptyEl.hidden = true;

    const frag = document.createDocumentFragment();

    filtered.forEach(function (link) {
      const item = document.createElement("li");
      item.className = "link-item";
      item.setAttribute("role", "listitem");

      const name = escapeHtml(link.name);
      const url = escapeHtml(link.url);
      const category = escapeHtml(link.category);
      const fw = escapeHtml(link.fw_range);
      const statusClass = badgeClass(link.status);
      const statusLabel = (link.status || "active").charAt(0).toUpperCase() + (link.status || "active").slice(1);
      const notes = escapeHtml(link.notes);
      const verified = escapeHtml(link.verified_date || "");
      const externalAria = ' (opens in new window)';

      item.innerHTML =
        '<div class="link-head">' +
        '<a class="link-name" href="' + url + '" target="_blank" rel="noopener noreferrer" aria-label="' + name + externalAria + '">' + name + '</a>' +
        '<div class="link-meta">' +
        '<span class="badge ' + statusClass + '">' + statusLabel + '</span>' +
        '<span class="fw-range">' + fw + '</span>' +
        '<span class="cat">' + category + '</span>' +
        '<span class="verified">Verified ' + verified + '</span>' +
        '</div>' +
        '<p class="link-notes" style="margin-top:6px;font-size:0.9rem;color:var(--text-dim);">' + notes + '</p>' +
        '</div>' +
        '<a class="link-url" href="' + url + '" target="_blank" rel="noopener noreferrer" aria-label="' + name + externalAria + '">' + url.replace(/^https?:\/\//, "") + ' <span class="external-icon" aria-hidden="true">&rarr;</span></a>' +
        '<div class="link-actions">' +
        '<button type="button" class="icon-btn copy-btn" title="Copy URL" aria-label="Copy ' + name + ' URL to clipboard">' +
        '<span class="copy-text">&copy;</span>' +
        '<span class="copy-check">&#10003;</span>' +
        '</button>' +
        '</div>';

      frag.appendChild(item);

      const copyBtn = item.querySelector(".copy-btn");
      copyBtn.addEventListener("click", function () {
        navigator.clipboard.writeText(link.url).then(function () {
          copyBtn.classList.add("copied");
          copyBtn.setAttribute("aria-checked", "true");
          setTimeout(function () {
            copyBtn.classList.remove("copied");
            copyBtn.setAttribute("aria-checked", "false");
          }, 1400);
        }, function () {
          /* clipboard denied &mdash; silent fallback */
        });
      });
    });

    listEl.appendChild(frag);
  }

  function loadLinks() {
    fetch("links.json")
      .then(function (resp) {
        if (!resp.ok) throw new Error("Failed to load links.json");
        return resp.json();
      })
      .then(function (data) {
        links = Array.isArray(data.links) ? data.links : [];
        renderFirmwareChips();
        render();
        updateTabCounts();
      })
      .catch(function (err) {
        listEl.innerHTML = "";
        emptyEl.hidden = false;
        emptyEl.textContent = "Failed to load links directory.";
        console.error(err);
      });
  }

  function renderFirmwareChips() {
    const group = document.querySelector(".firmware-chips");
    group.querySelectorAll(".chip").forEach(function (btn) {
      const bucket = btn.getAttribute("data-fw-bucket");
      let count;
      if (bucket === "all") {
        count = links.length;
      } else {
        count = links.filter(function (l) { return bucketFor(l.fw_range) === bucket; }).length;
      }
      const span = btn.querySelector(".count");
      if (span) span.textContent = count;

      btn.addEventListener("click", function () {
        group.querySelectorAll(".chip").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        state.firmware = bucket;
        render();
        updateTabCounts();
      });
    });
  }

  function updateTabCounts() {
    document.querySelectorAll(".tab-btn").forEach(function (btn) {
      const cat = btn.getAttribute("data-category");
      const count = cat === "all" ? links.length : links.filter(function (l) { return l.category === cat; }).length;
      const span = btn.querySelector(".count");
      if (span) span.textContent = count;
    });
  }

  function clearFilters() {
    state.search = "";
    state.category = "all";
    state.firmware = "all";
    searchInput.value = "";

    document.querySelectorAll(".tab-btn").forEach(function (b) {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    document.querySelector('.tab-btn[data-category="all"]').classList.add("active");
    document.querySelector('.tab-btn[data-category="all"]').setAttribute("aria-selected", "true");

    document.querySelectorAll(".chip").forEach(function (b) {
      b.classList.remove("active");
    });
    document.querySelector('.chip[data-fw-bucket="all"]').classList.add("active");

    render();
    updateTabCounts();
    announce("Filters cleared");
  }

  searchInput.addEventListener("input", function (e) {
    state.search = e.target.value;
    render();
    updateTabCounts();
  });

  tabBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      tabBtns.forEach(function (b) {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      state.category = btn.getAttribute("data-category");
      render();
      updateTabCounts();
    });
  });

  clearBtn.addEventListener("click", clearFilters);

  loadLinks();
})();
