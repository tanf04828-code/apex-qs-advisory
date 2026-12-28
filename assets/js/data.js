


const PACKAGES = [
  {
    id: "PKG_01",
    tab: "PKG_01 · US / AU / UK / EU Takeoff / BOQ / Audit",
    name: "US, AU, UK & EU Takeoff, BOQ and Pre-Bid Audit",
    hook: "I separate net quantities, waste and order quantities by trade.",
    unit: "SF",
    sizeLabel: "Measured project area (SF)",
    slider: { min: 500, max: 8000, step: 100 },
    sizeFmt: v => v.toLocaleString("en-US") + " SF",
    extras: { blockSize: 1000, blockUsd: 110, blockDays: 1, maxBlocks: 2, rushUsd: 190 },
    tiers: [
      {
        level: "Basic", usd: 195, days: 2, revisions: 1, includedSize: 2500,
        name: "Verified Takeoff & Unpriced Bid Sheet",
        brief: "Net, waste and order quantities in Excel, with color-coded takeoff plans.",
        deliverables: ["Unpriced bid sheet with net, waste and order quantity formulas", "Color-coded vector takeoff PDF"],
        inclusions: "One residential scope up to 2,500 SF / 230 m² or one agreed trade within the base allowance.",
        exclusions: ["Rate build-up", "Tender audit"]
      },
      {
        level: "Standard", usd: 590, days: 4, revisions: 2, includedSize: 5000, recommended: true,
        name: "Full-Scope Priced CSI/BOQ Cost Model",
        brief: "Priced cost model, unpriced tender sheet, marked-up plans and a cost summary.",
        deliverables: ["Priced regional cost model with adjustable GC overhead and profit", "Unpriced bid sheet", "Color-coded vector takeoff PDF", "Cost metrics summary"],
        inclusions: "One house, duplex or office TI up to 5,000 SF / 465 m².",
        exclusions: ["RFI register and VE study"]
      },
      {
        level: "Premium", usd: 1290, days: 6, revisions: 2, includedSize: 5000,
        name: "Priced Estimate, Pre-Bid Audit & RFIs",
        brief: "Priced estimate plus drawing conflicts, tender RFIs and five to eight VE options.",
        deliverables: ["All Standard deliverables", "Drawing vs schedule discrepancy matrix", "Pre-bid RFI log", "PDF report with 5-8 practical VE options"],
        inclusions: "One Standard-sized project; one coordinated tender issue.",
        exclusions: ["Engineering sign-off", "Guarantee of contractor buyout"]
      }
    ]
  },
  {
    id: "PKG_02",
    tab: "PKG_02 · FIDIC IPC / MOS / VO Claims",
    name: "Interim Payments & Variations",
    hook: "Can the reviewer follow this month's claimed progress back to approved WIRs?",
    unit: "USD",
    sizeLabel: "Revised subcontract value (USD)",
    slider: { min: 250000, max: 4500000, step: 50000 },
    sizeFmt: v => "$" + v.toLocaleString("en-US"),
    extras: { blockSize: 500000, blockUsd: 150, blockDays: 1, maxBlocks: 2, rushUsd: 250 },
    tiers: [
      {
        level: "Basic", usd: 290, days: 2, revisions: 1, includedSize: 1000000,
        name: "IPC, MOS & Variation Workbook",
        brief: "Reusable IPC, MOS and variation workbook configured for one contract and jurisdiction.",
        deliverables: ["IPC, MOS & Variation Workbook", "Advance recovery and retention cap controls", "KSA ZATCA / UAE FTA VAT controls; SG SOPA and MY CIPAA claim settings with separate tax inputs"],
        inclusions: "One subcontract, one jurisdiction. Sample defaults: 80% eligible MOS and a 5% retention ceiling; confirm against contract.",
        exclusions: ["Measured current claim", "Service of notice"]
      },
      {
        level: "Standard", usd: 850, days: 4, revisions: 2, includedSize: 3000000, recommended: true,
        name: "Monthly IPC Dossier & WIR Redline Package",
        brief: "Measured BOQ, A3 WIR markups, payment claim cover and sign-off summary for one period.",
        deliverables: ["One measured monthly BOQ and IPC ledger", "A3 color progress and WIR redlines PDF", "Payment claim cover in the selected contract or statutory format", "Certification and sign-off summary"],
        inclusions: "One period, one subcontract, one coordinated WIR register.",
        exclusions: ["New-rate VO substantiation", "Adjudication"]
      },
      {
        level: "Premium", usd: 1650, days: 6, revisions: 2, includedSize: 3000000,
        name: "Monthly Claim, Variation Rates & Deduction Review",
        brief: "IPC dossier, one new-rate VO, change markups, deduction rebuttal and a draft notice.",
        deliverables: ["All Standard deliverables", "Clause 13 star-rate VO build-up", "Red and green revision-cloud plans", "English rebuttal for one back-charge", "Draft rights-reservation notice (20.1 / 20.2 wording)"],
        inclusions: "One period, one disputed deduction and one new-rate variation. Confirm FIDIC edition and amendments.",
        exclusions: ["Legal representation", "Filing or service of claims"]
      }
    ]
  },
null,
  {
    id: "PKG_04",
    tab: "PKG_04 · Feasibility / Cost Plan / VE",
    name: "Development Cost Planning & VE",
    hook: "I test which design assumptions move the development budget.",
    unit: "SF",
    sizeLabel: "Gross priced area (GSF)",
    slider: { min: 10000, max: 325000, step: 5000 },
    sizeFmt: v => v.toLocaleString("en-US") + " GSF",
    extras: { blockSize: 25000, blockUsd: 190, blockDays: 1, maxBlocks: 2, rushUsd: 340 },
    tiers: [
      {
        level: "Basic", usd: 490, days: 3, revisions: 1, includedSize: 50000,
        name: "Independent Cost Red-Flag & VE Opportunity Audit",
        brief: "Two-page board brief on omissions, duplicate costs and five prioritised VE opportunities.",
        deliverables: ["Review of one estimate or contractor quote", "Top five VE opportunities and cost red flags", "Two-page board briefing PDF"],
        inclusions: "One existing cost plan and one design scenario.",
        exclusions: ["Detailed takeoff", "Financial model"]
      },
      {
        level: "Standard", usd: 1450, days: 6, revisions: 2, includedSize: 150000, recommended: true,
        name: "Schematic Multi-Discipline Cost Plan or Preliminary Pro Forma",
        brief: "Choose a schematic cost plan or preliminary pro forma with benchmarks and sensitivity.",
        deliverables: ["One multi-discipline cost plan OR one preliminary pro forma", "Cost per GSF, key or unit metrics", "Sensitivity range and assumptions register"],
        inclusions: "Choose one model from the two alternatives. One scheme and one use mix.",
        exclusions: ["Both Standard alternatives in one order", "Phased debt model"]
      },
      {
        level: "Premium", usd: 2950, days: 10, revisions: 2, includedSize: 250000,
        name: "Feasibility, Debt Cash Flow & Value Review",
        brief: "Phased capex, equity and debt cash flow, sensitivity tests, TVD and a board report.",
        deliverables: ["Multi-tab feasibility, quantities and phased capex workbook", "Equity-first and senior debt cash flow waterfall", "Sensitivity stress tests", "TVD and VE reconciliation", "Executive investment report PDF"],
        inclusions: "One development scenario and one debt facility plus agreed sensitivities.",
        exclusions: ["Valuation opinion", "Lender approval or investment advice"]
      }
    ]
  }
];

