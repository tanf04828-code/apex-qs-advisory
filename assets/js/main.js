import { PACKAGES, SIM_A, SIM_B, CASES, CASE_FILTERS } from "./data.js?v=20261213-r1";

const CFG = window.SITE_CONFIG;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const money = (n, dec = 2) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const mailLink = (subject, body) => `mailto:${CFG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

/* ---------- global config binding ---------- */
$$("[data-brand]").forEach(el => { el.textContent = CFG.brand; });
$$('[data-link="upwork"]').forEach(link => { link.href = CFG.upworkUrl; });
$$('[data-link="fiverr"]').forEach(link => { link.href = CFG.fiverrUrl; });

/* ---------- storefront state ---------- */
const state = { pkg: 0, tier: "Standard", size: 0, rush: false };
const curPkg = () => PACKAGES[state.pkg];
const curTier = () => curPkg().tiers.find(t => t.level === state.tier);

function calcQuote(pkg, tier, size, rush) {
  const ex = pkg.extras;
  const blocks = Math.ceil(Math.max(0, size - tier.includedSize) / ex.blockSize);
  if (blocks > ex.maxBlocks) return { custom: true, blocks };
  let price = tier.usd + blocks * ex.blockUsd;
  let days = tier.days + blocks * ex.blockDays;
  let rushApplied = false, rushNote = "";
  const rushEligible = tier.level !== "Premium" && blocks === 0;
  if (rush) {
    if (!rushEligible) rushNote = "48h rush applies to Basic / Standard at the included size with no extra size blocks.";
    else if (tier.days <= 2) rushNote = "This 2-day Basic tier already meets 48 hours, no surcharge.";
    else { price += ex.rushUsd; days = 2; rushApplied = true; }
  }
  return { custom: false, price, days, blocks, rushApplied, rushNote, rushEligible };
}

function quoteMessage(pkg, tier, q) {
  const sizeStr = pkg.sizeFmt(state.size);
  if (q.custom) {
    return `Hi ${CFG.brand}, I need a custom fixed-price quote.\n\nPackage: ${pkg.id}, ${pkg.name}\nTier: ${tier.level} (${tier.name})\nProject size: ${sizeStr} (above the two extra size blocks)\n\nPlease confirm scope and send a fixed price. I can share drawings / contract documents immediately.`;
  }
  return `Hi ${CFG.brand}, I want to lock this fixed-price order.\n\nPackage: ${pkg.id}, ${pkg.name}\nTier: ${tier.level}, ${tier.name}\nProject size: ${sizeStr}\n48h rush: ${q.rushApplied ? "Yes (+" + money(pkg.extras.rushUsd, 0) + ")" : "No"}\nEstimated fixed price: ${money(q.price, 0)} USD\nDelivery: ${q.days} day(s) from complete inputs\n\nPlease confirm the scope boundary and send order instructions.`;
}

/* ---------- storefront rendering ---------- */
function renderPkgTabs() {
  $("#pkg-tabs").innerHTML = PACKAGES.map((p, i) =>
    `<button class="tab ${i === state.pkg ? "active" : ""}" role="tab" aria-selected="${i === state.pkg}" data-pkg="${i}">${esc(p.tab)}</button>`).join("");
  $$("#pkg-tabs .tab").forEach(b => b.addEventListener("click", () => {
    state.pkg = +b.dataset.pkg;
    state.tier = "Standard";
    state.size = curTier().includedSize;
    state.rush = false;
    renderStorefront();
  }));
}

function renderPkgPanel() {
  const p = curPkg();
  const links = CFG.packageLinks[p.id];
  $("#pkg-panel").innerHTML = `
    <div class="pkg-head">
      <img src="assets/img/packages/pkg_${p.id.slice(-2)}.png?v=20261211" alt="${esc(p.name)} cover" loading="lazy">
      <div>
        <h3>${esc(p.name)}</h3>
        <p class="hook">“${esc(p.hook)}”</p>
        <p class="note" style="margin-top:8px">Service fees in USD. Delivery starts on receipt of complete inputs. Each started extra size block adds the displayed fee and one day; above two extra blocks a custom quote applies.</p>
      </div>
    </div>
    <div class="tier-grid">
      ${p.tiers.map(t => `
      <div class="card tier ${t.recommended ? "popular" : ""}">
        ${t.recommended ? '<span class="pop-badge">MOST POPULAR</span>' : ""}
        <div class="lvl">${t.level}</div>
        <h4>${esc(t.name)}</h4>
        <p class="brief">${esc(t.brief)}</p>
        <div class="price">${money(t.usd, 0)} <small>fixed · USD</small></div>
        <div class="meta">${t.days}-day delivery · ${t.revisions} revision round${t.revisions > 1 ? "s" : ""} · up to ${p.sizeFmt(t.includedSize)} included</div>
        <ul>${t.deliverables.map(d => `<li>${esc(d)}</li>`).join("")}</ul>
        <div class="incl"><strong>Included scope:</strong> ${esc(t.inclusions)}</div>
        <div class="excl"><b>Not included:</b> ${t.exclusions.map(esc).join(" · ")}</div>
        <div class="actions">
          <a class="btn btn-ghost btn-sm" href="assets/pdf/${p.id}_Menu.pdf?v=20261211" target="_blank" rel="noopener">Download 1-Page Menu (PDF)</a>
          <button class="btn ${t.recommended ? "btn-amber" : "btn-green"} btn-sm" data-lock="${t.level}">Lock Price via Email</button>
          <button class="btn btn-ghost btn-sm" type="button" data-quote-wechat="${t.level}">WeChat: ${esc(CFG.wechatId)}</button>
          <div class="platform-links">
            <a class="btn btn-ghost btn-sm" href="${esc(links.upwork)}" target="_blank" rel="noopener">Order on Upwork</a>
            <a class="btn btn-ghost btn-sm" href="${esc(links.fiverr)}" target="_blank" rel="noopener">Order on Fiverr</a>
          </div>
        </div>
      </div>`).join("")}
    </div>`;
  $$("#pkg-panel [data-lock], #pkg-panel [data-quote-wechat]").forEach(button => {
    button.addEventListener("click", () => {
      const tier = button.dataset.lock ?? button.dataset.quoteWechat;
      if (tier !== state.tier) {
        state.tier = tier;
        state.size = curTier().includedSize;
      }
      renderQuoteBar();
      openQuote(button.dataset.lock ? "email" : "wechat");
    });
  });
}

function renderQuoteBar() {
  const p = curPkg(), t = curTier(), s = p.slider;
  if (state.size < s.min || state.size > s.max) state.size = t.includedSize;
  const q = calcQuote(p, t, state.size, state.rush);
  $("#quote-bar").innerHTML = `
    <h3>10-Second Instant Quote, <span class="gold">${p.id}</span></h3>
    <div class="qb-grid">
      <div class="qb-tiers" role="group" aria-label="Tier">
        ${p.tiers.map(x => `<button class="${x.level === state.tier ? "active" : ""}" data-qtier="${x.level}">${x.level}</button>`).join("")}
      </div>
      <div class="qb-size">
        <label><span>${esc(p.sizeLabel)}</span><output id="qb-size-out">${p.sizeFmt(state.size)}</output></label>
        <input type="range" id="qb-range" min="${s.min}" max="${s.max}" step="${s.step}" value="${state.size}" aria-label="${esc(p.sizeLabel)}">
      </div>
      <label class="qb-rush"><input type="checkbox" id="qb-rush" ${state.rush ? "checked" : ""}> 48h rush (+${money(p.extras.rushUsd, 0)})</label>
      <div class="qb-out">
        ${q.custom
          ? `<div class="qp" style="color:var(--amber)">Custom Quote</div><div class="qd">Above ${p.extras.maxBlocks} extra size blocks, send drawings for a fixed price.</div>`
          : `<div class="qp" id="qb-price">${money(q.price, 0)}</div><div class="qd" id="qb-days">${q.days}-day delivery · fixed USD${q.blocks ? " · +" + q.blocks + " size block" + (q.blocks > 1 ? "s" : "") : ""}${q.rushApplied ? " · 48h rush applied" : ""}</div>`}
      </div>
    </div>
    <p class="qb-note" id="qb-note">${q.custom ? "Included size for this tier: " + p.sizeFmt(t.includedSize) + ". Each started extra block: +" + money(p.extras.blockUsd, 0) + " and +1 day." : (q.rushNote || "Included size for this tier: " + p.sizeFmt(t.includedSize) + ". Each started extra " + (p.unit === "USD" ? money(p.extras.blockSize, 0) : p.extras.blockSize.toLocaleString("en-US") + " SF") + ": +" + money(p.extras.blockUsd, 0) + " and +1 day (max " + p.extras.maxBlocks + " blocks).")}</p>
    <div class="qb-actions">
      <button class="btn btn-amber btn-sm" id="qb-lock">Lock Price via Email</button>
      <button class="btn btn-ghost btn-sm" type="button" id="qb-wechat">WeChat: ${esc(CFG.wechatId)}</button>
      <a class="btn btn-ghost btn-sm" href="assets/pdf/${p.id}_Menu.pdf?v=20261211" target="_blank" rel="noopener">Download ${p.id} Menu (PDF)</a>
    </div>`;
  $$("#quote-bar [data-qtier]").forEach(b => b.addEventListener("click", () => {
    state.tier = b.dataset.qtier;
    state.size = curTier().includedSize;
    renderQuoteBar();
  }));
  $("#qb-range").addEventListener("input", e => { state.size = +e.target.value; renderQuoteBar(); $("#qb-range").focus(); });
  $("#qb-rush").addEventListener("change", e => { state.rush = e.target.checked; renderQuoteBar(); });
  $("#qb-lock").addEventListener("click", () => openQuote("email"));
  $("#qb-wechat").addEventListener("click", () => openQuote("wechat"));
}

function renderStorefront() { renderPkgTabs(); renderPkgPanel(); renderQuoteBar(); }

/* ---------- Simulator A ---------- */
const simAState = { selected: new Set(SIM_A.packages.map(p => p.id)), dest: "KSA" };

function renderSimA() {
  const sel = SIM_A.packages.filter(p => simAState.selected.has(p.id));
  const fob = sel.reduce((a, p) => a + p.fob, 0);
  const ddp = sel.reduce((a, p) => a + p.ddp, 0);
  const local = sel.reduce((a, p) => a + p.local, 0);
  const saving = local - ddp;
  const pct = local > 0 ? saving / local * 100 : 0;
  const dest = SIM_A.destinations.find(d => d.id === simAState.dest);
  const vat = ddp * dest.vatRate;
  const all = sel.length === SIM_A.packages.length;
  const w = SIM_A.wholeVilla;

  $("#sim-a").innerHTML = `
    <h3>Direct Factory Export, DDP vs Local GCC Simulator</h3>
    <p class="desc">Measured on Case 10 · custom villa (3,068 SF). Toggle the eight export packages and the destination market.</p>
    <div class="check-grid">
      ${SIM_A.packages.map(p => `<label class="check ${simAState.selected.has(p.id) ? "on" : ""}"><input type="checkbox" data-simapkg="${p.id}" ${simAState.selected.has(p.id) ? "checked" : ""}> ${esc(p.name)}</label>`).join("")}
    </div>
    <div class="seg" role="group" aria-label="Destination">
      ${SIM_A.destinations.map(d => `<button class="${d.id === simAState.dest ? "active" : ""}" data-dest="${d.id}">${esc(d.label)}</button>`).join("")}
    </div>
    ${sel.length === 0 ? '<p class="note">Select at least one package to run the comparison.</p>' : `
    <table class="money-table">
      <tr><td>Selected packages (${sel.length}/8), Factory FOB</td><td>${money(fob)}</td></tr>
      <tr><td>Landed DDP to door<span class="small">Freight + insurance 8% FOB · duty 5% CIF · clearance 2% CIF</span></td><td>${money(ddp)}</td></tr>
      <tr><td>Equivalent local GCC procurement</td><td>${money(local)}</td></tr>
      <tr><td>Import VAT (${dest.id === "US" ? "state sales tax separate" : (dest.vatRate * 100) + "% " + (dest.id === "KSA" ? "ZATCA" : "FTA")})<span class="small">${esc(dest.vatNote)}</span></td><td>${dest.id === "US" ? "excluded" : money(vat)}</td></tr>
      ${dest.fx ? `<tr><td>DDP in ${dest.fx.code} @ ${dest.fx.rate}</td><td>${dest.fx.code} ${(ddp * dest.fx.rate).toLocaleString("en-US", { maximumFractionDigits: 0 })}</td></tr>` : ""}
      <tr class="total"><td>Basket saving (DDP vs local, pre-VAT)</td><td class="em">${money(saving)} (${pct.toFixed(2)}%)</td></tr>
    </table>
    ${all ? `
    <div class="headline-saving">
      <div class="big">Whole-villa material saving: ${money(w.saving)} (${w.savingPct}%)</div>
      <div class="cap">Full Type B reconciliation, upgrade deltas, common local materials and base-build credits included. Import VAT excluded (recoverable).</div>
    </div>
    <details open>
      <summary>Whole-villa reconciliation bridge</summary>
      <table class="money-table" style="margin-top:8px">
        <tr><td>8-package basket</td><td>${money(102137.70)} vs ${money(152915)}</td></tr>
        <tr><td>+ upgrade option deltas</td><td>+${money(w.optionDeltaDdp)} / +${money(w.optionDeltaLocal)}</td></tr>
        <tr><td>Exportable scope</td><td>${money(w.exportDdp)} vs ${money(w.exportLocal)}</td></tr>
        <tr><td>+ common local materials (both routes)</td><td>+${money(w.commonLocal)} → ${money(w.grossDdp)} vs ${money(w.grossLocal)}</td></tr>
        <tr><td>− base-build credit (both routes)</td><td>−${money(w.baseCredit)} → ${money(w.netDdp)} vs ${money(w.netLocal)}</td></tr>
        <tr class="total"><td>Net whole-villa saving</td><td class="em">${money(w.saving)} (${w.savingPct}%)</td></tr>
      </table>
    </details>` : `
    <div class="headline-saving">
      <div class="big">Selected-basket saving: ${money(saving)} (${pct.toFixed(2)}%)</div>
      <div class="cap">The headline whole-villa saving of ${money(w.saving)} (${w.savingPct}%) is measured on the full Type B scope, select all 8 packages to see the complete reconciliation.</div>
    </div>`}
    <p class="note" style="margin-top:12px">${esc(SIM_A.bridge)} Sample figures, not a project commitment.</p>`}
  `;
  $$("#sim-a [data-simapkg]").forEach(c => c.addEventListener("change", e => {
    const id = e.target.dataset.simapkg;
    if (e.target.checked) simAState.selected.add(id); else simAState.selected.delete(id);
    renderSimA();
  }));
  $$("#sim-a [data-dest]").forEach(b => b.addEventListener("click", () => { simAState.dest = b.dataset.dest; renderSimA(); }));
}

/* ---------- Simulator B ---------- */
const simBState = { jur: "KSA", epz: false };

function renderSimB() {
  const j = SIM_B.jurisdictions.find(x => x.id === simBState.jur);
  const epzOn = j.epz && simBState.epz;
  const rate = epzOn ? 0 : j.rate;
  const tax = epzOn ? 0 : j.tax;
  const total = epzOn ? SIM_B.net : j.total;
  const localTotal = epzOn ? SIM_B.net : j.fx.local;

  $("#sim-b").innerHTML = `
    <h3>Five-Jurisdiction FIDIC / SOPA / CIPAA Payment Engine</h3>
    <p class="desc">Measured on Case 11 · Facade package IPC #04. Revised contract ${money(SIM_B.contract.revised)} (original ${money(SIM_B.contract.original)} + VO ${money(SIM_B.contract.vo)}). One click applies a different jurisdiction's tax to the same certified net.</p>
    <div class="seg" role="group" aria-label="Jurisdiction">
      ${SIM_B.jurisdictions.map(x => `<button class="${x.id === simBState.jur ? "active" : ""}" data-jur="${x.id}">${esc(x.label)}<br><span style="font-weight:400;font-size:11px">${esc(x.sub)}</span></button>`).join("")}
    </div>
    ${j.epz ? `<label class="check ${epzOn ? "on" : ""}" style="margin-bottom:14px"><input type="checkbox" id="epz-toggle" ${epzOn ? "checked" : ""}> EPZ / bonded-zone exemption (0%)</label>` : ""}
    <table class="money-table">
      ${SIM_B.bridge.map(r => `<tr${r.sign === "=" ? ' class="total"' : ""}><td>${esc(r.label)}<span class="small">${esc(r.note)}</span></td><td>${r.sign === "−" ? "−" : ""}${money(Math.abs(r.value))}</td></tr>`).join("")}
    </table>
    <table class="money-table" style="margin-top:10px">
      <tr><td>${esc(j.label)}, ${epzOn ? "0% EPZ exemption" : (rate * 100) + "% tax"}<span class="small">${esc(j.authority)}</span></td><td>${money(tax)}</td></tr>
      <tr class="total"><td>Total receivable incl. tax</td><td class="em">${money(total)}</td></tr>
      <tr><td>In ${j.fx.code} @ ${j.fx.rate}</td><td>${j.fx.code} ${localTotal.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td></tr>
    </table>
    <ul class="rules-list">${j.rules.map(r => `<li>${esc(r)}</li>`).join("")}</ul>
    <p class="note" style="margin-top:12px"><strong class="gold">${SIM_B.mos.clause} MOS:</strong> ${SIM_B.mos.pct}% of CIF vested, this period +${money(SIM_B.mos.current)}, cumulative ${money(SIM_B.mos.cumulative)}. ${esc(SIM_B.mos.note)}</p>
    <span class="badge-reject">✕ ${SIM_B.rejected.ref} ${money(SIM_B.rejected.amount)} back-charge REJECTED, ${esc(SIM_B.rejected.note)}</span>
  `;
  $$("#sim-b [data-jur]").forEach(b => b.addEventListener("click", () => { simBState.jur = b.dataset.jur; renderSimB(); }));
  const epz = $("#epz-toggle");
  if (epz) epz.addEventListener("change", e => { simBState.epz = e.target.checked; renderSimB(); });
}

/* ---------- gallery & drawer ---------- */
let caseFilter = "all";

function renderCaseFilters() {
  $("#case-filters").innerHTML = CASE_FILTERS.map(f =>
    `<button class="tab ${f.id === caseFilter ? "active" : ""}" data-filter="${f.id}">${esc(f.label)}</button>`).join("");
  $$("#case-filters .tab").forEach(b => b.addEventListener("click", () => { caseFilter = b.dataset.filter; renderCaseFilters(); renderCaseGrid(); }));
}

function renderCaseGrid() {
  const list = CASES.filter(c => caseFilter === "all" || c.cat === caseFilter);
  $("#case-grid").innerHTML = list.map(c => `
    <button class="card case-card" data-case="${c.id}" aria-label="Open case ${c.id}">
      <img class="thumb" src="assets/img/cases/case_${c.id}.png" alt="${esc(c.title)}" loading="lazy">
      <div class="body">
        <span class="badge">${esc(c.badge)}</span>
        <h4>${esc(c.title)}</h4>
        <p class="res">${esc(c.result)}</p>
        <p class="open-hint">Click for metrics, file manifest &amp; live sample request →</p>
      </div>
    </button>`).join("");
  $$("#case-grid [data-case]").forEach(b => b.addEventListener("click", () => openDrawer(b.dataset.case)));
}

function openDrawer(id) {
  const c = CASES.find(x => x.id === id);
  $("#drawer").innerHTML = `
    <button class="close-x" data-close-drawer aria-label="Close">✕</button>
    <span class="badge" style="display:inline-block;background:var(--amber-soft);color:var(--amber);border:1px solid rgba(200,155,60,.4);font-size:11.5px;font-weight:700;border-radius:999px;padding:3px 10px">${esc(c.badge)} · Case ${c.id}</span>
    <h3 style="margin-top:10px">${esc(c.title)}</h3>
    <img src="assets/img/cases/case_${c.id}.png" alt="${esc(c.title)}">
    <p class="proof">${esc(c.proof)}</p>
    <h5>Key financial / audit metrics</h5>
    <table class="metric-table">${c.metrics.map(m => `<tr><td>${esc(m[0])}</td><td>${esc(m[1])}</td></tr>`).join("")}</table>
    <h5>Delivered file manifest</h5>
    <ul class="file-list">${c.files.map(f => `<li>${esc(f)}</li>`).join("")}</ul>
    <p class="note" style="margin-top:10px">Live Excel samples are shared privately after a short scope check, the public gallery never exposes the working models.</p>
    <div class="cta-block">
      <button class="btn btn-green" data-case-inquiry="${c.id}">Request Live Excel Sample &amp; Similar Project Quote</button>
      <button class="btn btn-ghost" data-case-pkg="${c.pkg}">See the matching fixed-price package (${c.pkg})</button>
    </div>`;
  $("#drawer").classList.add("show");
  $("#overlay").classList.add("show");
  document.body.style.overflow = "hidden";
  $("[data-close-drawer]").addEventListener("click", closeDrawer);
  $("[data-case-inquiry]").addEventListener("click", () => {
    openInquiry({
      ctx: `Case ${c.id} · live Excel sample + similar project quote`,
      subject: `Live Excel sample request, Case ${c.id}`,
      message: `Hi ${CFG.brand}, I reviewed Case ${c.id} (${c.title}) on your website.\n\nPlease send the live Excel sample for this project type and a fixed-price quote for a similar project.\n\nMy project: [type / location / approx. size]\nTarget deadline: [date]\n\nI can share drawings under NDA right away.`
    });
  });
  $("[data-case-pkg]").addEventListener("click", e => {
    const idx = PACKAGES.findIndex(p => p.id === e.target.dataset.casePkg);
    if (idx >= 0) {
      state.pkg = idx; state.tier = "Standard"; state.size = curTier().includedSize; state.rush = false;
      renderStorefront();
    }
    closeDrawer();
    $("#packages").scrollIntoView({ behavior: "smooth" });
  });
}

function closeDrawer() {
  $("#drawer").classList.remove("show");
  $("#overlay").classList.remove("show");
  document.body.style.overflow = "";
}
$("#overlay").addEventListener("click", closeDrawer);

/* ---------- inquiry modal ---------- */
const inquiry = $("#inquiry-modal");
const draft = $("#modal-msg");
const manual = $("#manual-copy");
const copyStatus = $("#modal-status");
const wechatLabel = $("#modal-wechat-id");
let previousFocus;
let inquiryVersion = 0;

function openQuote(channel) {
  const pkg = curPkg(), tier = curTier();
  const quote = calcQuote(pkg, tier, state.size, state.rush);
  const amount = quote.custom ? "Custom quote" : money(quote.price, 0) + " USD · " + quote.days + " days";
  openInquiry({
    ctx: [pkg.id, tier.level, pkg.sizeFmt(state.size), amount].join(" · "),
    subject: "Fixed-price order, " + pkg.id + " " + tier.level,
    message: quoteMessage(pkg, tier, quote),
    channel
  });
}

function openInquiry({ ctx, subject, message, channel }) {
  inquiryVersion++;
  previousFocus = document.activeElement;
  $("#modal-ctx").textContent = ctx;
  $("#modal-title").textContent = channel === "wechat" ? "Continue on WeChat" : "Your inquiry is ready";
  draft.value = message;
  inquiry.dataset.subject = subject;
  copyStatus.textContent = "";
  manual.hidden = true;
  wechatLabel.textContent = "WeChat ID: " + CFG.wechatId;
  const direct = $("#modal-direct-email");
  direct.textContent = CFG.email;
  syncModalLinks();
  inquiry.showModal();
  document.body.style.overflow = "hidden";
  if (channel === "email") window.location.href = $("#modal-mail").href;
  if (channel === "wechat") void copyWeChat();
}

function syncModalLinks() {
  const address = mailLink(inquiry.dataset.subject, draft.value);
  $("#modal-direct-email").href = address;
  $("#modal-mail").href = address;
}

async function copyInquiryText(text) {
  const version = inquiryVersion;
  manual.hidden = true;
  try {
    await navigator.clipboard.writeText(text);
    return inquiry.open && version === inquiryVersion ? true : null;
  } catch {
    if (!inquiry.open || version !== inquiryVersion) return null;
    manual.value = text;
    manual.hidden = false;
    manual.focus();
    manual.select();
    if (document.execCommand?.("copy")) {
      manual.hidden = true;
      return true;
    }
    return false;
  }
}

async function copyWeChat() {
  const result = await copyInquiryText(CFG.wechatId);
  if (result === null) return;
  wechatLabel.textContent = "WeChat ID: " + CFG.wechatId + (result ? " (Copied, Add on WeChat for Instant Scope Check)" : "");
  copyStatus.textContent = result ? "WeChat ID copied." : "Select and copy the WeChat ID shown below.";
}

draft.addEventListener("input", syncModalLinks);
$("[data-close-modal]").addEventListener("click", () => inquiry.close());
inquiry.addEventListener("click", e => { if (e.target === inquiry) inquiry.close(); });
inquiry.addEventListener("close", () => {
  if (!$("#drawer").classList.contains("show")) document.body.style.overflow = "";
  previousFocus?.focus();
});
$("#modal-wechat").addEventListener("click", copyWeChat);
$("#modal-copy").addEventListener("click", async () => {
  const text = ["To: " + CFG.email, "Subject: " + inquiry.dataset.subject, "", draft.value].join("\n");
  const result = await copyInquiryText(text);
  if (result !== null) copyStatus.textContent = result ? "Email address, subject and quote copied." : "Copy the selected address and draft below.";
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && !inquiry.open && $("#drawer").classList.contains("show")) closeDrawer();
});
$$("#inquiry-modal button").forEach(button => {
  button.addEventListener("blur", () => { if (manual.hidden) manual.value = ""; });
});
$("[data-wechat]").textContent = "WeChat: " + CFG.wechatId;
$("[data-wechat]").addEventListener("click", () => openQuote("wechat"));

/* generic scope-check buttons */
$$("[data-inquiry='scope-check']").forEach(b => b.addEventListener("click", () => openInquiry({
  ctx: "Free 12-hour scope check & fixed-price lock",
  subject: "Free 12h scope check, fixed-price request",
  message: `Hi ${CFG.brand}, I'd like the free 12-hour scope check and a locked fixed price.\n\nProject type: [villa / office TI / hospital / hotel / subcontract claim …]\nLocation & market: [US / AU / KSA / UAE / SEA]\nApprox. size: [SF or m² / revised contract value]\nInterested package: [PKG_01 / PKG_02 / PKG_03 / PKG_04 / not sure]\nDeadline: [date]\n\nI can send drawings or the subcontract immediately. Please confirm the scope boundary and fixed price.`
})));

