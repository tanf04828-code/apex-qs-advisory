const CFG = window.SITE_CONFIG;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const money = (n, dec = 2) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const mailLink = (subject, body) => `mailto:${CFG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;


$$("[data-brand]").forEach(el => { if (!el.querySelector("b")) el.textContent = CFG.brand; });
$$('[data-link="linkedin"]').forEach(link => { link.href = CFG.linkedinUrl; });
$$('[data-link="email"]').forEach(link => {
  link.href = "mailto:" + CFG.email;
  link.textContent = "Email · " + CFG.email;
});
$$("[data-wechat]").forEach(button => { button.textContent = "WeChat · " + CFG.wechatId; });

const state = { pkg: 0, tier: "Standard", size: 0, rush: false };
const curPkg = () => PACKAGES[state.pkg];
const curTier = () => curPkg().tiers.find(t => t.level === state.tier);

function calcQuote(pkg, tier, size, rush) {
  if (pkg.id === "PKG_03") {
    return {
      custom: false,
      price: tier.usd,
      days: tier.days,
      blocks: 0,
      rushApplied: false,
      rushNote: "Factory services use their dedicated scope and travel terms; generic rush and size-block surcharges are not applied.",
      rushEligible: false
    };
  }

  const ex = pkg.extras;
  const blocks = Math.ceil(Math.max(0, size - tier.includedSize) / ex.blockSize);
  if (blocks > ex.maxBlocks) return { custom: true, blocks };
  let price = tier.usd + blocks * ex.blockUsd;
  let days = tier.days + blocks * ex.blockDays;
  let rushApplied = false, rushNote = "";
  const rushEligible = tier.level !== "Premium" && blocks === 0;
  if (rush) {
    if (!rushEligible) rushNote = "48h rush applies to Basic / Standard at the included size with no extra size blocks.";
    else if (tier.days <= 2) rushNote = "Standard timing already applies. No surcharge.";
    else { price += ex.rushUsd; days = 2; rushApplied = true; }
  }
  return { custom: false, price, days, blocks, rushApplied, rushNote, rushEligible };
}

function quoteMessage(pkg, tier, q) {
  const sizeStr = pkg.sizeFmt(pkg.id==="PKG_03" ? 1 : state.size);
const delivery = q.days === null
  ? tier.deliveryLabel
  : `${q.days} business day(s) from complete inputs`;

const rushText = pkg.id === "PKG_03"
  ? "Not applicable"
  : (q.rushApplied ? "Yes (+" + money(pkg.extras.rushUsd, 0) + ")" : "No");

const travel = pkg.travelTerms
  ? `\nTravel terms: ${pkg.travelTerms.summary}`
  : "";


  if (q.custom) {
    return `Hi ${CFG.brand}, I need a custom fixed-price quote.\n\nPackage: ${pkg.id}, ${pkg.name}\nTier: ${tier.level} (${tier.name})\nProject size: ${sizeStr} (above the two extra size blocks)\n\nPlease confirm scope and send a fixed price. I can share drawings / contract documents immediately.`;
  }
  return `Hi ${CFG.brand}, I would like to discuss this fixed-price scope.\n\nPackage: ${pkg.id}, ${pkg.name}\nTier: ${tier.level}, ${tier.name}\nProject size: ${sizeStr}\n48h rush: ${rushText}\nEstimated fixed price: ${money(q.price, 0)} USD\nDelivery: ${delivery}${travel}${pkg.id==="PKG_03" ? "\n"+tier.inclusions+"\nFactory city and decision date: " : ""}\n\nPlease confirm the scope, timing and next steps.`;
}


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

function contactActions(pkg, tier, bar = false) {
  const level = esc(tier.level);
  const primary = bar || tier.recommended || pkg.id === "PKG_03" ? "btn-amber" : "btn-green";
  return `
    <button type="button" class="btn ${primary} btn-sm" data-lock="${level}" ${bar ? 'id="qb-lock"' : ""}>Discuss by email</button>
    <a class="btn btn-ghost btn-sm" href="${esc(CFG.linkedinUrl)}" data-link="linkedin" target="_blank" rel="noopener noreferrer">Message on LinkedIn ↗</a>
    <button type="button" class="btn btn-ghost btn-sm" data-quote-wechat="${level}" ${bar ? 'id="qb-wechat"' : ""}>WeChat: ${esc(CFG.wechatId)}</button>
    <a class="btn btn-ghost btn-sm menu-download" href="assets/pdf/${pkg.id}_Menu.pdf" target="_blank" rel="noopener">Download 1-Page Menu (PDF)</a>`;
}

$$("[data-factory-tier]").forEach(container => {
  const tier = PKG_03_COMPLETE.tiers.find(t => t.level === container.dataset.factoryTier);
  container.innerHTML = contactActions(PKG_03_COMPLETE, tier);
});

function renderPkgPanel() {
  const p = curPkg();
  if (p.id === "PKG_03") {
    $("#pkg-panel").innerHTML = `
      <div class="pkg-head">
        <a href="assets/pdf/PKG_03_Menu.pdf"><img src="assets/img/packages/pkg_03.png" alt="China factory service menu"></a>
        <div><h3>${esc(p.name)}</h3><p>Independent Client-Side Fee · No Factory Kickbacks</p></div>
      </div>
      <div class="visitgrid">${$("#visits").innerHTML}</div>`;
    return;
  }
  $("#pkg-panel").innerHTML = `
    <div class="pkg-head">
      <img src="assets/img/packages/pkg_${p.id.slice(-2)}.png" alt="${esc(p.name)} cover" loading="lazy">
      <div>
        <h3>${esc(p.name)}</h3>
        <p class="hook">“${esc(p.hook)}”</p>
        <p class="note" style="margin-top:8px">Service fees in USD. Delivery starts on receipt of complete inputs. Each started extra size block adds the displayed fee and one day; above two extra blocks a custom quote applies.</p>
      </div>
    </div>
    <div class="tier-grid">
      ${p.tiers.map(t => `
      <div class="card tier ${t.recommended ? "popular" : ""}">
        ${t.recommended ? '<span class="pop-badge">STANDARD</span>' : ""}
        <div class="lvl">${t.level}</div>
        <h4>${esc(t.name)}</h4>
        <p class="brief">${esc(t.brief)}</p>
        <div class="price">${money(t.usd, 0)} <small>fixed · USD</small></div>
        <div class="meta">${t.days}-day delivery · ${t.revisions} revision round${t.revisions > 1 ? "s" : ""} · up to ${p.sizeFmt(t.includedSize)} included</div>
        <ul>${t.deliverables.map(d => `<li>${esc(d)}</li>`).join("")}</ul>
        <div class="incl"><strong>Included scope:</strong> ${esc(t.inclusions)}</div>
        <div class="excl"><b>Not included:</b> ${t.exclusions.map(esc).join(" · ")}</div>
        <div class="actions">${contactActions(p, t)}</div>
      </div>`).join("")}
    </div>`;
}

function renderQuoteBar() {
  const p = curPkg(), t = curTier(), s = p.slider;
  const tiers = p.tiers.map(x => `<button type="button" class="${x.level === state.tier ? "active" : ""}" aria-pressed="${x.level === state.tier}" data-qtier="${x.level}">${x.level}</button>`).join("");
  const actions = `<div class="qb-actions">${contactActions(p, t, true)}</div>`;
  if (p.id === "PKG_03") {
    $("#quote-bar").innerHTML = `
      <h3>Factory service fee</h3>
      <div class="qb-grid factory-fee">
        <div class="qb-tiers" role="group" aria-label="Tier">${tiers}</div>
        <div>${esc(t.name)}</div>
        <div class="qb-out"><div class="qp" id="qb-price">${money(t.usd, 0)}</div>
        <div class="qd">Fixed USD · ${esc(t.deliveryLabel)}</div></div>
      </div>${actions}`;
    return;
  }
  if (state.size < s.min || state.size > s.max) state.size = t.includedSize;
  const q = calcQuote(p, t, state.size, state.rush);
  $("#quote-bar").innerHTML = `
    <h3>Estimate your fee, <span class="gold">${p.id}</span></h3>
    <div class="qb-grid">
      <div class="qb-tiers" role="group" aria-label="Tier">
        ${tiers}
      </div>
      <div class="qb-size">
        <label><span>${esc(p.sizeLabel)}</span><output id="qb-size-out">${p.sizeFmt(state.size)}</output></label>
        <input type="range" id="qb-range" min="${s.min}" max="${s.max}" step="${s.step}" value="${state.size}" aria-label="${esc(p.sizeLabel)}">
      </div>
      <label class="qb-rush"><input type="checkbox" id="qb-rush" ${state.rush ? "checked" : ""}> 48h rush (+${money(p.extras.rushUsd, 0)})</label>
      <div class="qb-out">
        ${q.custom
          ? `<div class="qp" style="color:#f2c981">Custom Quote</div><div class="qd">Above ${p.extras.maxBlocks} extra size blocks, send drawings for a fixed price.</div>`
          : `<div class="qp" id="qb-price">${money(q.price, 0)}</div><div class="qd" id="qb-days">${q.days}-day delivery · fixed USD${q.blocks ? " · +" + q.blocks + " size block" + (q.blocks > 1 ? "s" : "") : ""}${q.rushApplied ? " · 48h rush applied" : ""}</div>`}
      </div>
    </div>
    <p class="qb-note" id="qb-note">${q.custom ? "Included size for this tier: " + p.sizeFmt(t.includedSize) + ". Each started extra block: +" + money(p.extras.blockUsd, 0) + " and +1 day." : (q.rushNote || "Included size for this tier: " + p.sizeFmt(t.includedSize) + ". Each started extra " + (p.unit === "USD" ? money(p.extras.blockSize, 0) : p.extras.blockSize.toLocaleString("en-US") + " SF") + ": +" + money(p.extras.blockUsd, 0) + " and +1 day (max " + p.extras.maxBlocks + " blocks).")}</p>
    ${actions}`;
  $("#qb-range").addEventListener("input", e => { state.size = +e.target.value; renderQuoteBar(); $("#qb-range").focus(); });
  $("#qb-rush").addEventListener("change", e => { state.rush = e.target.checked; renderQuoteBar(); });
}

$("#quote-bar").addEventListener("click", event => {
  const choice = event.target.closest("[data-qtier]");
  if (!choice) return;
  state.tier = choice.dataset.qtier;
  state.size = curTier().includedSize;
  renderQuoteBar();
  $(`#quote-bar [data-qtier="${state.tier}"]`).focus({ preventScroll: true });
});