const SIM_A = {
  packages: [
    { id: "millwork",  name: "Architectural Millwork",      fob: 24800, ddp: 28658.88, local: 43500 },
    { id: "porcelain", name: "Porcelain & Stone",           fob: 16400, ddp: 18951.84, local: 27200 },
    { id: "courtyard", name: "Courtyard Stone",             fob: 6850,  ddp: 7915.86,  local: 12100 },
    { id: "sanitary",  name: "Sanitaryware",                fob: 9650,  ddp: 11151.54, local: 16200 },
    { id: "lighting",  name: "Lighting",                    fob: 6450,  ddp: 7453.62,  local: 11800 },
    { id: "controls",  name: "Controls (KNX)",              fob: 3170,  ddp: 3663.25,  local: 6030 },
    { id: "hvac",      name: "HVAC / Appliances",           fob: 2565,  ddp: 2964.11,  local: 4585 },
    { id: "elevator",  name: "Residential Elevator",        fob: 18500, ddp: 21378.60, local: 31500 }
  ],
  bridge: "Landed DDP bridge: freight + insurance 8% of FOB, import duty 5% of CIF, clearance & door delivery 2% of CIF (×1.1556).",
  destinations: [
    { id: "US",  label: "United States", vatRate: 0,    vatNote: "State sales tax applies at destination and is quoted separately.", fx: null },
    { id: "KSA", label: "KSA · 15% VAT", vatRate: 0.15, vatNote: "15% ZATCA import VAT, recoverable input tax, shown separately from DDP.", fx: { code: "SAR", rate: 3.75 } },
    { id: "UAE", label: "UAE · 5% VAT",  vatRate: 0.05, vatNote: "5% FTA import VAT, recoverable input tax, shown separately from DDP.", fx: { code: "AED", rate: 3.6725 } }
  ],

  wholeVilla: {
    optionDeltaDdp: 2760.48, optionDeltaLocal: 1997.94,
    exportDdp: 104898.18, exportLocal: 154912.94,
    commonLocal: 25858.19, grossDdp: 130756.37, grossLocal: 180771.13,
    baseCredit: 17411.69, netDdp: 113344.68, netLocal: 163359.44,
    saving: 50014.76, savingPct: 27.67
  }
};

