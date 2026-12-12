/* Cebu Caritas, Inc. — site behaviour. Content lives in js/content.js */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  const S = window.SITE;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = (name, cls = "icon") => `<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const pillarById = Object.fromEntries(S.pillars.map((p) => [p.id, p]));
  const programById = Object.fromEntries(S.programs.map((p) => [p.id, p]));
  const colorClass = (pillarId) => "p-" + (pillarById[pillarId]?.color || "blue");

  /* ---------- Contact bindings ---------- */
  function bindContact() {
    const c = S.contact;
    $$("[data-bind]").forEach((el) => { el.textContent = c[el.dataset.bind] ?? ""; });
    $$("[data-tel]").forEach((a) => { a.href = "tel:" + c.phoneHref; a.setAttribute("aria-label", "Call Cebu Caritas at " + c.phoneDisplay); });
    $$("[data-mail]").forEach((a) => { a.href = "mailto:" + c.email; });
    const pm = $("#partner-mail");
    if (pm) pm.href = `mailto:${c.email}?subject=${encodeURIComponent("Partnership inquiry — Cebu Caritas")}`;
    const map = $("#map-frame");
    const ml = $("#map-link");
    if (ml) ml.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(c.mapQuery);
    if (map) map.src = "https://www.google.com/maps?q=" + encodeURIComponent(c.mapQuery) + "&output=embed";
    const socialHTML = S.social.map((s) =>
      `<a href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="Cebu Caritas on ${esc(s.name)} (opens in new tab)">${icon(s.icon)}</a>`).join("");
    $$("[data-social]").forEach((el) => { el.innerHTML = socialHTML; });
    $("#year").textContent = new Date().getFullYear();
  }

  /* ---------- Stats ---------- */
  function renderStats() {
    $("#stats").innerHTML = S.stats.map((s) =>
      `<div class="stat"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`).join("");
  }

  /* ---------- Pillars ---------- */
  function renderPillars() {
    $("#pillar-list").innerHTML = S.pillars.map((p) => `
      <article class="pillar ${colorClass(p.id)} reveal">
        <div class="pillar-icon">${icon(p.icon)}</div>
        <p class="theme">${esc(p.theme)}</p>
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.text)}</p>
        <div class="pillar-programs">
          ${p.programs.map((id) => `<button type="button" data-program="${id}">${esc(programById[id]?.short || id)}</button>`).join("")}
        </div>
      </article>`).join("");
  }

  /* ---------- Programs ---------- */
  function mediaHTML(p, eager) {
    if (p.image) return `<img src="${esc(p.image)}" alt="${esc(p.imageAlt || "")}" ${eager ? "" : 'loading="lazy"'} width="540" height="340">`;
    return `<div class="program-illus" role="img" aria-label="${esc(p.short)} illustration">${icon(p.icon)}</div>`;
  }
  function renderPrograms() {
    $("#program-grid").innerHTML = S.programs.map((p) => `
      <article class="program-card ${colorClass(p.pillar)}" data-pillar="${p.pillar}" id="card-${p.id}">
        <div class="program-media">
          ${mediaHTML(p)}
          <span class="program-tag">${esc(pillarById[p.pillar].theme)}</span>
        </div>
        <div class="program-body">
          <h3>${esc(p.name)}</h3>
          <p>${esc(p.summary)}</p>
          <button type="button" class="text-link" data-program="${p.id}" aria-haspopup="dialog">Learn more ${icon("arrow")}<span class="sr-only"> about ${esc(p.short)}</span></button>
        </div>
      </article>`).join("");

    $$("#program-filters .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const f = chip.dataset.filter;
        $$("#program-filters .chip").forEach((c) => { const on = c === chip; c.classList.toggle("is-active", on); c.setAttribute("aria-pressed", on); });
        $$(".program-card").forEach((card) => card.classList.toggle("is-hidden", f !== "all" && card.dataset.pillar !== f));
      });
    });
  }

  /* ---------- Program dialog (deep-linkable: #program-<id>) ---------- */
  const dlg = $("#program-dialog");
  let lastFocus = null;
  function openProgram(id, { pushHash = true } = {}) {
    const p = programById[id];
    if (!p) return;
    lastFocus = document.activeElement;
    dlg.className = "program-dialog " + colorClass(p.pillar);
    $("#dlg-media").innerHTML = mediaHTML(p, true);
    $("#dlg-pillar").textContent = pillarById[p.pillar].name;
    $("#dlg-title").textContent = p.name;
    $("#dlg-desc").textContent = p.description;
    $("#dlg-objectives").innerHTML = p.objectives.map((o) => `<li>${icon("check")}${esc(o)}</li>`).join("");
    $("#dlg-beneficiaries").textContent = p.beneficiaries;
    $("#dlg-inquire").dataset.programName = p.short;
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    document.body.style.overflow = "hidden";
    if (pushHash && location.hash !== "#program-" + id) history.pushState(null, "", "#program-" + id);
  }
  function closeProgram({ restoreHash = true } = {}) {
    if (!dlg.open) return;
    dlg.close();
  }
  dlg.addEventListener("close", () => {
    document.body.style.overflow = "";
    if (location.hash.startsWith("#program-")) history.replaceState(null, "", "#programs");
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  });
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) closeProgram(); // backdrop click
    if (e.target.closest("[data-close]")) closeProgram();
  });
  $("#dlg-inquire").addEventListener("click", (e) => {
    e.preventDefault();
    const name = e.currentTarget.dataset.programName;
    lastFocus = null;
    closeProgram();
    goToContact(name ? `I would like to know more about ${name}.` : "");
  });
  $("[data-close-nav]").addEventListener("click", (e) => {
    e.preventDefault(); lastFocus = null; closeProgram();
    $("#volunteer").scrollIntoView({ behavior: "smooth" });
  });
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-program]");
    if (!t) return;
    e.preventDefault();
    openProgram(t.dataset.program);
  });
  function handleHash() {
    const m = location.hash.match(/^#program-(.+)$/);
    if (m && programById[m[1]]) openProgram(m[1], { pushHash: false });
    else if (dlg.open) dlg.close();
  }
  window.addEventListener("hashchange", handleHash);

  /* ---------- Partners ---------- */
  function renderPartners() {
    $("#partner-groups").innerHTML = S.partners.map((g) => `
      <div class="partner-group">
        <h3>${esc(g.group)}</h3>
        <ul class="partner-tiles">${g.items.map((n) => `<li class="partner-tile">${esc(n)}</li>`).join("")}</ul>
      </div>`).join("");
  }

  /* ---------- News & events ---------- */
  const fmtDate = (iso) => new Date(iso + "T00:00:00").toLocaleDateString("en-PH", { year: "numeric", month: "long", day: "numeric" });
  function renderNews() {
    const items = [...S.news].sort((a, b) => b.date.localeCompare(a.date));
    $("#news-grid").innerHTML = items.length ? items.map((n) => `
      <article class="news-card reveal">
        <div class="news-meta"><span class="news-cat">${esc(n.category)}</span><time datetime="${esc(n.date)}">${esc(n.dateLabel || fmtDate(n.date))}</time></div>
        <h3>${esc(n.title)}</h3>
        <p>${esc(n.summary)}</p>
        <p class="news-source">Source: ${esc(n.source)}</p>
        ${n.url ? `<a class="text-link" href="${esc(n.url)}" target="_blank" rel="noopener">Read more ${icon("external")}<span class="sr-only"> (opens in new tab)</span></a>` : ""}
      </article>`).join("") : `<p>News will be posted here soon.</p>`;

    const today = new Date().toISOString().slice(0, 10);
    const upcoming = S.events.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date));
    const fb = S.social.find((s) => s.icon === "facebook");
    $("#event-list").innerHTML = upcoming.length ? upcoming.map((e) => `
      <div class="event"><time datetime="${esc(e.date)}">${esc(fmtDate(e.date))}</time><strong>${esc(e.title)}</strong>${e.place ? `<span>${esc(e.place)}</span>` : ""}</div>`).join("")
      : `<p>No upcoming events are posted yet. Announcements on outreach, volunteer calls and activities are shared first on our official pages.</p>
         ${fb ? `<a class="btn btn-gold btn-sm" href="${esc(fb.url)}" target="_blank" rel="noopener">${icon("facebook")} Follow on Facebook</a>` : ""}`;
  }

  /* ---------- Volunteer areas ---------- */
  function renderVolunteer() {
    const areas = S.volunteer.areas;
    $("#vol-areas").innerHTML = areas.map((a) => `
      <div class="vol-area">${icon(a.icon)}<div><h4>${esc(a.label)}</h4><p>${esc(a.text)}</p></div></div>`).join("");
    $("#v-interests").innerHTML = areas.map((a) =>
      `<label><input type="checkbox" name="interests" value="${esc(a.label)}"> ${esc(a.label)}</label>`).join("");
  }

  /* ---------- Forms ---------- */
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const PHONE_RE = /^(\+?63|0)?[\s-]?\d{2,4}[\s-]?\d{3,4}[\s-]?\d{3,4}$/;
  function fieldError(input) {
    const v = (input.value || "").trim();
    if (input.type === "checkbox") return input.required && !input.checked ? "Please tick this box to continue." : "";
    if (input.required && !v) return "This field is required.";
    if (v && input.type === "email" && !EMAIL_RE.test(v)) return "Please enter a valid email address.";
    const rule = input.dataset.validate;
    if (v && (rule === "phone" || rule === "phone-optional") && !PHONE_RE.test(v.replace(/[()]/g, ""))) return "Please enter a valid Philippine phone number.";
    if (v && input.minLength > 0 && v.length < input.minLength) return `Please write at least ${input.minLength} characters.`;
    return "";
  }
  function showError(container, msg) {
    const field = container.closest(".field");
    if (!field) return;
    field.classList.toggle("has-error", !!msg);
    const err = $(".error", field);
    if (err) err.textContent = msg;
    $$("input, select, textarea", field).forEach((i) => i.setAttribute("aria-invalid", msg ? "true" : "false"));
  }
  function validateForm(form) {
    let firstBad = null;
    $$("input, select, textarea", form).forEach((input) => {
      if (input.name === "interests") return;
      const msg = fieldError(input);
      showError(input, msg);
      if (msg && !firstBad) firstBad = input;
    });
    const group = $("[data-required-group]", form);
    if (group) {
      const ok = $$("input:checked", group).length > 0;
      showError(group, ok ? "" : "Please choose at least one area.");
      if (!ok && !firstBad) firstBad = $("input", group);
    }
    if (firstBad) firstBad.focus();
    return !firstBad;
  }
  function collect(form) {
    const data = {};
    new FormData(form).forEach((v, k) => { data[k] = data[k] ? [].concat(data[k], v) : v; });
    if (Array.isArray(data.interests)) data.interests = data.interests.join(", ");
    const purposeSel = $("select[name=purpose]", form);
    if (purposeSel && purposeSel.value) data.purpose = purposeSel.options[purposeSel.selectedIndex].text;
    return data;
  }
  function setStatus(form, type, html) {
    const st = $(".form-status", form);
    st.className = "form-status" + (type ? " is-" + type : "");
    st.innerHTML = html;
  }
  function mailtoFor(kind, d) {
    const subject = kind === "volunteer" ? `Volunteer interest — ${d.name}` : `Inquiry: ${d.purpose || "General"} — ${d.name}`;
    const lines = Object.entries(d).filter(([k]) => k !== "consent").map(([k, v]) => `${k.charAt(0).toUpperCase() + k.slice(1)}: ${v}`);
    return `mailto:${S.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
  }
  function initForm(form) {
    const kind = form.dataset.form;
    const btn = $("button[type=submit]", form);
    const label = btn.innerHTML;
    $$("input, select, textarea", form).forEach((input) => {
      const evt = input.type === "checkbox" || input.tagName === "SELECT" ? "change" : "blur";
      input.addEventListener(evt, () => {
        if (input.name === "interests") { const g = input.closest("[data-required-group]"); showError(g, $$("input:checked", g).length ? "" : "Please choose at least one area."); }
        else showError(input, fieldError(input));
      });
    });
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      setStatus(form, "", "");
      if (!validateForm(form)) { setStatus(form, "error", "Please check the highlighted fields."); return; }
      const data = collect(form);
      const endpoint = S.forms.formEndpoint;

      if (!endpoint) {
        // No backend configured: hand off to the visitor's email app. Nothing is stored.
        const href = mailtoFor(kind, data);
        window.location.href = href;
        setStatus(form, "info",
          `Your email app should now open with your message ready to send to <strong>${esc(S.contact.email)}</strong>. ` +
          `<strong>Your message is not sent until you press Send there.</strong> ` +
          `If nothing opened, <a href="${esc(href)}">try again</a> or email us directly.`);
        return;
      }

      btn.disabled = true;
      btn.innerHTML = `<span class="spinner" aria-hidden="true"></span> Sending…`;
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 15000);
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ form: kind, ...data }),
          signal: ctrl.signal,
        });
        clearTimeout(timer);
        if (!res.ok) throw new Error("HTTP " + res.status);
        form.reset();
        $$(".field", form).forEach((f) => f.classList.remove("has-error"));
        setStatus(form, "success", kind === "volunteer"
          ? "Thank you for answering the call to serve! Your volunteer interest was received, and our office will contact you."
          : "Thank you! Your message was received. Our office will get back to you during office hours.");
      } catch (err) {
        setStatus(form, "error",
          `We couldn't send your message right now. Please try again, or <a href="${esc(mailtoFor(kind, data))}">send it by email</a> / call ${esc(S.contact.phoneDisplay)}.`);
      } finally {
        btn.disabled = false;
        btn.innerHTML = label;
      }
    });
  }

  function goToContact(message, purpose) {
    const sel = $("#c-purpose");
    if (purpose) sel.value = purpose;
    if (message) { const ta = $("#c-msg"); if (!ta.value) ta.value = message; }
    history.replaceState(null, "", "#contact");
    $("#contact").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => $("#c-name").focus({ preventScroll: true }), 600);
  }
  $$("[data-purpose]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); goToContact("", a.dataset.purpose); }));

  /* ---------- Navigation ---------- */
  function initNav() {
    const header = $(".site-header");
    const toggle = $(".nav-toggle");
    const nav = $("#main-nav");
    const setOpen = (open) => {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open);
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      toggle.querySelector("use").setAttribute("href", open ? "#i-close" : "#i-menu");
    };
    toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
    $$("a", nav).forEach((a) => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("is-open")) { setOpen(false); toggle.focus(); } });
    document.addEventListener("click", (e) => { if (nav.classList.contains("is-open") && !e.composedPath().some((n) => n === nav || n === toggle)) setOpen(false); });

    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Active section highlighting
    const links = $$(".main-nav ul a");
    const map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          links.forEach((l) => { l.classList.remove("is-active"); l.removeAttribute("aria-current"); });
          const a = map.get(en.target.id);
          if (a) { a.classList.add("is-active"); a.setAttribute("aria-current", "true"); }
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("is-visible")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach((el) => io.observe(el));
  }

  /* ---------- Boot ---------- */
  try {
    bindContact();
    renderStats();
    renderPillars();
    renderPrograms();
    renderPartners();
    renderNews();
    renderVolunteer();
    $$("form[data-form]").forEach(initForm);
    initNav();
    initReveal();
    handleHash();
  } catch (err) {
    console.error("Cebu Caritas site failed to initialise:", err);
    document.documentElement.classList.remove("js"); // show static content rather than hidden blocks
  }
})();