document.addEventListener("click", event => {
  const button = event.target.closest("[data-lock], [data-quote-wechat]");
  if (!button) return;
  const channel = button.dataset.lock ? "email" : "wechat";
  const level = button.dataset.lock ?? button.dataset.quoteWechat;
  if (button.closest("#visits")) {
    const pkg = PKG_03_COMPLETE;
    const plan = pkg.tiers.find(t => t.level === level);
    const q = calcQuote(pkg, plan, 1, false);
    openInquiry({ctx: plan.name + " · " + money(q.price, 0), subject: plan.name,
      message: quoteMessage(pkg, plan, q), channel});
    return;
  }
  if (state.tier !== level) {
    state.tier = level;
    state.size = curTier().includedSize;
    renderQuoteBar();
  }
  openQuote(channel);
});

function renderStorefront() { renderPkgTabs(); renderPkgPanel(); renderQuoteBar(); }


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
      <tr><td>Landed DDP to door<span class="small">Freight + insurance 8% FOB · duty 5% CIF · clearance 2% CIF · sum of rounded package values</span></td><td>${money(ddp)}</td></tr>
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
    <span class="badge" style="display:inline-block;background:rgba(200,155,60,.14);color:#f2c981;border:1px solid rgba(200,155,60,.4);font-size:11.5px;font-weight:700;border-radius:999px;padding:3px 10px">${esc(c.badge)} · Case ${c.id}</span>
    <h3 style="margin-top:10px">${esc(c.title)}</h3>
    <img src="assets/img/cases/case_${c.id}.png" alt="${esc(c.title)}">
    <p class="proof">${esc(c.proof)}</p>${c.paper?'<a class="btn btn-amber" href="'+c.paper+'">Read case paper (PDF)</a>':""}
    <h5>Key financial / audit metrics</h5>
    <table class="metric-table">${c.metrics.map(m => `<tr><td>${esc(m[0])}</td><td>${esc(m[1])}</td></tr>`).join("")}</table>
    <h5>Supporting working files (shared privately after scope check; summary PDFs bundled where linked)</h5>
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
  const amount = quote.custom ? "Custom quote" : money(quote.price, 0) + " USD · " + (quote.days === null ? tier.deliveryLabel : quote.days+" business days");
  openInquiry({
    ctx: [pkg.id, tier.level, pkg.sizeFmt(state.size), amount].join(" · "),
    subject: "Scope enquiry, " + pkg.id + " " + tier.level,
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
  if (channel === "email") $("#modal-mail").click();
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
  wechatLabel.textContent = "WeChat ID: " + CFG.wechatId + (result ? " (copied)" : "");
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
$$("[data-wechat]").forEach(b=>b.addEventListener("click",()=>openInquiry({ctx:"China supply and QS services",subject:"Scope enquiry",message:"Hi Frank, I would like to discuss a project.",channel:"wechat"})));
$$("[data-inquiry='scope-check']").forEach(b => b.addEventListener("click", () => openInquiry({
  ctx: "Project scope check & fixed-price lock",
  subject: "Project scope check, fixed-price request",
  message: `Hi ${CFG.brand}, I'd like the initial scope check and a locked fixed price.\n\nProject type: [villa / office TI / hospital / hotel / subcontract claim …]\nLocation & market: [US / AU / KSA / UAE / SEA]\nApprox. size: [SF or m² / revised contract value]\nInterested package: [PKG_01 / PKG_02 / PKG_03 / PKG_04 / not sure]\nDeadline: [date]\n\nI can send drawings or the subcontract immediately. Please confirm the scope boundary and fixed price.`
})));


state.size = curTier().includedSize;

renderStorefront();
renderSimA();
renderSimB();
renderCaseFilters();
renderCaseGrid();

function steelCost(kg, kit, loss, rate, hardware) {
 const stock = Math.max(5000,Math.round((kg-kit)*(1+loss)*100)/100);
 return Math.round((stock*rate/1000+kit*hardware)*100)/100;
}
function recalcSteel() {
 const rates=[$("#cfs").valueAsNumber,$("#red").valueAsNumber];
 if(rates.some(v=>!Number.isFinite(v)||v<0)){
 $("#gap").textContent="Enter two non-negative rates.";
 $("#cfs-total").textContent=$("#red-total").textContent="N/A";
 return;
 }
 const c=steelCost(9316.50,112.32,.04,rates[0],4);
 const r=steelCost(9817.49,187,.06,rates[1],3.50);
 $("#cfs-total").textContent=money(c);
 $("#red-total").textContent=money(r);
 $("#gap").textContent=c===r?"Equal FOB costs":(c>r?"Red iron":"CFS")+" is "+money(Math.abs(c-r))+" lower at the port.";
}
["#cfs","#red"].forEach(s=>$(s).addEventListener("input",recalcSteel));
recalcSteel();