const SIM_B = {
  net: 745047.35,
  contract: { original: 2760208.00, vo: 116080.00, revised: 2876288.00 },
  bridge: [
    { label: "Gross valuation this period", note: "Measured 779,449.00 + VO 71,706.00 + MOS 43,000.00", value: 894155.00, sign: "" },
    { label: "Less retention", note: "10% per IPC; 5% cap 143,814.40 already reached, this period protects 77,081.10 of cash flow", value: -12334.40, sign: "−" },
    { label: "Less advance recovery", note: "15% of gross valuation; advance balance from 414,031.20", value: -134123.25, sign: "−" },
    { label: "Less agreed back-charge", note: "Agreed reconciliation item", value: -2650.00, sign: "−" },
    { label: "Net certified before tax", note: "IPC #04 payable basis", value: 745047.35, sign: "=" }
  ],
  rejected: { ref: "BC-014", amount: 21450.00, note: "LET-047 records the disputed item separately from the certificate." },
  mos: { clause: "FIDIC 14.5", pct: 80, current: 43000.00, cumulative: 209800.00, note: "80% of CIF value vested for containerised materials on site; reversed on installation to prevent double counting." },
  jurisdictions: [
    {
      id: "KSA", label: "Saudi Arabia", sub: "15% ZATCA VAT", rate: 0.15,
      tax: 111757.10, total: 856804.45, fx: { code: "SAR", rate: 3.75, local: 3213016.69 },
      authority: "ZATCA Fatoora e-invoicing",
      rules: ["Illustrative settings. Confirm contract dates, local taxes and eligibility with your advisers."]
    },
    {
      id: "UAE", label: "UAE", sub: "5% FTA VAT", rate: 0.05,
      tax: 37252.37, total: 782299.72, fx: { code: "AED", rate: 3.6725, local: 2872995.72 },
      authority: "FTA TRN tax invoice",
      rules: ["Illustrative settings. Confirm contract dates, local taxes and eligibility with your advisers."]
    },
    {
      id: "SG", label: "Singapore", sub: "SOPA · 9% GST", rate: 0.09,
      tax: 67054.26, total: 812101.61, fx: { code: "SGD", rate: 1.34, local: 1088216.16 },
      authority: "SOPA payment claim (s.10)",
      rules: ["Illustrative settings. Confirm contract dates, local taxes and eligibility with your advisers."]
    },
    {
      id: "MY", label: "Malaysia", sub: "CIPAA · 0% SST", rate: 0,
      tax: 0, total: 745047.35, fx: { code: "MYR", rate: 4.45, local: 3315460.71 },
      authority: "CIPAA payment claim (s.5)",
      rules: ["Illustrative settings. Confirm contract dates, local taxes and eligibility with your advisers."]
    },
    {
      id: "SEA", label: "SEA / EPZ", sub: "Adjustable scenario", rate: 0.08, epz: true,
      tax: 59603.79, total: 804651.14, fx: { code: "USD", rate: 1, local: 804651.14 },
      authority: "VN Decree 123 / ID e-Faktur style invoice",
      rules: ["Illustrative settings. Confirm contract dates, local taxes and eligibility with your advisers."]
    }
  ]
};

