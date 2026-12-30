/**
 * June Clifford Memorial — Interactive 3D Flipbook, Accessible Reader & Archival Viewer
 * Synchronised with the final 40-page InDesign A5 edition and merged v2 design system.
 */
(function () {
  "use strict";

  const book = window.MEMORIAL_BOOK;
  const images = window.ARCHIVAL_IMAGES;
  const totalPages = book.pages.length;

  function storageGet(k, fallback) {
    try {
      const v = localStorage.getItem(k);
      return v !== null ? v : fallback;
    } catch (e) {
      return fallback;
    }
  }
  function storageSet(k, v) {
    try { localStorage.setItem(k, v); } catch (e) {}
  }

  const state = {
    page: 1,
    mode: storageGet("jc_mode", "book"),
    readerSize: Number(storageGet("jc_reader_size", "22")) || 22,
    highContrast: storageGet("jc_contrast", "0") === "1",
    sansMode: storageGet("jc_sans", "0") === "1",
    motion: storageGet("jc_motion", "1") !== "0",
    flipping: false,
    zoom: 1,
    panX: 0,
    panY: 0
  };

  const el = (id) => document.getElementById(id);
  const spreadEl = el("book-spread");
  const flipLayer = el("flip-layer");
  const bookView = el("book-view");
  const readerView = el("reader-view");
  const bookFooter = el("book-footer");
  const pageIndicator = el("page-indicator");
  const pageScrubber = el("page-scrubber");
  const contentsDrawer = el("contents-drawer");
  const displayPanel = el("display-panel");
  const backdrop = el("backdrop");
  const viewer = el("image-viewer");
  const viewerImg = el("viewer-img");

  const isMobile = () => window.innerWidth <= 860;
  const prefersReduced = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pad2 = (n) => (n < 10 ? "0" + n : String(n));

  // Hide Download PDF button in standalone single-file mode unless PDF link enabled
  if (window.JC_STANDALONE && el("btn-pdf")) {
    el("btn-pdf").classList.add("hidden");
  }

  function applyPreferences() {
    document.body.classList.toggle("high-contrast", state.highContrast);
    document.body.classList.toggle("sans-mode", state.sansMode);
    document.body.classList.toggle("reduced-motion", !state.motion);
    document.body.classList.toggle("reader-active", state.mode === "reader");
    document.documentElement.style.setProperty("--reader-size", state.readerSize + "px");
    el("reader-size-label").textContent = state.readerSize + "px";
    el("reader-font").setAttribute("aria-pressed", String(state.sansMode));
    el("reader-contrast").setAttribute("aria-pressed", String(state.highContrast));
    el("toggle-contrast").checked = state.highContrast;
    el("toggle-sans").checked = state.sansMode;
    el("toggle-motion").checked = state.motion;
    el("btn-mode").textContent = state.mode === "book" ? "Reading View" : "Flipbook View";
    el("btn-mode").setAttribute("aria-pressed", String(state.mode === "reader"));
    bookView.classList.toggle("hidden", state.mode !== "book");
    bookFooter.classList.toggle("hidden", state.mode !== "book");
    readerView.classList.toggle("hidden", state.mode !== "reader");
    storageSet("jc_mode", state.mode);
    storageSet("jc_reader_size", String(state.readerSize));
    storageSet("jc_contrast", state.highContrast ? "1" : "0");
    storageSet("jc_sans", state.sansMode ? "1" : "0");
    storageSet("jc_motion", state.motion ? "1" : "0");
  }

  function renderFolio(num, side) {
    const numStr = pad2(num);
    return side === "verso"
      ? `<div class="page-folio">${numStr}<span class="sep">·</span>June Clifford</div>`
      : `<div class="page-folio">June Clifford<span class="sep">·</span>${numStr}</div>`;
  }

  function renderPlateHTML(imgId, opts = {}) {
    const img = images[imgId];
    if (!img) return "";
    const matClasses = ["plate-mat"];
    if (opts.tall) matClasses.push("tall");
    if (opts.inline) matClasses.push("inline-plate");
    if (opts.centered) matClasses.push("centered");
    const styleParts = [];
    if (opts.maxH) styleParts.push(`max-height:${opts.maxH};`);
    if (opts.width) styleParts.push(`width:${opts.width};`);
    const styleAttr = styleParts.length ? ` style="${styleParts.join("")}"` : "";
    const capClasses = ["plate-caption"];
    if (opts.tight) capClasses.push("tight");
    if (opts.centered) capClasses.push("centered");
    return `
      <div class="${matClasses.join(" ")}"${styleAttr}>
        <button type="button" class="plate-btn" data-open-image="${img.id}" aria-label="Enlarge ${img.label}: ${img.caption}">
          <img src="${img.src}" alt="${img.caption}" width="${img.width}" height="${img.height}" loading="lazy" decoding="async">
        </button>
      </div>
      <div class="${capClasses.join(" ")}"><span class="clip-id">${img.label}</span>${img.captionHtml || img.caption}</div>
    `;
  }

  function renderBlocks(blocks) {
    return (blocks || []).map((b) => {
      if (b.kind === "sub") {
        return `<p class="section-sub${b.small ? " small" : ""}">${b.html || b.text}</p>`;
      }
      if (b.kind === "entry") {
        return `<h3 class="entry-title${b.spaced ? " spaced" : ""}">${b.title}</h3>` +
               (b.source ? `<p class="source-line">${b.source}</p>` : "");
      }
      if (b.kind === "p") {
        return `<p class="page-body${b.compact ? " compact" : ""}">${b.html || b.text}</p>`;
      }
      if (b.kind === "quote") {
        return `<blockquote class="page-quote">${b.html || b.text}</blockquote>`;
      }
      if (b.kind === "note") {
        const cls = ["editorial-note"];
        if (b.tight) cls.push("tight");
        if (b.spaced) cls.push("spaced");
        return `<div class="${cls.join(" ")}"><strong>${b.head}</strong>${b.html || b.text}</div>`;
      }
      if (b.kind === "plate") {
        return renderPlateHTML(b.image, {
          inline: true,
          maxH: b.maxH,
          width: b.width,
          centered: b.centered,
          tight: b.tight
        });
      }
      return "";
    }).join("");
  }

  function renderPage(p) {
    const side = p.num % 2 === 0 ? "verso" : "recto";

    if (p.type === "cover") {
      return `<article class="book-page cover-page recto" aria-label="Cover">
        <div class="cover-top">
          <div class="cover-kicker">${p.kicker}</div>
          <div class="cover-lozenge" aria-hidden="true">◆</div>
        </div>
        <div class="cover-center">
          <h1 class="cover-title">${p.title}</h1>
          <p class="cover-subtitle">${p.subtitle}</p>
          <hr class="rule-navy-short">
        </div>
        <div class="cover-bottom">
          <div class="cover-footer-text">${p.footer}</div>
        </div>
      </article>`;
    }

    if (p.type === "frontispiece") {
      const img = images[p.images[0]];
      return `<article class="book-page ${side}" aria-label="Page 2 — Portrait of June Clifford">
        <div class="frontispiece-outer">
          <div class="frontispiece-inner">
            <button type="button" class="plate-btn" data-open-image="${img.id}" aria-label="Enlarge ${img.caption}">
              <img src="${img.src}" alt="${img.caption}" width="${img.width}" height="${img.height}" loading="lazy" decoding="async">
            </button>
          </div>
          <div class="frontispiece-dates">${p.footLabel}</div>
        </div>
        ${renderFolio(p.num, side)}
      </article>`;
    }

    if (p.type === "title") {
      return `<article class="book-page title-page-layout ${side}" aria-label="Page 3 — Title and Dedication">
        <div>
          <div class="title-page-kicker">${p.kicker}</div>
          <h2 class="title-page-name">${p.title}</h2>
          <p class="title-page-dates">${p.subtitle}</p>
          <hr class="title-page-rule">
          <p class="page-body">${p.summary}</p>
          <p class="section-sub" style="margin-top:2.4cqw;">${p.lead}</p>
        </div>
        <div class="title-dedication-box">
          <div>${p.dedication}</div>
          <div class="title-signoff">${p.signoffName}<br>${p.signoffDate}</div>
        </div>
      </article>`;
    }

    if (p.type === "blank") {
      return `<article class="book-page ${side}" aria-label="Page ${p.num}">
        <div class="blank-mat"><span class="blank-text">${p.text}</span></div>
        ${renderFolio(p.num, side)}
      </article>`;
    }

    if (p.type === "toc") {
      const items = book.chapters.map((c) =>
        `<li><button type="button" data-goto="${c.page}"><span>${c.tocTitle || c.title}</span><span class="toc-pnum">${c.displayPage || pad2(c.page)}</span></button></li>`
      ).join("");
      return `<article class="book-page ${side}" aria-label="Contents">
        <div class="chapter-header"><h2 class="chapter-title">${p.heading}</h2><span class="date-tag">${p.date}</span></div>
        <ol class="toc-inline">${items}</ol>
        ${renderFolio(p.num, side)}
      </article>`;
    }

    if (p.type === "plate") {
      return `<article class="book-page ${side}" aria-label="Page ${p.num}">
        <div class="plate-wrap-full">
          ${renderPlateHTML(p.images[0], { tall: p.tall })}
        </div>
        ${renderFolio(p.num, side)}
      </article>`;
    }

    if (p.type === "memoriam") {
      return `<article class="book-page ${side}" aria-label="In Memoriam">
        <div class="chapter-header"><h2 class="chapter-title">${p.heading}</h2><span class="date-tag">${p.date}</span></div>
        <div class="memoriam-top">
          <div class="cover-lozenge" aria-hidden="true">◆</div>
          <h3 class="memoriam-title">${p.subheading}</h3>
        </div>
        ${p.paragraphs.map((t) => `<p class="page-body" style="text-align:center;">${t}</p>`).join("")}
        <div class="memoriam-notice-head">
          <div class="memoriam-notice-label">${p.noticeLabel}</div>
          <div class="memoriam-notice-source">${p.noticeSource}</div>
        </div>
        <blockquote class="page-quote center">${p.quote}</blockquote>
        ${renderFolio(p.num, side)}
      </article>`;
    }

    if (p.type === "index") {
      const split = Math.ceil(p.entries.length / 2); // 10 left, 9 right
      const leftCol = p.entries.slice(0, split).map(([d, t]) => `<div class="idx-item"><div class="idx-date">${d}</div><div class="idx-desc">${t}</div></div>`).join("");
      const rightCol = p.entries.slice(split).map(([d, t]) => `<div class="idx-item"><div class="idx-date">${d}</div><div class="idx-desc">${t}</div></div>`).join("");
      return `<article class="book-page ${side}" aria-label="Chronological Archival Index">
        <div class="chapter-header"><h2 class="chapter-title">${p.heading}</h2><span class="date-tag">${p.date}</span></div>
        <div class="index-two-col">
          <div class="idx-col">${leftCol}</div>
          <div class="idx-col">${rightCol}</div>
        </div>
        ${renderFolio(p.num, side)}
      </article>`;
    }

    if (p.type === "sources") {
      const secs = p.sections.map((s) => {
        const body = s.paragraphs
          ? s.paragraphs.map((t) => `<p>${t}</p>`).join("")
          : `<p>${s.html || s.text}</p>`;
        return `<div class="meta-block"><h3>${s.label}</h3>${body}</div>`;
      }).join("");
      return `<article class="book-page ${side}" aria-label="Sources and Editorial Notes">
        <div class="chapter-header"><h2 class="chapter-title">${p.heading}</h2><span class="date-tag">${p.date}</span></div>
        ${secs}
        ${renderFolio(p.num, side)}
      </article>`;
    }

    if (p.type === "back-cover") {
      return `<article class="book-page back-cover-page ${side}" aria-label="Closing page">
        <div><span class="cover-lozenge" aria-hidden="true">◆</span></div>
        <div class="back-cover-foot">
          <span class="cover-lozenge" aria-hidden="true">◆</span>
          <div class="back-cover-dates">${p.closing}</div>
          <hr class="rule-navy-short">
        </div>
      </article>`;
    }

    // Standard blocks page
    const headerHtml = p.heading
      ? `<div class="chapter-header"><h2 class="chapter-title">${p.heading}</h2><span class="date-tag">${p.date || ""}</span></div>`
      : "";
    const innerHtml = p.centerVertically
      ? `<div class="plate-wrap-full">${renderBlocks(p.blocks)}</div>`
      : renderBlocks(p.blocks);
    return `<article class="book-page ${side}" aria-label="Page ${p.num}">
      ${headerHtml}
      ${innerHtml}
      ${renderFolio(p.num, side)}
    </article>`;
  }

  function getSpreadDescriptor(pageNum) {
    const mobile = isMobile();
    const single = mobile || pageNum === 1 || pageNum === totalPages;
    if (single) {
      return { single: true, pages: [pageNum] };
    }
    const left = pageNum % 2 === 0 ? pageNum : pageNum - 1;
    const right = Math.min(totalPages, left + 1);
    return { single: false, pages: [left, right] };
  }

  function updateControls(desc) {
    const atStart = desc.pages[0] <= 1;
    const atEnd = desc.pages[desc.pages.length - 1] >= totalPages;
    if (desc.single) {
      pageIndicator.textContent = `Page ${desc.pages[0]} of ${totalPages}`;
    } else {
      pageIndicator.textContent = `Pages ${desc.pages[0]}–${desc.pages[1]} of ${totalPages}`;
    }
    pageScrubber.value = String(desc.pages[0]);
    ["btn-prev", "side-prev", "edge-prev"].forEach((id) => { if (el(id)) el(id).disabled = atStart; });
    ["btn-next", "side-next", "edge-next"].forEach((id) => { if (el(id)) el(id).disabled = atEnd; });
  }

  function drawSpread(desc) {
    spreadEl.classList.toggle("single", desc.single);
    spreadEl.innerHTML = desc.pages.map((n) => renderPage(book.pages[n - 1])).join("");
    updateControls(desc);
  }

  function transitionToPage(targetNum, dir) {
    const clamped = Math.max(1, Math.min(totalPages, targetNum));
    const oldDesc = getSpreadDescriptor(state.page);
    const newDesc = getSpreadDescriptor(clamped);
    if (oldDesc.pages.join(",") === newDesc.pages.join(",")) {
      state.page = clamped;
      return;
    }

    const animate = state.motion && !prefersReduced() && !state.flipping;
    state.page = clamped;

    if (!animate) {
      flipLayer.innerHTML = "";
      drawSpread(newDesc);
      return;
    }

    state.flipping = true;

    // Double-spread to double-spread true 3D hinged leaf flip
    if (!oldDesc.single && !newDesc.single) {
      const forward = dir >= 0;
      if (forward) {
        const outRightHtml = renderPage(book.pages[oldDesc.pages[1] - 1]);
        const inLeftHtml = renderPage(book.pages[newDesc.pages[0] - 1]);
        // Base shows old left + new right underneath the flipping leaf
        spreadEl.innerHTML = renderPage(book.pages[oldDesc.pages[0] - 1]) + renderPage(book.pages[newDesc.pages[1] - 1]);
        flipLayer.innerHTML = `
          <div class="flip-leaf forward" id="active-leaf">
            <div class="flip-face front">${outRightHtml}</div>
            <div class="flip-face back">${inLeftHtml}</div>
          </div>`;
      } else {
        const outLeftHtml = renderPage(book.pages[oldDesc.pages[0] - 1]);
        const inRightHtml = renderPage(book.pages[newDesc.pages[1] - 1]);
        // Base shows new left + old right underneath the flipping leaf
        spreadEl.innerHTML = renderPage(book.pages[newDesc.pages[0] - 1]) + renderPage(book.pages[oldDesc.pages[1] - 1]);
        flipLayer.innerHTML = `
          <div class="flip-leaf backward" id="active-leaf">
            <div class="flip-face front">${outLeftHtml}</div>
            <div class="flip-face back">${inRightHtml}</div>
          </div>`;
      }
      updateControls(newDesc);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const leaf = el("active-leaf");
          if (leaf) leaf.classList.add("is-flipping");
        });
      });
      setTimeout(() => {
        flipLayer.innerHTML = "";
        drawSpread(newDesc);
        state.flipping = false;
      }, 555);
      return;
    }

    // Single-to-spread, spread-to-single, or mobile turn
    const oldFirstHtml = renderPage(book.pages[oldDesc.pages[0] - 1]);
    drawSpread(newDesc);
    if (dir >= 0 && newDesc.single) {
      flipLayer.innerHTML = `<div class="flip-leaf single-flip forward" id="active-leaf"><div class="flip-face front">${oldFirstHtml}</div></div>`;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const leaf = el("active-leaf");
          if (leaf) leaf.classList.add("is-flipping");
        });
      });
      setTimeout(() => { flipLayer.innerHTML = ""; state.flipping = false; }, 390);
    } else {
      spreadEl.style.opacity = "0.2";
      spreadEl.style.transition = "opacity 280ms ease";
      requestAnimationFrame(() => { spreadEl.style.opacity = "1"; });
      setTimeout(() => { spreadEl.style.transition = ""; state.flipping = false; }, 290);
    }
  }

  function goToPage(num) {
    const dir = num >= state.page ? 1 : -1;
    transitionToPage(num, dir);
  }

  function stepPage(dir) {
    if (state.flipping) return;
    const desc = getSpreadDescriptor(state.page);
    if (desc.single) {
      transitionToPage(desc.pages[0] + (dir > 0 ? 1 : -1), dir);
    } else if (dir > 0) {
      transitionToPage(Math.min(totalPages, desc.pages[1] + 1), 1);
    } else {
      transitionToPage(Math.max(1, desc.pages[0] - 1), -1);
    }
  }

  function buildReader() {
    const out = book.pages.map((p) => {
      if (p.type === "cover" || p.type === "toc" || p.type === "blank" || p.type === "back-cover") return "";
      let html = `<section class="reader-section" id="reader-p${p.num}">`;
      if (p.type === "frontispiece") {
        const im = images[p.images[0]];
        html += `<h2>Portrait of June Clifford</h2><span class="reader-date">${p.footLabel}</span>`;
        html += `<figure class="reader-figure"><img src="${im.src}" alt="${im.caption}" width="${im.width}" height="${im.height}" data-open-image="${im.id}" loading="lazy" decoding="async"><figcaption><strong>${im.label}</strong> ${im.captionHtml || im.caption}</figcaption></figure>`;
        html += `</section>`;
        return html;
      }
      if (p.type === "title") {
        html += `<h2>${p.title} — ${p.subtitle}</h2>`;
        html += `<p>${p.summary}</p><p><em>${p.lead}</em></p>`;
        html += `<blockquote class="reader-quote">${p.dedication}<br>— ${p.signoffName}, ${p.signoffDate}</blockquote>`;
        html += `</section>`;
        return html;
      }
      if (p.heading) html += `<h2>${p.heading.replace(/\n/g, " ")}</h2>`;
      if (p.date) html += `<span class="reader-date">${p.date}</span>`;
      if (p.type === "plate") {
        const im = images[p.images[0]];
        if (im) html += `<figure class="reader-figure"><img src="${im.src}" alt="${im.caption}" width="${im.width}" height="${im.height}" data-open-image="${im.id}" loading="lazy" decoding="async"><figcaption><strong>${im.label}</strong> ${im.captionHtml || im.caption}</figcaption></figure>`;
      }
      if (p.blocks) {
        p.blocks.forEach((b) => {
          if (b.kind === "sub") html += `<p><em>${b.html || b.text}</em></p>`;
          else if (b.kind === "entry") html += `<h3>${b.title}</h3>` + (b.source ? `<span class="reader-date">${b.source}</span>` : "");
          else if (b.kind === "p") html += `<p>${b.html || b.text}</p>`;
          else if (b.kind === "quote") html += `<blockquote class="reader-quote">${b.html || b.text}</blockquote>`;
          else if (b.kind === "note") html += `<div class="reader-note"><strong>${b.head}</strong>${b.html || b.text}</div>`;
          else if (b.kind === "plate") {
            const im = images[b.image];
            if (im) html += `<figure class="reader-figure"><img src="${im.src}" alt="${im.caption}" width="${im.width}" height="${im.height}" data-open-image="${im.id}" loading="lazy" decoding="async"><figcaption><strong>${im.label}</strong> ${im.captionHtml || im.caption}</figcaption></figure>`;
          }
        });
      }
      if (p.type === "memoriam") {
        html += `<h3>${p.subheading}</h3>`;
        p.paragraphs.forEach((t) => { html += `<p>${t}</p>`; });
        html += `<h3>${p.noticeLabel}</h3><span class="reader-date">${p.noticeSource}</span>`;
        html += `<blockquote class="reader-quote">${p.quote}</blockquote>`;
      }
      if (p.type === "index") {
        html += `<ul>${p.entries.map(([d, t]) => `<li><strong>${d}</strong> — ${t}</li>`).join("")}</ul>`;
      }
      if (p.type === "sources") {
        p.sections.forEach((s) => {
          html += `<h3>${s.label}</h3>`;
          if (s.paragraphs) s.paragraphs.forEach((t) => { html += `<p>${t}</p>`; });
          else html += `<p>${s.html || s.text}</p>`;
        });
      }
      html += `</section>`;
      return html;
    }).join("");
    el("reader-content").innerHTML = out;
  }

  function buildContents() {
    el("contents-list").innerHTML = [
      `<li><button type="button" data-goto="1"><span>Cover</span><span>01</span></button></li>`,
      ...book.chapters.map((c) => `<li><button type="button" data-goto="${c.page}"><span>${c.title}</span><span>${c.displayPage || pad2(c.page)}</span></button></li>`),
      `<li><button type="button" data-goto="40"><span>Closing Page</span><span>40</span></button></li>`
    ].join("");
  }

  // Archival Image Lightbox Viewer
  function updateViewerTransform() {
    viewerImg.style.transform = `translate(${state.panX}px, ${state.panY}px) scale(${state.zoom})`;
  }
  function openViewer(imgId) {
    const im = images[imgId];
    if (!im) return;
    state.zoom = 1; state.panX = 0; state.panY = 0;
    viewerImg.src = im.src;
    viewerImg.alt = im.caption;
    viewerImg.width = im.width;
    viewerImg.height = im.height;
    el("viewer-label").textContent = im.label;
    el("viewer-title").textContent = im.caption;
    el("viewer-source").textContent = im.source;
    el("viewer-date").textContent = im.date;
    el("viewer-transcription").textContent = im.transcription;
    el("viewer-note").textContent = im.note;
    updateViewerTransform();
    viewer.classList.remove("hidden");
  }
  function closeViewer() { viewer.classList.add("hidden"); }

  // Drag, wheel, and pinch zoom inside viewer
  let dragging = false, startX = 0, startY = 0;
  let pinchStartDistance = 0, pinchStartZoom = 1;
  const activePointers = new Map();
  const canvas = el("viewer-canvas");
  canvas.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (activePointers.size > 1) {
      const points = Array.from(activePointers.values());
      pinchStartDistance = Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y);
      pinchStartZoom = state.zoom;
      dragging = false;
      return;
    }
    dragging = true;
    startX = e.clientX - state.panX;
    startY = e.clientY - state.panY;
  });
  window.addEventListener("pointermove", (e) => {
    if (!activePointers.has(e.pointerId)) return;
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (activePointers.size > 1) {
      const points = Array.from(activePointers.values());
      const distance = Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y);
      if (pinchStartDistance > 0) {
        state.zoom = Math.max(0.5, Math.min(4.5, pinchStartZoom * distance / pinchStartDistance));
        updateViewerTransform();
      }
      return;
    }
    if (dragging) {
      state.panX = e.clientX - startX;
      state.panY = e.clientY - startY;
      updateViewerTransform();
    }
  });
  const finishPointer = (e) => {
    if (!activePointers.has(e.pointerId)) return;
    activePointers.delete(e.pointerId);
    if (activePointers.size === 1) {
      const point = activePointers.values().next().value;
      dragging = true;
      startX = point.x - state.panX;
      startY = point.y - state.panY;
    } else {
      dragging = false;
    }
  };
  window.addEventListener("pointerup", finishPointer);
  window.addEventListener("pointercancel", finishPointer);
  canvas.addEventListener("wheel", (e) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.25 : -0.25;
    state.zoom = Math.max(0.5, Math.min(4.5, state.zoom + delta));
    updateViewerTransform();
  }, { passive: false });

  // Touch swipe on flipbook stage
  let touchX = null, touchY = null;
  bookView.addEventListener("touchstart", (e) => {
    if (e.touches.length === 1) {
      touchX = e.touches[0].clientX;
      touchY = e.touches[0].clientY;
    }
  }, { passive: true });
  bookView.addEventListener("touchend", (e) => {
    if (touchX === null || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - touchX;
    const dy = e.changedTouches[0].clientY - touchY;
    touchX = null; touchY = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      stepPage(dx < 0 ? 1 : -1);
    }
  }, { passive: true });

  // Controls & Events
  ["btn-prev", "side-prev", "edge-prev"].forEach((id) => el(id).addEventListener("click", () => stepPage(-1)));
  ["btn-next", "side-next", "edge-next"].forEach((id) => el(id).addEventListener("click", () => stepPage(1)));
  el("brand-home").addEventListener("click", () => {
    state.mode = "book";
    applyPreferences();
    goToPage(1);
  });
  pageScrubber.addEventListener("input", (e) => {
    goToPage(Number(e.target.value));
  });

  el("btn-fullscreen").addEventListener("click", () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  });
  document.addEventListener("fullscreenchange", () => {
    el("btn-fullscreen").textContent = document.fullscreenElement ? "Exit Fullscreen" : "Fullscreen";
  });

  el("btn-mode").addEventListener("click", () => {
    state.mode = state.mode === "book" ? "reader" : "book";
    applyPreferences();
  });
  el("btn-contents").addEventListener("click", () => {
    contentsDrawer.classList.remove("hidden");
    backdrop.classList.remove("hidden");
    el("btn-contents").setAttribute("aria-expanded", "true");
  });
  el("btn-close-contents").addEventListener("click", closeOverlays);
  el("btn-display").addEventListener("click", () => {
    displayPanel.classList.toggle("hidden");
    el("btn-display").setAttribute("aria-expanded", String(!displayPanel.classList.contains("hidden")));
  });
  el("btn-close-display").addEventListener("click", closeOverlays);
  backdrop.addEventListener("click", closeOverlays);

  function closeOverlays() {
    contentsDrawer.classList.add("hidden");
    displayPanel.classList.add("hidden");
    backdrop.classList.add("hidden");
    el("btn-contents").setAttribute("aria-expanded", "false");
    el("btn-display").setAttribute("aria-expanded", "false");
  }

  el("reader-inc").addEventListener("click", () => { state.readerSize = Math.min(48, state.readerSize + 4); applyPreferences(); });
  el("reader-dec").addEventListener("click", () => { state.readerSize = Math.max(18, state.readerSize - 2); applyPreferences(); });
  el("reader-font").addEventListener("click", () => { state.sansMode = !state.sansMode; applyPreferences(); });
  el("reader-contrast").addEventListener("click", () => { state.highContrast = !state.highContrast; applyPreferences(); });
  el("toggle-contrast").addEventListener("change", (e) => { state.highContrast = e.target.checked; applyPreferences(); });
  el("toggle-sans").addEventListener("change", (e) => { state.sansMode = e.target.checked; applyPreferences(); });
  el("toggle-motion").addEventListener("change", (e) => { state.motion = e.target.checked; applyPreferences(); });

  el("viewer-zoom-in").addEventListener("click", () => { state.zoom = Math.min(4.5, state.zoom + 0.5); updateViewerTransform(); });
  el("viewer-zoom-out").addEventListener("click", () => { state.zoom = Math.max(0.5, state.zoom - 0.5); updateViewerTransform(); });
  el("viewer-zoom-reset").addEventListener("click", () => { state.zoom = 1; state.panX = 0; state.panY = 0; updateViewerTransform(); });
  el("viewer-close").addEventListener("click", closeViewer);

  document.addEventListener("click", (e) => {
    const imgTrigger = e.target.closest("[data-open-image]");
    if (imgTrigger) openViewer(imgTrigger.getAttribute("data-open-image"));
    const gotoTrigger = e.target.closest("[data-goto]");
    if (gotoTrigger) {
      const p = Number(gotoTrigger.getAttribute("data-goto"));
      state.mode = "book";
      applyPreferences();
      goToPage(p);
      closeOverlays();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeViewer(); closeOverlays(); return; }
    if (!viewer.classList.contains("hidden") || state.mode !== "book") return;
    if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); stepPage(1); }
    else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); stepPage(-1); }
    else if (e.key === "Home") { e.preventDefault(); goToPage(1); }
    else if (e.key === "End") { e.preventDefault(); goToPage(totalPages); }
  });

  window.addEventListener("resize", () => drawSpread(getSpreadDescriptor(state.page)));

  buildContents();
  buildReader();
  applyPreferences();

  function applyHash() {
    const h = window.location.hash.replace(/^#/, "");
    if (!h) { drawSpread(getSpreadDescriptor(state.page)); return; }
    const params = new URLSearchParams(h);
    const p = parseInt(params.get("page"), 10);
    if (!isNaN(p)) state.page = Math.max(1, Math.min(totalPages, p));
    if (params.get("mode") === "reader") {
      state.mode = "reader";
      applyPreferences();
    }
    drawSpread(getSpreadDescriptor(state.page));
    const v = params.get("viewer");
    if (v && images[v]) openViewer(v);
  }
  window.addEventListener("hashchange", applyHash);
  applyHash();
})();
