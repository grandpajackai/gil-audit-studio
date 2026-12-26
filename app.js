(() => {
  "use strict";

  const VERTICALS = {
    dtc: {
      label: "DTC E-Commerce",
      valueTitle: "AVERAGE ORDER VALUE",
      valueInputLabel: "Average Order Value ($)",
      baseRoas: 2.35,
      compoundRoasLift: 1.55,
      listConversionRate: 0.022,
      headline: (co) =>
        `Turning paid acquisition into compounding customer lifetime value for <em>${esc(co)}</em>.`,
      thesis: (s) =>
        `At ${fmtCurrency(s.spend)}/month in paid media and an average order value of ${fmtCurrency(s.value)}, every uncaptured click erodes acquisition margin. By uniting disciplined Meta & Google creative velocity with behavioral post-click email and SMS retention flows across your ${fmtNumber(s.list)}-contact base, Gil Marketing builds an owned revenue engine where repeat orders arrive at near-zero marginal media cost.`,
      modelIntro: (s) =>
        `Modeling ${s.company}’s current ${fmtCurrency(s.spend)}/mo media budget paired with segmented welcome, cart/browse recovery, replenishment, and VIP win-back flows over 12 months.`,
      roadmap: [
        {
          phase: "DAYS 01–30 · FOUNDATION & FLOWS",
          title: "Tracking, Offer & Owned Capture",
          items: [
            "<strong>Attribution & Pixel Hygiene:</strong> Server-side CAPI verification, UTM governance, and contribution-margin reporting.",
            "<strong>Post-Click Capture Upgrade:</strong> High-intent modal & embedded capture engineered for 6–10% visitor-to-subscriber conversion.",
            "<strong>Core Lifecycle Flows Live:</strong> Ad-matched Welcome series, Checkout/Browse Abandonment, and Post-Purchase upsell sequences."
          ]
        },
        {
          phase: "DAYS 31–60 · CREATIVE VELOCITY",
          title: "Paid Testing & Retention Depth",
          items: [
            "<strong>Weekly Creative Sprints:</strong> Direct-response hooks, founder/UGC angles, and editorial product frames tested against CPA guardrails.",
            "<strong>Replenishment & VIP Architecture:</strong> Timed reorder triggers calibrated to product consumption cycles plus high-AOV VIP drops.",
            "<strong>Landing Experience Optimization:</strong> Dedicated ad-to-page message match removing friction between click and cart."
          ]
        },
        {
          phase: "DAYS 61–90 · COMPOUNDING SCALE",
          title: "LTV Expansion & Budget Scaling",
          items: [
            "<strong>Profitable Spend Scaling:</strong> Horizontal scaling of winning ad sets while email/SMS carries 30–40%+ of total monthly revenue.",
            "<strong>Win-Back & Sunset Hygiene:</strong> Automated 60/90-day win-back sequences and deliverability pruning to protect inbox placement.",
            "<strong>Q2 Expansion Blueprint:</strong> Seasonal drop calendar, creator whitelisting, and optional 3D flagship boutique roadmap."
          ]
        }
      ]
    },
    multifamily: {
      label: "Multifamily Lease-Up",
      valueTitle: "AVG. ANNUAL LEASE VALUE",
      valueInputLabel: "Average Annual Lease Value ($)",
      baseRoas: 3.1,
      compoundRoasLift: 1.75,
      listConversionRate: 0.0045,
      headline: (co) =>
        `Accelerating occupancy and qualified tour velocity for <em>${esc(co)}</em>.`,
      thesis: (s) =>
        `Listing portals rent your own demand back to you at rising cost-per-lease. With ${fmtCurrency(s.spend)}/month in direct paid acquisition and ${fmtCurrency(s.value)} in annual lease value per signed unit, Gil Marketing pairs hyper-local Meta & Google search capture with instant SMS/email tour-nurture flows—and an optional photoreal 3D walkthrough—so prospective residents in ${s.city} tour faster and lease directly.`,
      modelIntro: (s) =>
        `Modeling direct-to-property paid tour generation for ${s.company} in ${s.city}, compounded by automated inquiry follow-up, tour reminders, and prospect re-engagement across your ${fmtNumber(s.list)}-lead database.`,
      roadmap: [
        {
          phase: "DAYS 01–30 · LEASE-UP INFRASTRUCTURE",
          title: "Direct Demand & Instant Nurture",
          items: [
            "<strong>Local Paid Architecture:</strong> High-intent Google Search + geo-fenced Meta/Instagram lifestyle campaigns targeting relocating and local renters.",
            "<strong>Sub-60-Second Lead Response:</strong> Automated SMS & email tour booking sequences connected directly to your leasing calendar.",
            "<strong>Unit-Mix Landing Pages:</strong> Floor-plan-specific conversion pages highlighting amenities, neighborhood lifestyle, and instant tour slots."
          ]
        },
        {
          phase: "DAYS 31–60 · TOUR VELOCITY & 3D EXPERIENCE",
          title: "Show-Rate Lift & Visual Differentiation",
          items: [
            "<strong>No-Show Elimination Flows:</strong> 24-hour and 2-hour SMS reminders, parking/arrival guides, and post-tour application follow-ups.",
            "<strong>Creative & Lifestyle Sprints:</strong> Short-form architectural reels, neighborhood proof, and move-in incentive campaigns.",
            "<strong>Interactive Building Tour:</strong> Photoreal navigable lobby, amenity deck, and model-unit preview that pre-sells prospects before arrival."
          ]
        },
        {
          phase: "DAYS 61–90 · STABILIZATION & RENEWALS",
          title: "Lower Cost-Per-Lease & Owned Pipeline",
          items: [
            "<strong>ILS Dependency Reduction:</strong> Shift budget from low-intent listing aggregators into owned direct-response funnels.",
            "<strong>Waitlist & Renewal Compounding:</strong> Automated lease-renewal outreach and resident referral incentives to protect NOI.",
            "<strong>Executive Lease-Up Ledger:</strong> Weekly cost-per-tour, tour-to-application rate, and net effective rent attribution."
          ]
        }
      ]
    },
    luxury: {
      label: "Luxury Services",
      valueTitle: "AVG. CLIENT CONTRACT VALUE",
      valueInputLabel: "Average Client Contract Value ($)",
      baseRoas: 2.9,
      compoundRoasLift: 1.65,
      listConversionRate: 0.006,
      headline: (co) =>
        `Attracting high-net-worth principals and compounding retainer value for <em>${esc(co)}</em>.`,
      thesis: (s) =>
        `Affluent clients in ${s.city} do not convert from noisy discount ads—they respond to authority, editorial restraint, and impeccable follow-through. At ${fmtCurrency(s.value)} per engagement and ${fmtCurrency(s.spend)}/month in targeted media, Gil Marketing installs a discreet paid acquisition funnel, private-client email briefing cadence, and bespoke digital destination worthy of ${s.company}.`,
      modelIntro: (s) =>
        `Modeling qualified principal inquiries and multi-year client retention for ${s.company}, combining high-intent search/social acquisition with editorial nurture across ${fmtNumber(s.list)} private contacts.`,
      roadmap: [
        {
          phase: "DAYS 01–30 · POSITIONING & CAPTURE",
          title: "Editorial Authority & Private Funnel",
          items: [
            "<strong>High-Intent Search & HNW Targeting:</strong> Precision Google Search and luxury-interest Meta campaigns calibrated to {{CITY}} principals.",
            "<strong>Bespoke Consultation Architecture:</strong> Unhurried, editorial inquiry experience replacing generic lead forms.",
            "<strong>Principal Dossier Automation:</strong> Immediate curated welcome briefing and case-proof email sequence for every qualified inquiry."
          ]
        },
        {
          phase: "DAYS 31–60 · EDITORIAL NURTURE",
          title: "Trust Compounding & Reactivation",
          items: [
            "<strong>Private-Client Dispatch:</strong> Monthly editorial briefings and seasonal service reminders that keep {{COMPANY}} top-of-mind.",
            "<strong>Dormant Database Reactivation:</strong> Discreet personal-style outreach to past clients and unconverted inquiries.",
            "<strong>Visual Proof Assets:</strong> Cinema-grade service walkthroughs and interactive 3D showcase options for flagship offerings."
          ]
        },
        {
          phase: "DAYS 61–90 · EXPANSION & REFERRALS",
          title: "Predictable Deal Flow & Margin",
          items: [
            "<strong>Closed-Loop CRM Attribution:</strong> Tie every consultation and signed contract directly back to keyword, creative, and email touchpoint.",
            "<strong>Client LTV Expansion:</strong> Structured upsell and annual-retainer renewal cadences for existing accounts.",
            "<strong>Partner & Referral Channel:</strong> Co-branded digital assets for brokers, concierges, and wealth-adjacent referral partners."
          ]
        }
      ]
    },
    restricted: {
      label: "Restricted Categories",
      valueTitle: "AVERAGE ORDER VALUE",
      valueInputLabel: "Average Order Value ($)",
      baseRoas: 2.65,
      compoundRoasLift: 1.85,
      listConversionRate: 0.028,
      headline: (co) =>
        `Compliant paid growth and unstoppable owned-channel compounding for <em>${esc(co)}</em>.`,
      thesis: (s) =>
        `In regulated categories—premium cigars, hemp, wellness, and age-gated consumer goods—standard agencies get ad accounts shut down while leaving owned retention untouched. Drawing on 10+ years of restricted-category direct response, Gil Marketing builds policy-compliant acquisition for ${s.company} (${fmtCurrency(s.spend)}/mo) wired directly into high-margin email and SMS flows across your ${fmtNumber(s.list)}-member list.`,
      modelIntro: (s) =>
        `Modeling compliant paid acquisition for ${s.company} paired with aggressive owned-list monetization—where email and SMS insulate revenue from platform policy shifts.`,
      roadmap: [
        {
          phase: "DAYS 01–30 · COMPLIANCE & OWNED MOAT",
          title: "Policy-Safe Acquisition & List Capture",
          items: [
            "<strong>Compliant Creative & Bridge Architecture:</strong> Policy-safe ad angles, editorial pre-sell pages, and clean domain/pixel isolation.",
            "<strong>Age-Gated Capture System:</strong> High-converting VIP club & tasting-notes opt-in designed to move paid traffic into owned channels fast.",
            "<strong>Core Retention Flows:</strong> Welcome series, cart recovery, and compliant SMS/email reorder automation."
          ]
        },
        {
          phase: "DAYS 31–60 · CLUB & DROP MECHANICS",
          title: "Repeat Velocity & Margin Protection",
          items: [
            "<strong>Allocated Drop Cadence:</strong> Structured limited-release campaigns that drive high-margin spikes from your owned list at $0 ad cost.",
            "<strong>Segmented Tasting / Replenishment Flows:</strong> Behavioral follow-ups matched to flavor profile, SKU tier, and purchase frequency.",
            "<strong>Redundant Traffic Diversification:</strong> Parallel compliant channels so revenue never relies on a single ad platform."
          ]
        },
        {
          phase: "DAYS 61–90 · HERITAGE WORLD & SCALE",
          title: "Pricing Power & Flagship Experience",
          items: [
            "<strong>VIP Tier & Subscription Expansion:</strong> Convert repeat buyers into predictable recurring members with higher annual LTV.",
            "<strong>Deliverability & List Hygiene:</strong> Dedicated sending reputation management ensuring primary-tab inbox placement.",
            "<strong>Interactive Brand Lounge:</strong> Optional photoreal 3D lounge/humidor experience elevating heritage positioning and AOV."
          ]
        }
      ]
    },
    music: {
      label: "Music / Artist World",
      valueTitle: "AVG. MERCH / VIP ORDER VALUE",
      valueInputLabel: "Average Merch / VIP Order Value ($)",
      baseRoas: 2.5,
      compoundRoasLift: 1.7,
      listConversionRate: 0.024,
      headline: (co) =>
        `Turning streaming attention into direct-to-fan revenue and an interactive world for <em>${esc(co)}</em>.`,
      thesis: (s) =>
        `Streaming payouts alone never capture the true enterprise value of an iconic artist. By pairing targeted release and tour paid media (${fmtCurrency(s.spend)}/mo) with owned SMS/email fan-club drops across ${fmtNumber(s.list)} fans—and anchoring the entire ecosystem inside a cinema-grade 3D interactive world—Gil Marketing converts listeners into high-LTV merch, vinyl, and VIP buyers.`,
      modelIntro: (s) =>
        `Modeling direct-to-fan merch, vinyl, and VIP drop revenue for ${s.company} as paid release media feeds owned SMS/email fan sequences and interactive 3D flagship commerce.`,
      roadmap: [
        {
          phase: "DAYS 01–30 · FAN CAPTURE & WORLD BRIEF",
          title: "Owned Fan Graph & Drop Engine",
          items: [
            "<strong>Direct-to-Fan Capture:</strong> Pre-save, unreleased-snippet, and VIP SMS/email capture layered across every social and release touchpoint.",
            "<strong>Release & Merch Paid Media:</strong> High-efficiency Meta, TikTok, and YouTube campaigns targeting core listeners and lookalike superfans.",
            "<strong>3D World Creative Direction:</strong> Architectural room plan, living-video shoots, and interactive boutique/vinyl mechanics."
          ]
        },
        {
          phase: "DAYS 31–60 · FLAGSHIP WORLD LAUNCH",
          title: "Interactive Commerce & Superfan Flows",
          items: [
            "<strong>3D World Deployment:</strong> Photoreal navigable headquarters featuring WebGL clothing rack, vinyl crate lift, and inner-circle rooms.",
            "<strong>Drop & Cart Recovery Flows:</strong> Automated SMS/email countdowns, early-access VIP windows, and high-urgency cart recovery.",
            "<strong>Content Clipping & Viral Seeding:</strong> Short-form world walkthrough clips engineered to drive organic fan exploration."
          ]
        },
        {
          phase: "DAYS 61–90 · CATALOG & TOUR COMPOUNDING",
          title: "Evergreen Revenue Between Releases",
          items: [
            "<strong>Geo-Targeted Tour & Pop-Up Alerts:</strong> Automatic city-level SMS/email triggers whenever {{COMPANY}} announces shows or capsules.",
            "<strong>Limited Capsule Cadence:</strong> Monthly collector drops monetizing the owned fan list with zero algorithm friction.",
            "<strong>Sponsor & Brand-Deal Showcase:</strong> Use live world engagement metrics to command premium brand partnerships."
          ]
        }
      ]
    }
  };

  const TIERS = {
    core: {
      name: "Core Paid + Email Retainer",
      price: "$3,500 / mo",
      terms: "90-day initial compounding term · Month-to-month thereafter",
      summary:
        "Disciplined paid media management paired with foundational post-click email & SMS lifecycle automation to stop acquisition leakage and lift repeat revenue.",
      deliverables: [
        "Full-funnel Meta & Google paid media management and weekly optimization",
        "Core post-click lifecycle build: Welcome, Abandonment, Post-Purchase & Win-Back flows",
        "Two monthly owned-channel campaign dispatches & list-hygiene governance",
        "Live attribution dashboard and bi-weekly executive growth briefings"
      ]
    },
    growth: {
      name: "Growth + Creative Engine",
      price: "$5,500 / mo",
      terms: "90-day initial compounding term · Priority creative velocity",
      summary:
        "Our flagship performance partnership combining multi-channel paid scaling, continuous direct-response creative sprints, and full behavioral email & SMS retention management.",
      deliverables: [
        "Multi-channel paid acquisition (Meta, Google & compliant restricted-category playbooks)",
        "Weekly creative testing sprints (hooks, static editorial frames & short-form video cuts)",
        "Full Klaviyo / ESP + SMS lifecycle architecture with 4–8 monthly segmented campaigns",
        "Dedicated ad-to-landing conversion optimization and weekly principal review"
      ]
    },
    flagship: {
      name: "Flagship 3D Interactive World + Retainer",
      price: "$10,000 setup + $4,500 / mo",
      terms: "One-time photoreal 3D world build + 90-day growth retainer",
      summary:
        "Category-defining differentiation: a custom filmed photoreal 3D interactive brand world paired with paid acquisition and post-click email/SMS compounding flows.",
      deliverables: [
        "Custom photoreal 3D interactive brand world (desktop + mobile, WebGL mechanics & custom UX)",
        "Full-funnel paid acquisition engineered to drive high-intent traffic into the experience",
        "Complete post-click email & SMS lifecycle architecture connected to world interactions",
        "Launch creative asset kit (15s walkthrough reels) + ongoing optimization & reporting"
      ]
    }
  };

  const PRESETS = {
    multifamily: {
      company: "The Meridian Residences",
      contact: "Cameron Paktinat",
      city: "Fort Lauderdale, FL",
      vertical: "multifamily",
      spend: 18000,
      list: 4200,
      value: 34800,
      tier: "flagship"
    },
    cigar: {
      company: "Caonabo Cigars",
      contact: "Rafael Mendoza",
      city: "Miami, FL",
      vertical: "restricted",
      spend: 12000,
      list: 8500,
      value: 185,
      tier: "growth"
    },
    yacht: {
      company: "Las Olas Yacht Management",
      contact: "Marcus Vance",
      city: "Fort Lauderdale, FL",
      vertical: "luxury",
      spend: 10000,
      list: 2800,
      value: 18500,
      tier: "flagship"
    },
    dtc: {
      company: "Solara Botanicals",
      contact: "Elena Reyes",
      city: "Austin, TX",
      vertical: "dtc",
      spend: 25000,
      list: 22000,
      value: 118,
      tier: "growth"
    }
  };

  const state = { ...PRESETS.multifamily };

  // DOM References
  const el = {
    company: document.getElementById("inputCompany"),
    contact: document.getElementById("inputContact"),
    city: document.getElementById("inputCity"),
    vertical: document.getElementById("inputVertical"),
    spend: document.getElementById("inputSpend"),
    list: document.getElementById("inputList"),
    value: document.getElementById("inputValue"),
    tier: document.getElementById("inputTier"),
    readoutSpend: document.getElementById("readoutSpend"),
    readoutList: document.getElementById("readoutList"),
    readoutValue: document.getElementById("readoutValue"),
    labelValue: document.getElementById("labelValue"),
    presetBtns: Array.from(document.querySelectorAll(".preset-btn")),
    btnCopyShare: document.getElementById("btnCopyShare"),
    copyShareLabel: document.getElementById("copyShareLabel"),
    btnExportPdf: document.getElementById("btnExportPdf"),
    btnPreviewClient: document.getElementById("btnPreviewClient"),
    btnClientPrint: document.getElementById("btnClientPrint"),
    mobileToggleDrawer: document.getElementById("mobileToggleDrawer"),
    mobileExportPdf: document.getElementById("mobileExportPdf"),
    closeSidebarBtn: document.getElementById("closeSidebarBtn"),
    builderBackdrop: document.getElementById("builderBackdrop"),
    // Outputs
    docDate: document.getElementById("docDate"),
    docRef: document.getElementById("docRef"),
    outCompanyHeader: document.getElementById("outCompanyHeader"),
    outContactHeader: document.getElementById("outContactHeader"),
    outCityHeader: document.getElementById("outCityHeader"),
    outCoverHeadline: document.getElementById("outCoverHeadline"),
    outCoverThesis: document.getElementById("outCoverThesis"),
    outVerticalLabel: document.getElementById("outVerticalLabel"),
    outSpendLabel: document.getElementById("outSpendLabel"),
    outListLabel: document.getElementById("outListLabel"),
    outValueTitle: document.getElementById("outValueTitle"),
    outValueLabel: document.getElementById("outValueLabel"),
    outModelIntro: document.getElementById("outModelIntro"),
    kpi90Day: document.getElementById("kpi90Day"),
    kpi12Month: document.getElementById("kpi12Month"),
    kpiLift: document.getElementById("kpiLift"),
    kpiLiftPct: document.getElementById("kpiLiftPct"),
    kpiRoas: document.getElementById("kpiRoas"),
    kpiRoasBase: document.getElementById("kpiRoasBase"),
    chartContainer: document.getElementById("chartContainer"),
    projectionTableBody: document.getElementById("projectionTableBody"),
    roadmapGrid: document.getElementById("roadmapGrid"),
    outTierName: document.getElementById("outTierName"),
    outTierSummary: document.getElementById("outTierSummary"),
    outTierPrice: document.getElementById("outTierPrice"),
    outTierTerms: document.getElementById("outTierTerms"),
    outTierDeliverables: document.getElementById("outTierDeliverables"),
    outCompanyCta: document.getElementById("outCompanyCta"),
    outCompanySig: document.getElementById("outCompanySig"),
    outContactSig: document.getElementById("outContactSig"),
    outCompanyFooter: document.getElementById("outCompanyFooter"),
    btnApproveMail: document.getElementById("btnApproveMail")
  };

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtCurrency(n) {
    const val = Math.round(Number(n) || 0);
    return "$" + val.toLocaleString("en-US");
  }

  function fmtCompactCurrency(n) {
    const val = Number(n) || 0;
    if (val >= 1000000) return "$" + (val / 1000000).toFixed(2) + "M";
    if (val >= 100000) return "$" + Math.round(val / 1000) + "K";
    if (val >= 10000) return "$" + (val / 1000).toFixed(1) + "K";
    return fmtCurrency(val);
  }

  function fmtNumber(n) {
    return Math.round(Number(n) || 0).toLocaleString("en-US");
  }

  function computeProjection(s) {
    const v = VERTICALS[s.vertical] || VERTICALS.dtc;
    const spend = Math.max(1000, Number(s.spend) || 10000);
    const list = Math.max(0, Number(s.list) || 0);
    const value = Math.max(20, Number(s.value) || 100);

    // Base monthly owned-list monetization ceiling capped sensibly relative to spend
    const rawListRev = list * v.listConversionRate * Math.min(value, 6500);
    const baseListMonthly = Math.min(rawListRev, spend * 2.1);

    const months = [];
    let cumBase = 0;
    let cumCompound = 0;

    for (let m = 1; m <= 12; m++) {
      // Paid-only baseline suffers mild CPM drift without post-click retention
      const drift = 1 - (m - 1) * 0.008;
      const paidOnly = spend * v.baseRoas * drift;

      // Compounding curve ramps cleanly from Month 1 foundation through Month 12 owned maturity
      const ramp = 1 - Math.exp(-m / 4.2);
      const paidImproved = spend * (v.baseRoas * (1 + 0.16 * ramp));
      const listGrowthFactor = 1 + m * 0.055;
      const emailSmsLift =
        spend * v.compoundRoasLift * ramp * 0.68 +
        baseListMonthly * (0.28 + 0.72 * ramp) * listGrowthFactor * 0.45;

      const totalMonthly = paidImproved + emailSmsLift;
      cumBase += paidOnly;
      cumCompound += totalMonthly;

      months.push({
        month: m,
        spend,
        paidOnly,
        emailSmsLift: totalMonthly - paidOnly,
        totalMonthly,
        blendedRoas: totalMonthly / spend,
        baseRoas: paidOnly / spend,
        cumBase,
        cumCompound
      });
    }

    const q1Compound = months.slice(0, 3).reduce((acc, r) => acc + r.totalMonthly, 0);
    const annualBase = cumBase;
    const annualCompound = cumCompound;
    const annualLift = annualCompound - annualBase;
    const liftPct = annualBase > 0 ? (annualLift / annualBase) * 100 : 0;
    const m12 = months[11];

    return {
      months,
      q1Compound,
      annualBase,
      annualCompound,
      annualLift,
      liftPct,
      m12Roas: m12.blendedRoas,
      m12BaseRoas: m12.baseRoas
    };
  }

  function renderChartSvg(proj) {
    const W = 860;
    const H = 290;
    const padL = 72;
    const padR = 26;
    const padT = 26;
    const padB = 42;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const maxY = Math.max(proj.annualCompound * 1.12, 10000);
    const xAt = (idx) => padL + (idx / 11) * plotW;
    const yAt = (val) => padT + plotH - (val / maxY) * plotH;

    const compoundPts = proj.months.map((m, i) => [xAt(i), yAt(m.cumCompound)]);
    const basePts = proj.months.map((m, i) => [xAt(i), yAt(m.cumBase)]);

    const toPath = (pts) =>
      pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");

    const areaPath =
      toPath(compoundPts) +
      ` L${compoundPts[11][0].toFixed(1)},${(padT + plotH).toFixed(1)} L${compoundPts[0][0].toFixed(1)},${(padT + plotH).toFixed(1)} Z`;

    const gridLines = [0, 0.25, 0.5, 0.75, 1]
      .map((frac) => {
        const val = maxY * frac;
        const y = yAt(val);
        return `
          <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="rgba(20,19,18,0.11)" stroke-width="1" />
          <text x="${padL - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="#5c574f" font-size="10.5" font-family="Inter, sans-serif">${fmtCompactCurrency(val)}</text>
        `;
      })
      .join("");

    const xLabels = proj.months
      .map((m, i) => {
        const x = xAt(i);
        const isKey = m.month === 1 || m.month === 3 || m.month === 6 || m.month === 9 || m.month === 12;
        if (!isKey) return "";
        return `<text x="${x.toFixed(1)}" y="${H - 14}" text-anchor="middle" fill="#5c574f" font-size="10.5" font-family="Inter, sans-serif">M${m.month}</text>`;
      })
      .join("");

    const m3X = xAt(2);
    const m3Y = yAt(proj.months[2].cumCompound);
    const m12X = xAt(11);
    const m12CompY = yAt(proj.months[11].cumCompound);
    const m12BaseY = yAt(proj.months[11].cumBase);

    return `
      <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="12-month cumulative revenue projection chart">
        <defs>
          <linearGradient id="gilCompoundFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#96773f" stop-opacity="0.22" />
            <stop offset="100%" stop-color="#96773f" stop-opacity="0.01" />
          </linearGradient>
        </defs>
        ${gridLines}
        <line x1="${m3X.toFixed(1)}" y1="${padT}" x2="${m3X.toFixed(1)}" y2="${padT + plotH}" stroke="rgba(150,119,63,0.45)" stroke-width="1" stroke-dasharray="3 3" />
        <text x="${(m3X + 6).toFixed(1)}" y="${padT + 12}" fill="#96773f" font-size="10" font-weight="600" letter-spacing="1.1" font-family="Inter, sans-serif">90-DAY MARK</text>

        <path d="${areaPath}" fill="url(#gilCompoundFill)" />
        <path d="${toPath(basePts)}" fill="none" stroke="#8a8377" stroke-width="2" stroke-dasharray="5 5" />
        <path d="${toPath(compoundPts)}" fill="none" stroke="#96773f" stroke-width="2.6" />

        <circle cx="${m3X.toFixed(1)}" cy="${m3Y.toFixed(1)}" r="3.8" fill="#f5f2ec" stroke="#96773f" stroke-width="2" />
        <circle cx="${m12X.toFixed(1)}" cy="${m12CompY.toFixed(1)}" r="4.5" fill="#96773f" />
        <circle cx="${m12X.toFixed(1)}" cy="${m12BaseY.toFixed(1)}" r="3.5" fill="#8a8377" />

        <text x="${(m12X - 8).toFixed(1)}" y="${Math.max(padT + 14, m12CompY - 10).toFixed(1)}" text-anchor="end" fill="#141312" font-size="11.5" font-weight="600" font-family="Inter, sans-serif">${fmtCompactCurrency(proj.annualCompound)}</text>
        <text x="${(m12X - 8).toFixed(1)}" y="${Math.min(padT + plotH - 6, m12BaseY + 15).toFixed(1)}" text-anchor="end" fill="#5c574f" font-size="10.5" font-family="Inter, sans-serif">${fmtCompactCurrency(proj.annualBase)}</text>

        ${xLabels}
      </svg>
    `;
  }

  function buildShareUrl() {
    const url = new URL(window.location.href);
    url.search = "";
    url.hash = "";
    const params = new URLSearchParams({
      view: "client",
      company: state.company.trim() || "Prospective Partner",
      contact: state.contact.trim() || "Executive Team",
      city: state.city.trim() || "United States",
      vertical: state.vertical,
      spend: String(Math.round(Number(state.spend) || 10000)),
      list: String(Math.round(Number(state.list) || 0)),
      value: String(Math.round(Number(state.value) || 100)),
      tier: state.tier
    });
    url.search = params.toString();
    return url.toString();
  }

  function render() {
    const v = VERTICALS[state.vertical] || VERTICALS.dtc;
    const t = TIERS[state.tier] || TIERS.growth;
    const company = state.company.trim() || "Prospective Partner";
    const contact = state.contact.trim() || "Executive Team";
    const city = state.city.trim() || "United States";

    // Sidebar readouts
    el.readoutSpend.textContent = fmtCurrency(state.spend);
    el.readoutList.textContent = fmtNumber(state.list);
    el.readoutValue.textContent = fmtCurrency(state.value);
    el.labelValue.textContent = v.valueInputLabel;

    // Document title & metadata
    document.title = `${company} — 90-Day Growth Audit & Proposal | Gil Marketing`;
    const now = new Date();
    const monthYear = now.toLocaleDateString("en-US", { month: "long", year: "numeric" }).toUpperCase();
    el.docDate.textContent = monthYear;
    const refSlug = company.replace(/[^A-Za-z0-9]/g, "").slice(0, 4).toUpperCase() || "PROP";
    el.docRef.textContent = `PROPOSAL REF · GM-${now.getFullYear()}-${refSlug}`;

    // Cover & Thesis
    el.outCompanyHeader.textContent = company;
    el.outContactHeader.textContent = contact;
    el.outCityHeader.textContent = city;
    el.outCoverHeadline.innerHTML = v.headline(company);
    el.outCoverThesis.textContent = v.thesis({ ...state, company, contact, city });
    el.outVerticalLabel.textContent = v.label;
    el.outSpendLabel.textContent = `${fmtCurrency(state.spend)} / mo`;
    el.outListLabel.textContent = `${fmtNumber(state.list)} contacts`;
    el.outValueTitle.textContent = v.valueTitle;
    el.outValueLabel.textContent = fmtCurrency(state.value);

    // Projection
    el.outModelIntro.textContent = v.modelIntro({ ...state, company, contact, city });
    const proj = computeProjection(state);
    el.kpi90Day.textContent = fmtCompactCurrency(proj.q1Compound);
    el.kpi12Month.textContent = fmtCompactCurrency(proj.annualCompound);
    el.kpiLift.textContent = `+${fmtCompactCurrency(proj.annualLift)}`;
    el.kpiLiftPct.textContent = `+${Math.round(proj.liftPct)}% vs. Paid-Only Baseline`;
    el.kpiRoas.textContent = `${proj.m12Roas.toFixed(1)}×`;
    el.kpiRoasBase.textContent = `vs. ${proj.m12BaseRoas.toFixed(1)}× Paid-Only`;

    el.chartContainer.innerHTML = renderChartSvg(proj);

    const keyIndices = [
      { idx: 0, label: "Month 1 · Foundation" },
      { idx: 2, label: "Month 3 · 90-Day Mark" },
      { idx: 5, label: "Month 6 · Mid-Year Scale" },
      { idx: 11, label: "Month 12 · Compounded Run-Rate" }
    ];
    el.projectionTableBody.innerHTML = keyIndices
      .map(({ idx, label }) => {
        const r = proj.months[idx];
        return `
          <tr>
            <td>${label}</td>
            <td class="num">${fmtCurrency(r.spend)}</td>
            <td class="num">${fmtCurrency(r.paidOnly)}</td>
            <td class="num">+${fmtCurrency(r.emailSmsLift)}</td>
            <td class="num">${fmtCurrency(r.totalMonthly)}</td>
            <td class="num">${r.blendedRoas.toFixed(1)}&times;</td>
          </tr>
        `;
      })
      .join("");

    // Roadmap
    el.roadmapGrid.innerHTML = v.roadmap
      .map(
        (col) => `
          <div class="roadmap-col">
            <div class="roadmap-phase">${col.phase}</div>
            <h3 class="roadmap-title">${col.title}</h3>
            <ul class="roadmap-list">
              ${col.items.map((item) => `<li>${item.replaceAll("{{CITY}}", esc(city)).replaceAll("{{COMPANY}}", esc(company))}</li>`).join("")}
            </ul>
          </div>
        `
      )
      .join("");

    // Investment & Signature
    el.outTierName.textContent = t.name;
    el.outTierSummary.textContent = t.summary;
    el.outTierPrice.textContent = t.price;
    el.outTierTerms.textContent = t.terms;
    el.outTierDeliverables.innerHTML = t.deliverables.map((d) => `<li>${esc(d)}</li>`).join("");

    el.outCompanyCta.textContent = company;
    el.outCompanySig.textContent = company.toUpperCase();
    el.outContactSig.textContent = contact;
    el.outCompanyFooter.textContent = company.toUpperCase();

    const mailSubject = encodeURIComponent(`${company} — 90-Day Growth Proposal Kickoff (${t.name})`);
    const mailBody = encodeURIComponent(
      `Hi Brandon,\n\nWe reviewed the Gil Marketing 90-Day Growth Proposal for ${company} (${t.name} — ${t.price}) and would like to schedule our kickoff.\n\nBest,\n${contact}`
    );
    el.btnApproveMail.href = `mailto:brandon@gil.marketing?subject=${mailSubject}&body=${mailBody}`;

    // Update Client Preview Link
    el.btnPreviewClient.href = buildShareUrl();
  }

  function syncInputsFromState() {
    el.company.value = state.company;
    el.contact.value = state.contact;
    el.city.value = state.city;
    el.vertical.value = state.vertical;
    el.spend.value = state.spend;
    el.list.value = state.list;
    el.value.value = state.value;
    el.tier.value = state.tier;
  }

  function setActivePreset(presetKey) {
    el.presetBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.preset === presetKey);
    });
  }

  function loadFromUrl() {
    const params = new URLSearchParams(window.location.search);
    if (params.get("view") === "client") {
      document.body.classList.add("is-client-view");
    }

    let customLoaded = false;
    if (params.has("company")) {
      state.company = params.get("company");
      customLoaded = true;
    }
    if (params.has("contact")) state.contact = params.get("contact");
    if (params.has("city")) state.city = params.get("city");
    if (params.has("vertical") && VERTICALS[params.get("vertical")]) {
      state.vertical = params.get("vertical");
    }
    if (params.has("spend")) {
      const n = Number(params.get("spend"));
      if (Number.isFinite(n) && n > 0) state.spend = n;
    }
    if (params.has("list")) {
      const n = Number(params.get("list"));
      if (Number.isFinite(n) && n >= 0) state.list = n;
    }
    if (params.has("value")) {
      const n = Number(params.get("value"));
      if (Number.isFinite(n) && n > 0) state.value = n;
    }
    if (params.has("tier") && TIERS[params.get("tier")]) {
      state.tier = params.get("tier");
    }

    if (!customLoaded) {
      setActivePreset("multifamily");
    }
  }

  function closeDrawer() {
    document.body.classList.remove("drawer-open");
    if (el.mobileToggleDrawer) el.mobileToggleDrawer.setAttribute("aria-expanded", "false");
  }

  function openDrawer() {
    document.body.classList.add("drawer-open");
    if (el.mobileToggleDrawer) el.mobileToggleDrawer.setAttribute("aria-expanded", "true");
  }

  function bindEvents() {
    const onFieldChange = () => {
      state.company = el.company.value;
      state.contact = el.contact.value;
      state.city = el.city.value;
      state.vertical = el.vertical.value;
      state.spend = Math.max(0, Number(el.spend.value) || 0);
      state.list = Math.max(0, Number(el.list.value) || 0);
      state.value = Math.max(0, Number(el.value.value) || 0);
      state.tier = el.tier.value;
      setActivePreset(null);
      render();
    };

    [el.company, el.contact, el.city, el.spend, el.list, el.value].forEach((input) => {
      input.addEventListener("input", onFieldChange);
    });
    [el.vertical, el.tier].forEach((sel) => {
      sel.addEventListener("change", onFieldChange);
    });

    el.presetBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.preset;
        if (!PRESETS[key]) return;
        Object.assign(state, PRESETS[key]);
        syncInputsFromState();
        setActivePreset(key);
        render();
      });
    });

    el.btnCopyShare.addEventListener("click", async () => {
      const shareUrl = buildShareUrl();
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(shareUrl);
        } else {
          const ta = document.createElement("textarea");
          ta.value = shareUrl;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
        }
        el.copyShareLabel.textContent = "Client Link Copied";
        setTimeout(() => {
          el.copyShareLabel.textContent = "Copy Client Share Link";
        }, 2200);
      } catch {
        el.copyShareLabel.textContent = "Link Ready (Preview →)";
        setTimeout(() => {
          el.copyShareLabel.textContent = "Copy Client Share Link";
        }, 2200);
      }
    });

    const triggerPrint = () => window.print();
    el.btnExportPdf.addEventListener("click", triggerPrint);
    el.btnClientPrint.addEventListener("click", triggerPrint);
    el.mobileExportPdf.addEventListener("click", triggerPrint);

    el.mobileToggleDrawer.addEventListener("click", () => {
      if (document.body.classList.contains("drawer-open")) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });
    el.closeSidebarBtn.addEventListener("click", closeDrawer);
    el.builderBackdrop.addEventListener("click", closeDrawer);
  }

  loadFromUrl();
  syncInputsFromState();
  bindEvents();
  render();
})();
