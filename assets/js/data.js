// Site data, sourced from packages_master.json and the verified Case 10 / Case 11 workbooks.
// All figures below are measured sample values, not project commitments.

export const PACKAGES = [
  {
    id: "PKG_01",
    tab: "PKG_01 · US & AU Takeoff / BOQ / Audit",
    name: "US & Australian Takeoff, BOQ and Pre-Bid Audit",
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
        deliverables: ["All Standard deliverables", "Drawing vs schedule discrepancy matrix", "Pre-bid RFI log", "PDF report with 5–8 practical VE options"],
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
        deliverables: ["One measured monthly BOQ and IPC ledger", "A3 colour progress and WIR redlines PDF", "Payment claim cover in the selected contract or statutory format", "Certification and sign-off summary"],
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
  {
    id: "PKG_03",
    tab: "PKG_03 · Villa Upgrade & factory-direct DDP",
    name: "Villa Remodel & Factory-Direct DDP",
    hook: "I compare delivered material costs against local quotes after credits.",
    unit: "SF",
    sizeLabel: "Villa measured area (SF)",
    slider: { min: 1000, max: 8000, step: 100 },
    sizeFmt: v => v.toLocaleString("en-US") + " SF",
    extras: { blockSize: 1000, blockUsd: 120, blockDays: 1, maxBlocks: 2, rushUsd: 230 },
    tiers: [
      {
        level: "Basic", usd: 290, days: 3, revisions: 1, includedSize: 3500,
        name: "3-Package Direct Sourcing DDP Savings Benchmark",
        brief: "Compare three FOB-to-DDP supply packages with equivalent local procurement.",
        deliverables: ["Three-package landed cost comparison", "FOB, freight, insurance, duty and door-delivery bridge", "Local quotation comparison"],
        inclusions: "One villa, one destination, three specified packages.",
        exclusions: ["Whole-villa model", "Supplier solicitation"]
      },
      {
        level: "Standard", usd: 890, days: 5, revisions: 2, includedSize: 5000, recommended: true,
        name: "Whole-Villa Upgrade Configurator & 8-Package DDP Model",
        brief: "Interactive villa options, base credits, courtyard plans and an eight-package DDP bridge.",
        deliverables: ["Dynamic style and option configurator XLSX", "Base-build credit reconciliation", "Before/after courtyard or space scope PDF", "Eight-package sourcing reconciliation PDF"],
        inclusions: "One villa and up to eight agreed procurement packages.",
        exclusions: ["Live purchasing", "FIDIC progress certificates"]
      },
      {
        level: "Premium", usd: 1750, days: 7, revisions: 2, includedSize: 5000,
        name: "Sourcing Tender, Variations & IPC",
        brief: "Full configurator, bidder workbook and linked variation and payment certificate tracker.",
        deliverables: ["All Standard deliverables", "Unpriced factory tender workbook", "FIDIC VO and monthly IPC tracker with advance and retention"],
        inclusions: "One villa and one contract payment structure.",
        exclusions: ["Factory attendance", "Payment approval or import clearance"]
      }
    ]
  },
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

// ---- Simulator A: Case 10 Type B villa, Factory direct sourcing vs GCC local ----
export const SIM_A = {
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
  // Whole-villa reconciliation, measured on the full Type B scope (all 8 packages).
  wholeVilla: {
    optionDeltaDdp: 2760.48, optionDeltaLocal: 1997.94,
    exportDdp: 104898.18, exportLocal: 154912.94,
    commonLocal: 25858.19, grossDdp: 130756.37, grossLocal: 180771.13,
    baseCredit: 17411.69, netDdp: 113344.68, netLocal: 163359.44,
    saving: 50014.76, savingPct: 27.67
  }
};

// ---- Simulator B: Facade subcontract IPC #04, five-jurisdiction payment engine ----
export const SIM_B = {
  net: 745047.35,
  contract: { original: 2760208.00, vo: 116080.00, revised: 2876288.00 },
  bridge: [
    { label: "Gross valuation this period", note: "Measured 779,449.00 + VO 71,706.00 + MOS 43,000.00", value: 894155.00, sign: "" },
    { label: "Less retention", note: "10% per IPC; 5% cap 143,814.40 already reached, this period protects 77,081.10 of cash flow", value: -12334.40, sign: "−" },
    { label: "Less advance recovery", note: "15% of gross valuation; advance balance from 414,031.20", value: -134123.25, sign: "−" },
    { label: "Less agreed back-charge", note: "Agreed reconciliation item", value: -2650.00, sign: "−" },
    { label: "Net certified before tax", note: "IPC #04 payable basis", value: 745047.35, sign: "=" }
  ],
  rejected: { ref: "BC-014", amount: 21450.00, note: "Disputed deduction REJECTED via LET-047, unsupported back-charge removed from the certificate." },
  mos: { clause: "FIDIC 14.5", pct: 80, current: 43000.00, cumulative: 209800.00, note: "80% of CIF value vested for containerised materials on site; reversed on installation to prevent double counting." },
  jurisdictions: [
    {
      id: "KSA", label: "Saudi Arabia", sub: "15% ZATCA VAT", rate: 0.15,
      tax: 111757.10, total: 856804.45, fx: { code: "SAR", rate: 3.75, local: 3213016.69 },
      authority: "ZATCA Fatoora e-invoicing",
      rules: ["FIDIC 14.6: certification within 28 days, payment within 56 days", "15% VAT on the certified taxable supply", "Retention and advance recovery per contract particulars"]
    },
    {
      id: "UAE", label: "UAE", sub: "5% FTA VAT", rate: 0.05,
      tax: 37252.37, total: 782299.72, fx: { code: "AED", rate: 3.6725, local: 2872995.72 },
      authority: "FTA TRN tax invoice",
      rules: ["FIDIC 14.6: certification 28 days, payment 56 days", "5% VAT with valid TRN invoice", "Civil Code Art. 880 decennial liability context noted"]
    },
    {
      id: "SG", label: "Singapore", sub: "SOPA · 9% GST", rate: 0.09,
      tax: 67054.26, total: 812101.61, fx: { code: "SGD", rate: 1.34, local: 1088216.16 },
      authority: "SOPA payment claim (s.10)",
      rules: ["s.11 payment response within 21 days; s.12 payment within 35 days", "s.9 pay-when-paid clauses are void", "SMC adjudication available for disputes; 9% GST"]
    },
    {
      id: "MY", label: "Malaysia", sub: "CIPAA · 0% SST", rate: 0,
      tax: 0, total: 745047.35, fx: { code: "MYR", rate: 4.45, local: 3315460.71 },
      authority: "CIPAA payment claim (s.5)",
      rules: ["s.6 payment response within 10 working days", "s.35 conditional payment (pay-when-paid) is void", "0% models a stated SST exemption scenario, confirm your tax basis; AIAC adjudication"]
    },
    {
      id: "SEA", label: "SEA / EPZ", sub: "Adjustable scenario", rate: 0.08, epz: true,
      tax: 59603.79, total: 804651.14, fx: { code: "USD", rate: 1, local: 804651.14 },
      authority: "VN Decree 123 / ID e-Faktur style invoice",
      rules: ["Adjustable 8% scenario for named SEA jurisdictions", "EPZ / bonded-zone toggle models a 0% exemption", "Confirm local e-invoice regime and payment terms at intake"]
    }
  ]
};

// ---- Public case gallery (Case 09 boutique hotel is inquiry-only, never listed) ----
export const CASE_FILTERS = [
  { id: "all",   label: "All (10)" },
  { id: "usau",  label: "US & AU Estimating" },
  { id: "fidic", label: "FIDIC Claims & Direct Sourcing" },
  { id: "feas",  label: "Feasibility & Mega VE" }
];

export const CASES = [
  {
    id: "01", cat: "usau", pkg: "PKG_01",
    title: "US Custom Villa, Full-Scope CSI Estimate & Pre-Bid Audit",
    badge: "CSI MasterFormat", result: "113-line CSI baseline $1.436M · $78,000 RFI exposure flagged",
    proof: "US custom villa: 3,532 conditioned SF and 4,438 covered GSF. The 113-line CSI baseline is USD 1,436,341.80. The RFI register records USD 78,000 of potential exposure.",
    metrics: [
      ["Conditioned / covered area", "3,532 SF / 4,438 GSF"],
      ["CSI baseline (113 lines)", "$1,436,341.80"],
      ["Unit metrics", "$406.67 / conditioned SF · $323.65 / GSF"],
      ["Pre-bid RFI exposure", "$78,000 identified"]
    ],
    files: ["01_US_Custom_Villa_FullScope_Cost_Model_and_Options.xlsx", "01B_US_Custom_Villa_Unpriced_Takeoff_and_Bid_Schedule.xlsx", "02_US_Custom_Villa_Marked_Up_Takeoff_Plans.pdf", "03_US_Custom_Villa_Executive_Cost_Options_and_Audit_Report.pdf"]
  },
  {
    id: "02", cat: "usau", pkg: "PKG_01",
    title: "Sydney Duplex, Metric BOQ, Takeoff & QS Audit",
    badge: "AU Metric BOQ", result: "235.20 m² · 40 items · AUD 286,879 incl. prelims & contingency",
    proof: "Sydney duplex: 235.20 m² and 40 BOQ items. AUD 248,380 direct and AUD 286,879 including preliminaries and contingency, excluding GST.",
    metrics: [
      ["Measured area", "235.20 m²"],
      ["BOQ items", "40"],
      ["Direct cost", "AUD 248,380"],
      ["Incl. prelims & contingency", "AUD 286,879 (excl. GST)"]
    ],
    files: ["02_Sydney_Duplex_Marked_Up_Takeoff_Plans.pdf", "03A_Sydney_Duplex_Priced_BOQ_and_Cost_Model.xlsx", "03B_Sydney_Duplex_Unpriced_Tender_BOQ.xlsx", "04_Sydney_Duplex_QS_Audit_RFI_and_VE_Report.pdf"]
  },
  {
    id: "03", cat: "feas", pkg: "PKG_04",
    title: "90-Villa Master Plan, Feasibility & Target-Cost Pro Forma",
    badge: "Development Pro Forma", result: "90 homes · $129.30M GDV · 19.46% profit on cost",
    proof: "Villa community: 90 homes, 17,100 m². US West scenario: USD 129.30M GDV, USD 108.23M total development cost and 19.46% profit on cost.",
    metrics: [
      ["Scheme", "90 homes · 17,100 m²"],
      ["GDV (US West scenario)", "$129.30M"],
      ["Total development cost", "$108.23M"],
      ["Profit on cost", "19.46%"]
    ],
    files: ["01_Master_Planned_Villa_Feasibility_and_Target_Cost_ProForma.xlsx", "02_Villa_MasterPlan_Feasibility_and_Cost_Control_Report.pdf"]
  },
  {
    id: "04", cat: "feas", pkg: "PKG_04",
    title: "Next-Gen Podium Housing, All-Discipline Schematic Cost Plan",
    badge: "Multi-Discipline Cost Plan", result: "835,150 GSF · $252.69M budget · $302.56/GSF",
    proof: "Podium housing: 835,150 GSF of new priced work. USD 252.69M construction budget and USD 302.56/GSF.",
    metrics: [
      ["New priced work", "835,150 GSF"],
      ["Model unit count", "392 units (derived)"],
      ["Construction budget", "$252.69M"],
      ["Unit metric", "$302.56 / GSF"]
    ],
    files: ["01_NextGen_Residential_Podium_All_Discipline_Cost_Plan.xlsx", "02_NextGen_Residential_Schematic_Cost_Plan_2Page.pdf"]
  },
  {
    id: "05", cat: "feas", pkg: "PKG_04",
    title: "Healthcare Hospital, Board Target-Cost BOQ Model",
    badge: "Target-Cost BOQ", result: "15,402.42 m² · $27.215M board target incl. land",
    proof: "Healthcare: 15,402.42 m². Board target USD 27.215M including land; USD 164.15/GSF.",
    metrics: [
      ["Gross area", "15,402.42 m²"],
      ["Board target (incl. land)", "$27.215M"],
      ["Unit metric", "$164.15 / GSF"],
      ["Basis", "Target-cost BOQ model"]
    ],
    files: ["01_Healthcare_Hospital_Target_Cost_BOQ_Model.xlsx", "02_Healthcare_Hospital_Case_Study_2Page.pdf"]
  },
  {
    id: "06", cat: "feas", pkg: "PKG_04",
    title: "Hotel Indigo 5-Star Resort, Final Account MEP & Fit-Out BOQ",
    badge: "Final Account BOQ", result: "160 keys · $66.65M final account · $416,568/key",
    proof: "Hotel Indigo resort: 160 keys and 26,053.09 m². Model final account USD 66.65M, or USD 416,568/key.",
    metrics: [
      ["Keys / area", "160 keys · 26,053.09 m²"],
      ["Model final account", "$66.65M"],
      ["Per-key metric", "$416,568 / key"],
      ["Scope", "MEP + fit-out final account"]
    ],
    files: ["01_Hotel_Indigo_5Star_Resort_Final_Account_MEP_FitOut_BOQ.xlsx", "02_Hotel_Indigo_5Star_Resort_Case_Study_3Page.pdf"]
  },
  {
    id: "07", cat: "feas", pkg: "PKG_04",
    title: "Civic Mixed-Use Complex, TVD Cost Model & $27.02M Net VE",
    badge: "TVD / Value Engineering", result: "1,328,252 GSF · $27.02M net VE (5.34%) · RFI exposure kept separate",
    proof: "Civic complex: 1,328,252 GSF. USD 506.38M baseline, USD 27.02M net VE target (5.34%), USD 479.36M target cost. USD 9.47M of separate RFI exposure.",
    metrics: [
      ["Gross area / parking", "1,328,252 GSF · 885 bays"],
      ["Baseline", "$506.38M"],
      ["Net VE target", "$27.02M (5.34%) → $479.36M"],
      ["Separate RFI exposure", "$9.47M (excluded from VE)"]
    ],
    files: ["01_Civic_MixedUse_Complex_TVD_Cost_Model_and_VE_Schedule.xlsx", "02_Civic_MixedUse_Complex_Executive_VE_and_Audit_Report.pdf"]
  },
  {
    id: "08", cat: "usau", pkg: "PKG_01",
    title: "US Commercial Office TI, Takeoff, Estimate & Pre-Bid Audit",
    badge: "CSI Pre-Bid Audit", result: "4,728 SF · $248,732.54 direct · $18,239 drawing adjustments caught",
    proof: "Office TI: 4,728 net SF, 41 CSI items and USD 248,732.54 direct. Four drawing/schedule adjustments total USD 18,239 before any VE.",
    metrics: [
      ["Net area / items", "4,728 SF · 41 CSI items"],
      ["Direct cost", "$248,732.54 ($52.61/SF)"],
      ["With GC fees", "$278,580.44"],
      ["Drawing/schedule adjustments", "$18,239 (DM-1/2/3/8)"]
    ],
    files: ["02_US_Commercial_TI_Marked_Up_Takeoff_Plans.pdf", "03A_US_Commercial_TI_Priced_Estimate_and_Cost_Model.xlsx", "03B_US_Commercial_TI_Unpriced_Bid_Sheet.xlsx", "04_US_Commercial_TI_PreBid_Audit_RFI_and_VE_Report.pdf"]
  },
  {
    id: "10", cat: "fidic", pkg: "PKG_03",
    title: "Bespoke Villa Sanctuary, factory-direct DDP Sourcing & Upgrade Configurator",
    badge: "DDP Sourcing + VO/IPC", result: "8 packages: $88,385 FOB → $102,137.70 DDP · $50,014.76 saved (27.67%)",
    proof: "B–E villa layouts and three interior styles. Type B: 3,068 SF. Eight packages: USD 88,385 FOB, USD 102,137.70 landed versus USD 152,915 local. Whole-villa material saving USD 50,014.76 (27.67% of local gross materials). US sales tax, Saudi/UAE VAT and linked VO/IPC scenarios.",
    metrics: [
      ["Type B area", "3,068 SF · B–E layouts"],
      ["8-package basket", "$88,385 FOB → $102,137.70 DDP"],
      ["Local GCC equivalent", "$152,915"],
      ["Whole-villa material saving", "$50,014.76 (27.67%)"],
      ["Tax scenarios", "US sales tax · KSA 15% · UAE 5%"]
    ],
    files: ["01_Bespoke_Villa_Upgrade_Configurator_and_Sourcing_Model.xlsx", "01B_Bespoke_Villa_Unpriced_Millwork_and_Remodel_Schedule.xlsx", "02_Bespoke_Villa_Courtyard_and_Remodel_Comparison_Plans.pdf", "03_Bespoke_Villa_Aesthetic_Upgrade_and_Sourcing_Report.pdf"]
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
    files: ["01_FIDIC_SOPA_Interim_Payment_Claim_and_VO_Workbook.xlsx", "01B_Blank_Overseas_Subcontract_IPC_MOS_VO_Template.xlsx", "02_IPC04_Joint_Measurement_and_VO_Redline_Drawings.pdf", "03_IPC04_Statutory_Claim_Dossier_and_Combat_Notices.pdf"]
  }
];
