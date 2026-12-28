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
    firmware: "all",
    tags: "all"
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
      link.name + " " + link.notes + " " + link.category + " " + (link.tags || []).join(" ")
    ).toLowerCase();
    const searchOk = state.search === "" || haystack.includes(state.search.toLowerCase());
    const catOk = state.category === "all" || link.category === state.category;
    const tagOk = state.tags === "all" || (link.tags || []).includes(state.tags);

    if (state.firmware === "all") return searchOk && catOk && tagOk;
    const linkBucket = bucketFor(link.fw_range);
    const fwOk = linkBucket === state.firmware;
    return searchOk && catOk && tagOk && fwOk;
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

    if (state.search || state.category !== "all" || state.firmware !== "all" || state.tags !== "all") {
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
        (link.tags && link.tags.length ? '<span class="tags">' + link.tags.map(function (t) { return '<span class="tag" aria-label="Filter by tag ' + escapeHtml(t) + '">' + escapeHtml(t) + '</span>'; }).join("") + '</span>' : '') +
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
        renderFeed(data.feed);
        renderFirmwareChips();
        renderTagChips();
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

  function renderFeed(feedItems) {
    const feedEl = document.getElementById("feed-list");
    if (!feedEl) return;
    feedEl.innerHTML = "";

    const items = Array.isArray(feedItems) ? feedItems : [];

    items.forEach(function (item) {
      const li = document.createElement("li");
      li.className = "feed-item";
      li.setAttribute("role", "listitem");

      const projectName = escapeHtml(item.project || "");
      const projectUrl = escapeHtml(item.url || "");
      const version = escapeHtml(item.version || "");
      const date = escapeHtml(item.date || "");
      const notes = escapeHtml(item.notes || "");

      li.innerHTML =
        '<time class="feed-date" datetime="' + date + '">' + date + '</time>' +
        '<div class="feed-header">' +
        '<a class="feed-project" href="' + projectUrl + '" target="_blank" rel="noopener noreferrer" aria-label="' + projectName + ' (opens in new window)">' + projectName + '</a>' +
        (version ? '<span class="feed-version">' + version + '</span>' : '') +
        '</div>' +
        '<p class="feed-notes">' + notes + '</p>';

      feedEl.appendChild(li);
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

  function renderTagChips() {
    const group = document.querySelector(".tag-chips");
    // Collect unique tags across all links
    const tagSet = new Set();
    links.forEach(function (l) {
      (l.tags || []).forEach(function (t) { tagSet.add(t); });
    });

    // Keep the "All tags" button, remove the rest
    group.querySelectorAll('.chip:not([data-tag="all"])').forEach(function (b) { b.remove(); });

    const allBtn = group.querySelector('.chip[data-tag="all"]');
    const allCountSpan = allBtn.querySelector(".count");
    if (allCountSpan) allCountSpan.textContent = links.length;

    tagSet.forEach(function (tag) {
      const count = links.filter(function (l) { return (l.tags || []).includes(tag); }).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip";
      btn.setAttribute("data-tag", tag);
      btn.innerHTML = escapeHtml(tag) + ' <span class="count">' + count + "</span>";
      group.insertBefore(btn, allBtn.nextSibling);

      btn.addEventListener("click", function () {
        group.querySelectorAll(".chip").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        state.tags = tag;
        render();
        updateTagCounts();
      });
    });
  }

  function updateTagCounts() {
    const allBtn = document.querySelector('.chip[data-tag="all"]');
    const allCountSpan = allBtn && allBtn.querySelector(".count");
    if (allCountSpan) allCountSpan.textContent = links.length;

    document.querySelectorAll('.tag-chips .chip:not([data-tag="all"])').forEach(function (btn) {
      const tag = btn.getAttribute("data-tag");
      const count = links.filter(function (l) { return (l.tags || []).includes(tag); }).length;
      const span = btn.querySelector(".count");
      if (span) span.textContent = count;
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
    state.tags = "all";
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

    // Reset tag chips: deactivate all tag buttons, keep "All tags" active
    var tagGroup = document.querySelector(".tag-chips");
    if (tagGroup) {
      tagGroup.querySelectorAll(".chip").forEach(function (b) { b.classList.remove("active"); });
      var allTagBtn = tagGroup.querySelector('.chip[data-tag="all"]');
      if (allTagBtn) allTagBtn.classList.add("active");
    }

    render();
    updateTabCounts();
    updateTagCounts();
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