/* ---------- executive video showcase theater ---------- */
function initShowcaseTheater() {
  const video = $("#showcase-video");
  const playOverlay = $("#showcase-play-overlay");
  const pills = $$("#stage-jump-bar .stage-pill");
  const statusEl = $("#showcase-active-stage");
  const emailBtn = $("#showcase-email-btn");
  const wechatBtn = $("#showcase-wechat-btn");
  const toastEl = $("#showcase-copy-toast");

  if (emailBtn) {
    emailBtn.textContent = `Email: ${CFG.email}`;
    emailBtn.addEventListener("click", () => openInquiry({
      ctx: "Free 12-Hour Leak & Scope Check (Mandarin & English Supported)",
      subject: "Free 12-Hour Leak & Scope Check, Drawings / Disputed IPC",
      message: `Hi ${CFG.brand}, I watched the Whole-Process Dynamic Cost Control showcase and want a Free 12-Hour Leak & Scope Check.\n\nProject / Claim Type: [tender takeoff / villa factory-direct DDP / FIDIC IPC & back-charge defense / development VE]\nMarket: [US / AU / KSA / UAE / SEA]\nLanguage preference: [English / Mandarin]\nDeadline: [date]\n\nI am ready to send drawings or IPC documents under NDA.`
    }));
  }

  if (wechatBtn) {
    wechatBtn.textContent = `Copy WeChat: ${CFG.wechatId}`;
    wechatBtn.addEventListener("click", async () => {
      let copied = false;
      try {
        await navigator.clipboard.writeText(CFG.wechatId);
        copied = true;
      } catch {
        const tmp = document.createElement("textarea");
        tmp.value = CFG.wechatId;
        tmp.setAttribute("readonly", "");
        tmp.style.position = "fixed";
        tmp.style.opacity = "0";
        document.body.appendChild(tmp);
        tmp.select();
        copied = Boolean(document.execCommand?.("copy"));
        document.body.removeChild(tmp);
      }
      if (copied) {
        wechatBtn.textContent = `✓ Copied: ${CFG.wechatId}`;
        if (toastEl) toastEl.textContent = `✓ WeChat ID ${CFG.wechatId} copied, add on WeChat for direct Mandarin / English briefing.`;
        window.setTimeout(() => { wechatBtn.textContent = `Copy WeChat: ${CFG.wechatId}`; }, 3500);
      } else {
        openInquiry({
          ctx: "Direct WeChat Consultation (Mandarin & English Supported)",
          subject: "WeChat Inquiry, Free 12-Hour Leak & Scope Check",
          message: `Hi ${CFG.brand}, Adding WeChat ID ${CFG.wechatId} for a Free 12-Hour Leak & Scope Check.`,
          channel: "wechat"
        });
      }
    });
  }

  if (!video) return;

  function hideOverlay() {
    if (playOverlay) playOverlay.classList.add("hidden");
  }
  function showOverlay() {
    if (playOverlay) playOverlay.classList.remove("hidden");
  }

  if (playOverlay) {
    playOverlay.addEventListener("click", () => {
      hideOverlay();
      video.muted = false;
      const p = video.play?.();
      if (p && typeof p.catch === "function") p.catch(() => {});
    });
  }

  video.addEventListener("play", hideOverlay);
  video.addEventListener("ended", showOverlay);

  if (!pills.length) return;

  const stops = pills.map(btn => ({
    btn,
    time: parseFloat(btn.dataset.jump),
    name: btn.dataset.stageName || btn.textContent.trim()
  }));

  function setActivePill(targetBtn, label) {
    pills.forEach(b => b.classList.toggle("active", b === targetBtn));
    if (statusEl && label) {
      statusEl.textContent = `Now viewing: ${label}`;
      statusEl.classList.add("active");
    }
  }

  function jumpTo(stop) {
    hideOverlay();
    setActivePill(stop.btn, stop.name);
    const applySeek = () => {
      video.muted = false;
      try { video.currentTime = stop.time; } catch {}
      const p = video.play?.();
      if (p && typeof p.catch === "function") p.catch(() => {});
    };
    if (video.readyState >= 1) {
      applySeek();
    } else {
      video.addEventListener("loadedmetadata", applySeek, { once: true });
      video.load();
    }
  }

  stops.forEach(stop => {
    stop.btn.addEventListener("click", () => jumpTo(stop));
  });

  video.addEventListener("timeupdate", () => {
    const t = video.currentTime;
    let active = null;
    for (let i = stops.length - 1; i >= 0; i--) {
      if (t >= stops[i].time - 0.15) {
        active = stops[i];
        break;
      }
    }
    if (active) {
      setActivePill(active.btn, active.name);
    } else {
      pills.forEach(b => b.classList.remove("active"));
      if (statusEl) {
        statusEl.textContent = "Intro · Profit-Leak Diagnostics";
        statusEl.classList.remove("active");
      }
    }
  });
}

/* ---------- boot ---------- */
state.size = curTier().includedSize;
initShowcaseTheater();
renderStorefront();
renderSimA();
renderSimB();
renderCaseFilters();
renderCaseGrid();