const CASE_FILTERS = [
  { id: "all",   label: "All (14)" },
  {id:"china",label:"China sourcing & overseas coordination"},
  { id: "usau",  label: "US & AU Estimating" },
  { id: "fidic", label: "FIDIC Claims & Direct Sourcing" },
  { id: "feas",  label: "Feasibility & Mega VE" }
];

const CASES = [
  {
    id: "01", cat: "usau", pkg: "PKG_01",
    title: "US Custom Villa, Full-Scope CSI Estimate & Pre-Bid Audit",
    badge: "CSI MasterFormat", result: "113-line CSI baseline $1.436M · $78,000 RFI exposure flagged",
    proof: "US custom villa. National pricing scenario at 1.00x, excluding sales tax. The source gives no rate date. Confirm local rates before use. 3,532 conditioned SF and 4,438 covered GSF. The 113-line CSI baseline is USD 1,436,341.80. The RFI register records USD 78,000 of potential exposure outside the base.",
    metrics: [
      ["Conditioned / covered area", "3,532 SF / 4,438 GSF"],
      ["CSI baseline (113 lines)", "$1,436,341.80"],
      ["Unit metrics", "$406.67 / conditioned SF · $323.65 / GSF"],
      ["Pre-bid RFI exposure", "$78,000 identified"]
    ],
    files: ["01_US_Custom_Villa_FullScope_Cost_Model_and_Options (workbook)", "01B_US_Custom_Villa_Unpriced_Takeoff_and_Bid_Schedule (workbook)", "02_US_Custom_Villa_Marked_Up_Takeoff_Plans.pdf", "03_US_Custom_Villa_Executive_Cost_Options_and_Audit_Report.pdf"]
  },
  {
    id: "02", cat: "usau", pkg: "PKG_01",
    title: "Sydney Duplex, Metric BOQ, Takeoff & QS Audit",
    badge: "AU Metric BOQ", result: "AUD 286,879 · Ground-floor civil & fit-out only (excl. roof, MEP & GST)",
    proof: "Sydney duplex, P1 drawings dated 8 December 2026. December 2026 allowances. Ground-floor civil & fit-out only (excl. roof, MEP & GST). 235.20 m² and 40 BOQ items. AUD 248,380 direct and AUD 286,879 including preliminaries and contingency, excluding GST.",
    metrics: [
      ["Measured area", "235.20 m²"],
      ["BOQ items", "40"],
      ["Direct cost", "AUD 248,380"],
      ["Incl. prelims & contingency", "AUD 286,879 (excl. GST)"]
    ],
    files: ["02_Sydney_Duplex_Marked_Up_Takeoff_Plans.pdf", "03A_Sydney_Duplex_Priced_BOQ_and_Cost_Model (workbook)", "03B_Sydney_Duplex_Unpriced_Tender_BOQ (workbook)", "04_Sydney_Duplex_QS_Audit_RFI_and_VE_Report.pdf"]
  },
  {
    id: "03", cat: "feas", pkg: "PKG_04",
    title: "90-Villa Master Plan, Feasibility & Target-Cost Pro Forma",
    badge: "Development Pro Forma", result: "90 homes · $129.30M GDV · 19.46% profit on cost",
    proof: "Villa community: 90 homes, 17,100 m². US West scenario: USD 129.30M GDV, USD 108.23M total development cost including finance and selling costs. Confirm the rate date and tax assumptions for the site. The 19.46% profit on cost uses unrounded model values.",
    metrics: [
      ["Scheme", "90 homes · 17,100 m²"],
      ["GDV (US West scenario)", "$129.30M"],
      ["Total development cost", "$108.23M"],
      ["Profit on cost", "19.46%"]
    ],
    files: ["01_Master_Planned_Villa_Feasibility_and_Target_Cost_ProForma (workbook)", "02_Villa_MasterPlan_Feasibility_and_Cost_Control_Report.pdf"]
  },
  {
    id: "04", cat: "feas", pkg: "PKG_04",
    title: "Next-Gen Podium Housing, All-Discipline Schematic Cost Plan",
    badge: "Multi-Discipline Cost Plan", result: "835,150 GSF · $252.69M budget · $302.56/GSF",
    proof: "Podium housing: 835,150 GSF of new priced work. USD 252.69M construction budget and USD 302.56/GSF. Unit rates use unrounded model values. Confirm locality, rate date and tax before applying this scenario.",
    metrics: [
      ["New priced work", "835,150 GSF"],
      ["Model unit count", "392 units (derived)"],
      ["Construction budget", "$252.69M"],
      ["Unit metric", "$302.56 / GSF"]
    ],
    files: ["01_NextGen_Residential_Podium_All_Discipline_Cost_Plan (workbook)", "02_NextGen_Residential_Schematic_Cost_Plan_2Page.pdf"]
  },
{
  "id": "05",
  "cat": "feas",
  "pkg": "PKG_04",
  "title": "Guangdong, China Healthcare Campus",
  "badge": "China board target",
  "result": "15,402 m² · RMB 190.50M (~$27.22M USD Eq.)",
  "proof": "Specialist healthcare campus with a shared basement. The development target includes land, clinical equipment and IT. USD indicates scale only.",
  "metrics": [
    [
      "Location",
      "Guangdong, China"
    ],
    [
      "China budget",
      "RMB 190.50M"
    ],
    [
      "Approx. USD equivalent",
      "$27.22M"
    ]
  ],
  "files": [
    "Project overview and pricing basis"
  ],
  "paper": "assets/pdf/Case05.pdf"
},
{
  "id": "06",
  "cat": "feas",
  "pkg": "PKG_04",
  "title": "IHG Hotel Indigo · China resort",
  "badge": "China delivery benchmark",
  "result": "160 keys · RMB 350.79M (~$50M USD Eq.)",
  "proof": "The cost benchmark includes shared facilities. Trace two 10 kV feeds, distribution and room mock-up approvals.",
  "metrics": [
    [
      "Main wing",
      "151 keys"
    ],
    [
      "Villas",
      "9"
    ],
    [
      "Cost basis",
      "RMB 350.79M"
    ]
  ],
  "files": [
    "Project overview and pricing basis"
  ],
  "paper": "assets/pdf/Case05.pdf"
},
  {
    id: "07", cat: "feas", pkg: "PKG_04",
    title: "Civic Mixed-Use Complex, TVD Cost Model & $27.02M Net VE",
    badge: "TVD / Value Engineering", result: "1,328,252 GSF · $27.02M target VE (5.34%) · RFI exposure kept separate",
    proof: "International CapEx & VE Cost Modeling Benchmark. Civic complex, 1,328,252 GSF. USD 506.38M baseline, USD 27.02M net VE target (5.34%), USD 479.36M target cost. USD 9.47M of separate RFI exposure.",
    metrics: [
      ["Gross area / parking", "1,328,252 GSF · 885 bays"],
      ["Baseline", "$506.38M"],
      ["Net VE target", "$27.02M (5.34%) → $479.36M"],
      ["Separate RFI exposure", "$9.47M (excluded from VE)"]
    ],
    files: ["01_Civic_MixedUse_Complex_TVD_Cost_Model_and_VE_Schedule (workbook)", "02_Civic_MixedUse_Complex_Executive_VE_and_Audit_Report.pdf"]
  },
  {
    id: "08", cat: "usau", pkg: "PKG_01",
    title: "US Commercial Office TI, Takeoff, Estimate & Pre-Bid Audit",
    badge: "CSI Pre-Bid Audit", result: "4,728 SF · $248,732.54 direct · $18,239 drawing adjustments caught",
    proof: "Office TI: 4,728 net SF, 41 CSI items and USD 248,732.54 direct. Confirm location, rate date and taxes for this scenario. A GC allowance of 12% brings the total to USD 278,580.44. Four separate drawing/schedule adjustments total USD 18,239 before any VE.",
    metrics: [
      ["Net area / items", "4,728 SF · 41 CSI items"],
      ["Direct cost", "$248,732.54 ($52.61/SF)"],
      ["With GC fees", "$278,580.44"],
      ["Drawing/schedule adjustments", "$18,239 (DM-1/2/3/8)"]
    ],
    files: ["02_US_Commercial_TI_Marked_Up_Takeoff_Plans.pdf", "03A_US_Commercial_TI_Priced_Estimate_and_Cost_Model (workbook)", "03B_US_Commercial_TI_Unpriced_Bid_Sheet (workbook)", "04_US_Commercial_TI_PreBid_Audit_RFI_and_VE_Report.pdf"]
  },
  {
    id: "10", cat: "fidic", pkg: "PKG_03",
    title: "Bespoke Villa Sanctuary, factory-direct DDP Sourcing & Upgrade Configurator",
    badge: "DDP Sourcing + VO/IPC", result: "8 packages: $88,385 FOB → $102,137.70 DDP · $50,014.76 saved (27.67%)",
    proof: "B-E villa layouts and three interior styles. Type B: 3,068 SF. Eight packages: USD 88,385 FOB, USD 102,137.70 landed (sum of rounded package values) versus USD 152,915 local. Whole-villa material saving USD 50,014.76 (27.67% of local gross materials). US sales tax, Saudi/UAE VAT and linked VO/IPC scenarios.",
    metrics: [
      ["Type B area", "3,068 SF · B-E layouts"],
      ["8-package basket", "$88,385 FOB → $102,137.70 DDP"],
      ["Local GCC equivalent", "$152,915"],
      ["Whole-villa material saving", "$50,014.76 (27.67%)"],
      ["Tax scenarios", "US sales tax · KSA 15% · UAE 5%"]
    ],
    files: ["01_Bespoke_Villa_Upgrade_Configurator_and_Sourcing_Model (workbook)", "01B_Bespoke_Villa_Unpriced_Millwork_and_Remodel_Schedule (workbook)", "02_Bespoke_Villa_Courtyard_and_Remodel_Comparison_Plans.pdf", "03_Bespoke_Villa_Aesthetic_Upgrade_and_Sourcing_Report.pdf"]
  },
  {
    id: "11", cat: "fidic", pkg: "PKG_02",
    title: "Monthly Facade & Fit-Out, FIDIC / SOPA Payment Claim & VO Dossier",
    badge: "FIDIC · SOPA · CIPAA", result: "$2.876M revised contract · IPC#04 net $745,047.35 · $21,450 back-charge rejected",
    proof: "Contract for facade, stone and fit-out: USD 2,876,288.00 revised contract; IPC 04 net USD 745,047.35 before tax. 32 measured BOQ items; clause 14.5 sample: 80% MOS valuation and reversal on installation; 5% retention cap. USD 21,450 disputed deduction rejected in the sample. Five model settings: KSA 15%, UAE 5%, SG 9%, MY 0% exemption scenario, SEA adjustable scenario.",
    metrics: [
      ["Revised contract", "$2,876,288.00 (VO +$116,080)"],
      ["IPC #04 net before tax", "$745,047.35"],
      ["Measured BOQ", "32 WIR-linked items"],
      ["MOS clause 14.5", "80% vesting · reversal on installation"],
      ["Disputed back-charge", "$21,450 REJECTED (LET-047)"],
      ["Jurisdictions", "KSA · UAE · SG · MY · SEA one-click"]
    ],
    files: ["01_FIDIC_SOPA_Interim_Payment_Claim_and_VO_Workbook (workbook)", "01B_Blank_Overseas_Subcontract_IPC_MOS_VO_Template (workbook)", "02_IPC04_Joint_Measurement_and_VO_Redline_Drawings.pdf", "03_IPC04_Statutory_Claim_Dossier_and_Combat_Notices.pdf"]
  },
{
  "id": "13",
  "cat": "china",
  "pkg": "PKG_03",
  "title": "New Jersey · 40 × 60 ft steel frame",
  "badge": "Steel and freight",
  "result": "38% potential detailing fee reduction",
  "proof": "Compare both FOB models first. Resolve the 40HQ packing cap and ridge splice before detailing one frame.",
  "metrics": [
    [
      "CFS, 9.32 MT",
      "USD 13,659.12"
    ],
    [
      "Red iron, 9.82 MT",
      "USD 12,291.98"
    ]
  ],
  "files": [
    "Project overview and pricing basis"
  ],
  "paper": "assets/pdf/Case02.pdf"
},
{
  "id": "14",
  "cat": "china",
  "pkg": "PKG_03",
  "title": "Singapore · Aluminium entrance sets",
  "badge": "Foshan should-cost review",
  "result": "3.93 m² of glass in a 5.62 m² frame",
  "proof": "Audited historical Guangdong bill. SD-01 (legacy source mark: TLM2027)    /    ED-01 (legacy source mark: M1636'). Glass reduction of 30.1% based on displayed rounded areas (3.93 vs. 5.62 m²). Three-bid scenario. Restore hardware and metal and compare sea and road freight with 9% GST.",
  "metrics": [
    [
      "Slider EXW",
      "CNY 294.81/m²"
    ],
    [
      "Entrance EXW",
      "CNY 598.61/m²"
    ]
  ],
  "files": [
    "Project overview and pricing basis"
  ],
  "paper": "assets/pdf/Case03.pdf"
},
{
  "id": "15",
  "cat": "china",
  "pkg": "PKG_01",
  "title": "Mainland Portugal · 339 m² residence",
  "badge": "EU MEP coordination",
  "result": "29 DWGs · 12 CAD layers · EUR 60,600.48",
  "proof": "Coordinate wet areas, local soffits and a 13.8 kVA three-phase service option. Services and ceilings only.",
  "metrics": [
    [
      "Section A106",
      "2.375 m"
    ],
    [
      "IVA included",
      "23%"
    ]
  ],
  "files": [
    "Project overview and pricing basis"
  ],
  "paper": "assets/pdf/Case04.pdf"
},
{
  id: "16", cat: "china", pkg: "PKG_03",
  title: "Dominica · 185 m² residential MEP",
  badge: "BS 7671 & RICS NRM2",
  result: "USD 20,920 materials vs. USD 11,134 labor · 12 switchable CAD layers",
  proof: "Compare the local materials allowance with the same items priced FOB China plus freight, clearance and delivery. Retain local installation in both options. The concept covers 13 zones, a 230 V single-line diagram, a 1.36 kW backup bus and Grade 316 restraints. Supplier pricing and utility approvals are pending.",
  metrics: [
    ["Local materials", "USD 20,920"],
    ["Installation labor", "USD 11,134"],
    ["Concept estimate before tax", "USD 35,259.40 incl. 10% risk"],
    ["Diversified demand", "16.525 kW / 71.85 A"],
    ["Drawing set", "12 switchable CAD layers"],
    ["Water and drainage", "BS EN 806 / BS EN 12056"]
  ],
  files: ["36-item cost breakdown", "Room and circuit schedules"],
  paper: "assets/pdf/Case06.pdf"
}
];
const PKG_03_COMPLETE = {
  id: "PKG_03",
  tab: "China Owner's Rep & Factory QC",
  name: "China Owner's Rep & Factory QC",
  hook: "Fixed factory-service fees with explicit daytime, overnight and out-of-province travel boundaries.",
  unit: "scope",
  sizeLabel: "Confirmed scope units (factory, bid package or visit)",
  slider: { min: 1, max: 3, step: 1 },
  sizeFmt: v => `${v} confirmed scope unit${v === 1 ? "" : "s"}`,
  extras: { blockSize: 1, blockUsd: 450, blockDays: 0, maxBlocks: 2, rushUsd: 0 },
  travelTerms: {
    prdDayWindow: "09:00 to 17:30 (8 work hours plus a 30-minute break)",
    prdOvernightUsd: 75,
    lateTrigger: "PRD overnight stays need prior approval if consecutive visits, an early trial fit or 40HQ loading past 18:30 prevent a reasonable same-day return.",
    outsideGuangdongTravelDayUsd: 180,
    outsideTravelHourCap: 6,
    summary: "Basic plus one plant day, 09:00 to 17:30 (8 work hours plus a 30-minute break). Same-day return high-speed rail and local travel included in Foshan, Guangzhou, Shenzhen, Dongguan and Zhongshan. PRD overnight stays need prior approval if consecutive visits, an early trial fit or 40HQ loading past 18:30 prevent a reasonable same-day return. USD 75/night flat covers a business hotel and simple dinner with no markup. No charge if same-day return is practical, even after 18:30. Outside Guangdong, domestic return high-speed rail or economy air at cost. Agree on USD 75/night or actual lodging costs before booking. USD 180/travel day outside Guangdong covers up to 6 actual travel hours. No travel fee on billed site days. The client retains payment authority. Monthly Retainer From USD 3,500/mo. Independent Client-Side Fee · No Factory Kickbacks"
  },
  tiers: [
    {
      level: "Basic", usd: 390, days: 3,
      deliveryLabel: "3 business days from complete inputs",
      revisions: 1, revisionLabel: "1 revision round", includedSize: 1,
      name: "Desk Bid Leveling & Should-Cost Audit",
      brief: "Desk review of up to three Chinese factory bids in one agreed trade package.",
      deliverables: ["English bid matrix", "Technical redlines", "Should-cost review"],
      inclusions: "Compare up to 3 Chinese bids for one package of modular buildings, steel, windows and curtain walls or hotel FF&E. Upgrade to Standard or Premium for full USD 390 credit. Rebuild bare cost from profiles or steel weights. Flag reseller markup, missing area, thin walls and EXW, FOB or DDP gaps. English matrix and technical redlines. Where drawings allow, request a parallel quote from one vetted, compliant Tier-1 plant on the same drawings. New audits or visits after a switch cost extra.",
      exclusions: ["Factory visits", "Live supplier-price guarantees", "Engineering sign-off"]
    },
    {
      level: "Standard", usd: 1290, days: 5,
      deliveryLabel: "Report within 5 business days from complete inputs",
      revisions: 1, revisionLabel: "1 revision round", includedSize: 1,
      name: "Guangdong On-Site Factory Audit & Negotiation",
      brief: "Basic plus one full daytime visit to one factory and an illustrated English report.",
      deliverables: ["All Basic deliverables", "Illustrated English factory-audit report", "High-resolution inspection photos"],
      inclusions: "Basic plus one plant day, 09:00 to 17:30 (8 work hours plus a 30-minute break). Same-day return high-speed rail and local travel included in Foshan, Guangzhou, Shenzhen, Dongguan and Zhongshan. Check walls with calipers and coatings with a gauge. Review registration, litigation and EN 10204 3.1 mill certificates. Live shop video and Mandarin VE talks with management. English report with high-resolution photos. Add USD 450 per extra factory in the same area on the same trip.",
      exclusions: ["Additional factory at USD 450 in the same area on the same trip", "Out-of-province transport and travel-time allowances", "Unapproved overnight stays"]
    },
    {
      level: "Premium", usd: 2490, days: null,
      deliveryLabel: "Production milestones / up to 2 visits",
      revisions: null, revisionLabel: "Written revision rounds to be confirmed before order", includedSize: 1,
      name: "Full-Cycle QC Hold-Points & 40HQ Pre-Shipment Release",
      brief: "Two PRD visits with pre-deposit controls and pre-shipment inspection and loading witness.",
      deliverables: ["Bilingual purchase-term hold points", "Pre-shipment inspection record", "Independent QS final-payment recommendation"],
      inclusions: "Includes two Pearl River Delta (PRD) round trips. Before deposit, audit the plant, seal samples and agree bilingual purchase terms covering deviations, remedies and claims. Before final payment, check dimensions, trial fit, water resistance and moisture protection. Count 3% to 5% spares for vulnerable items. Witness loading and sealing of up to two 40HQs in one lot. Independent QS release recommendation on final payment. Each extra site day, reinspection or split-loading visit adds USD 550.",
      exclusions: ["USD 550 per reinspection or split-loading visit", "Unapproved additional containers or visits", "Client payment decisions and engineering sign-off"]
    }
  ]
};
PACKAGES[2] = PKG_03_COMPLETE;
