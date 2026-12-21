export type ServiceCategory =
  | "Amazon Growth"
  | "Banking & Wallets"
  | "US LLC Formation"
  | "Brand & IP";

export interface ServiceStep {
  step: string;
  title: string;
  detail: string;
}

export interface ServicePackage {
  name: string;
  badge?: string;
  summary: string;
  items: string[];
  href?: string;
  ctaLabel?: string;
}

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface SupportedCountry {
  flag: string;
  name: string;
  doc: string;
  tag?: string;
}

export interface ServiceItem {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  category: ServiceCategory;
  badge: string;
  tagline: string;
  description: string;
  image: string;
  metrics: { label: string; value: string }[];
  highlights: string[];
  process: ServiceStep[];
  packages?: ServicePackage[];
  deliverables: string[];
  faqs?: ServiceFaq[];
  countries?: SupportedCountry[];
}

export const BRAND = {
  name: "Anees IT Firm",
  shortName: "anees",
  tagline: "Accelerate Online Success",
  subTagline: "Expert Amazon Scaling, US LLC Formation & Global Banking Infrastructure",
  phoneUS: "+1 (850) 213-9930",
  phonePK: "+92 314 2573033",
  whatsappUrl: "https://wa.me/923142573033",
  email: "info@amazonfastservices.com",
  calendlyUrl: "https://calendly.com/amazonfastservice1/new-meeting-1",
  markets: ["United States", "United Kingdom", "Germany", "Netherlands", "Canada", "UAE"],
};

export const SERVICES: ServiceItem[] = [
  {
    slug: "amazon-account-creation",
    number: "01",
    title: "Amazon Account Creation",
    shortTitle: "Seller Central Setup",
    category: "Amazon Growth",
    badge: "Zero Rejection Setup",
    tagline: "Verified Amazon Seller Central Account Creation & Identity Compliance",
    description:
      "We create and verify your Amazon Seller Central account safely from start to finish—auditing your ID (CNIC/Passport for Pakistan, Aadhaar/Passport for India, National ID globally), utility bill, bank statement, and tax interview for zero-rejection approval.",
    image: "/images/srv-account.jpg",
    metrics: [
      { label: "Approval Rate", value: "99.4%" },
      { label: "Setup Window", value: "3-5 Days" },
      { label: "Markets", value: "US / UK / EU" },
    ],
    highlights: [
      "Fresh dedicated email & clean IP hygiene",
      "CNIC / Passport / Aadhaar pre-verification audit",
      "Utility bill & bank statement address matching",
      "Tax interview (W-8BEN / W-9) & deposit method setup",
    ],
    process: [
      { step: "01", title: "Account Email & Hygiene", detail: "Set up a fresh, isolated Gmail account with zero prior Seller Central links." },
      { step: "02", title: "Bank Statement Audit", detail: "Verify Wise, Payoneer, or local bank statement formatting with exact name and address match." },
      { step: "03", title: "Identity Verification", detail: "Prepare high-resolution scans of CNIC, Passport, or Aadhaar Card for instant KYC clearance." },
      { step: "04", title: "Utility Bill & Tax Interview", detail: "Match electricity, gas, water, or internet bill details and complete Amazon tax & video verification." },
    ],
    deliverables: [
      "Fully verified Amazon Seller Central account",
      "Document compliance pre-audit report",
      "Deposit & charge method configuration",
      "Post-verification account health checklist",
    ],
  },
  {
    slug: "amazon-wholesale-fba",
    number: "02",
    title: "Wholesale Account Management",
    shortTitle: "Wholesale FBA",
    category: "Amazon Growth",
    badge: "Turnkey Wholesale",
    tagline: "Complete USA Amazon Wholesale FBA Operations & Profit-Share Scaling",
    description:
      "End-to-end management of your USA Amazon Wholesale FBA store: direct brand approvals, genuine supplier purchasing, Send-to-Amazon (STA) shipment plans, prep center labeling, Buy Box optimization, and weekly profit reporting.",
    image: "/images/srv-growth.jpg",
    metrics: [
      { label: "Active Stores", value: "300+" },
      { label: "Retention Rate", value: "98.2%" },
      { label: "Account Health", value: "100%" },
    ],
    highlights: [
      "Direct brand approvals & genuine distributor invoices",
      "Profitable product sourcing & margin verification",
      "Send-to-Amazon (STA) & prep center coordination",
      "Daily Buy Box, inventory & account health management",
    ],
    process: [
      { step: "01", title: "Brand Approvals & Buying", detail: "Apply for brand approvals, vet wholesale distributors, verify margins, and purchase stock with real invoices." },
      { step: "02", title: "Prep & FBA Shipments", detail: "Create Amazon shipping plans, send FNSKU labels to prep centers, and track inbound FBA deliveries." },
      { step: "03", title: "Daily Store Management", detail: "Optimize pricing & Buy Box share, monitor stock levels, maintain 100% account health, and deliver weekly profit reports." },
    ],
    deliverables: [
      "Phase 1 & 2: Business setup, brand approvals & launch",
      "Phase 3: Ongoing profit-share store operations",
      "Weekly sales, ROI & inventory replenishment sheets",
      "Dedicated 1-on-1 Amazon Wholesale specialist",
    ],
    packages: [
      {
        name: "Phase 01 — Business Setup & Brand Approvals",
        badge: "Phase 1 · Setup",
        summary: "We help you connect with brands and suppliers, check profitable products, and place your first inventory order.",
        items: [
          "Brand applications & LOA approvals",
          "Trusted supplier account setup",
          "Profitable product research & margin checks",
          "First wholesale inventory purchase",
        ],
      },
      {
        name: "Phase 02 — Store Launch & FBA Shipments",
        badge: "Phase 2 · Launch",
        summary: "We prepare your products for Amazon, manage shipments, and get your inventory ready for live Buy Box sales.",
        items: [
          "Send-to-Amazon (STA) shipment plans",
          "Product FNSKU labels & packaging",
          "Prep center coordination",
          "First inventory sent to Amazon FBA",
        ],
      },
      {
        name: "Phase 03 — Ongoing Store Management (Profit Share)",
        badge: "Phase 3 · Profit Share",
        summary: "Once your store starts making sales, we manage daily operations through a profit-sharing model instead of a fixed monthly fee.",
        items: [
          "Daily Buy Box & price updates",
          "Inventory & stock-level management",
          "Regular profitable stock purchases",
          "Monthly sales & profit reports",
        ],
      },
    ],
    faqs: [
      {
        q: "How does your Amazon Wholesale management service work?",
        a: "We manage your store end-to-end across 3 phases: brand approvals & product buying, prep-center & FBA shipment management, and daily Seller Central operations.",
      },
      {
        q: "What is included in brand purchasing?",
        a: "We apply for direct brand approvals, vet authorized wholesale distributors, verify ROI/profit margins, and purchase genuine stock with real invoices.",
      },
      {
        q: "How do you manage FBA shipments?",
        a: "We create Send-to-Amazon (STA) shipping plans, send product labels to US prep centers, coordinate packing, and track shipments until received by Amazon.",
      },
      {
        q: "How does the profit-sharing model work?",
        a: "After Phase 1 & 2 business setup and launch, Phase 3 runs on a transparent profit-share model—aligning our team directly with your store's net profit.",
      },
    ],
  },
  {
    slug: "amazon-private-label",
    number: "03",
    title: "Private Label Account Management",
    shortTitle: "Private Label",
    category: "Amazon Growth",
    badge: "Brand Building",
    tagline: "Launch & Scale Your Own Private Label Brand on Amazon",
    description:
      "From winning product research and manufacturer sourcing to custom packaging, photography, A+ Content, and aggressive PPC launch—we build your proprietary Amazon brand from concept to category leader.",
    image: "/images/srv-growth.jpg",
    metrics: [
      { label: "Launch Time", value: "2-4 Wks" },
      { label: "Avg Revenue Lift", value: "+345%" },
      { label: "Support", value: "24/7" },
    ],
    highlights: [
      "Data-backed product & competitor gap analysis",
      "Verified manufacturer sourcing & sample QA",
      "Custom packaging, branding & listing copywriting",
      "Full launch ranking, PPC & inventory scaling",
    ],
    process: [
      { step: "01", title: "Product & Competitor Research", detail: "Identify high-demand, low-competition niches using Helium 10, Jungle Scout, and review-gap analysis." },
      { step: "02", title: "Sourcing & Quality Control", detail: "Negotiate with manufacturers, arrange samples, inspect quality, and design custom FBA-ready packaging." },
      { step: "03", title: "Listing, Photography & A+", detail: "Produce studio product photography, conversion-focused titles/bullets, and A+ Content." },
      { step: "04", title: "Launch & PPC Scaling", detail: "Execute keyword ranking campaigns, manage ad budgets, and scale organic velocity." },
    ],
    deliverables: [
      "Complete 8-stage Private Label launch roadmap",
      "Supplier shortlist, cost breakdown & sample report",
      "SEO-indexed Amazon listing & A+ Content",
      "Ongoing PPC & inventory growth management",
    ],
  },
  {
    slug: "a-content-ebc",
    number: "04",
    title: "A+ Content & EBC",
    shortTitle: "A+ Content & EBC",
    category: "Amazon Growth",
    badge: "Conversion Design",
    tagline: "High-Converting Amazon A+ Content & Enhanced Brand Content Design",
    description:
      "Transform your Amazon product detail page with custom editorial graphics, comparison charts, brand story modules, and persuasive copywriting engineered to increase conversion rates.",
    image: "/images/srv-growth.jpg",
    metrics: [
      { label: "CVR Lift", value: "+18-32%" },
      { label: "Modules", value: "Full Set" },
      { label: "Upload", value: "Included" },
    ],
    highlights: [
      "Custom product hero & feature callout graphics",
      "Persuasive, scannable product descriptions",
      "Cohesive Brand Story carousel module",
      "Cross-sell comparison charts & Seller Central upload",
    ],
    process: [
      { step: "01", title: "Product Images", detail: "Design crisp lifestyle and feature-callout visuals that showcase product value." },
      { step: "02", title: "Product Descriptions", detail: "Write clear, benefit-driven copy that answers buyer objections." },
      { step: "03", title: "Brand Story & Comparison Charts", detail: "Build your Brand Story module and cross-product comparison matrix." },
      { step: "04", title: "Page Design & Upload", detail: "Assemble responsive desktop/mobile layouts and upload directly to Seller Central." },
    ],
    deliverables: [
      "Complete A+ Content visual modules",
      "Brand Story module & comparison chart",
      "SEO alt-text & Seller Central submission",
    ],
  },
  {
    slug: "amazon-ppc-advertising",
    number: "05",
    title: "Amazon PPC Advertising",
    shortTitle: "PPC Advertising",
    category: "Amazon Growth",
    badge: "ACoS Optimization",
    tagline: "Data-Driven Amazon PPC Campaigns That Lower ACoS & Boost Organic Rank",
    description:
      "We structure, launch, and daily-optimize Sponsored Products, Sponsored Brands, and Sponsored Display campaigns—cutting wasted ad spend while accelerating sales velocity.",
    image: "/images/srv-growth.jpg",
    metrics: [
      { label: "Focus", value: "Low ACoS" },
      { label: "Reporting", value: "Weekly" },
      { label: "Bidding", value: "Daily" },
    ],
    highlights: [
      "Deep keyword harvesting & negative keyword sculpting",
      "Structured Auto, Broad, Phrase & Exact campaigns",
      "Daily bid & budget optimization to cut wasted spend",
      "Transparent TACoS, ACoS & ROAS reporting",
    ],
    process: [
      { step: "01", title: "Keyword Research", detail: "Map high-intent buyer search terms and competitor ASIN targets." },
      { step: "02", title: "Campaign Architecture", detail: "Launch segmented Sponsored Products & Brand campaigns with clean match types." },
      { step: "03", title: "Budget & Bid Control", detail: "Manage daily ad budgets and harvest converting search terms." },
      { step: "04", title: "Wasted Spend Elimination", detail: "Prune non-converting clicks with negative keywords and deliver weekly performance reports." },
    ],
    deliverables: [
      "Full keyword & competitor ASIN targeting matrix",
      "Multi-tier PPC campaign setup",
      "Weekly ACoS, spend & sales velocity report",
    ],
  },
  {
    slug: "product-hunting",
    number: "06",
    title: "Product Hunting & Sourcing",
    shortTitle: "Product Hunting",
    category: "Amazon Growth",
    badge: "Helium 10 & Jungle Scout",
    tagline: "Find High-Margin, Low-Competition Winning Products & Verified Suppliers",
    description:
      "We combine Helium 10, Jungle Scout, real market velocity data, and supplier negotiation to uncover profitable products tailored to your capital and risk profile.",
    image: "/images/srv-growth.jpg",
    metrics: [
      { label: "Tools", value: "H10 + JS" },
      { label: "Margin Target", value: "25%+" },
      { label: "Sourcing", value: "Verified" },
    ],
    highlights: [
      "Demand, seasonality & BSR stability analysis",
      "Competitor review & price-war risk audit",
      "Landed cost, FBA fee & net profit modeling",
      "Supplier vetting, negotiation & sample QA",
    ],
    process: [
      { step: "01", title: "Product Research", detail: "Screen niches with consistent monthly demand and healthy unit economics." },
      { step: "02", title: "Competition Check", detail: "Analyze top 10 sellers, review moats, and brand dominance." },
      { step: "03", title: "Profit Calculation", detail: "Model COGS, freight, Amazon referral/FBA fees, and net ROI." },
      { step: "04", title: "Supplier & Sample QA", detail: "Shortlist vetted manufacturers/wholesalers, negotiate MOQs, and inspect samples." },
    ],
    deliverables: [
      "Winning product dossier with full profit sheet",
      "Competitor & keyword demand breakdown",
      "Vetted supplier quotes & sample checklist",
    ],
  },
  {
    slug: "payoneer-wallet",
    number: "07",
    title: "Payoneer Setup",
    shortTitle: "Payoneer Wallet",
    category: "Banking & Wallets",
    badge: "450+ Setups · 99% Approval",
    tagline: "Flawless Payoneer Business Account Opening & Amazon Payout Verification",
    description:
      "Opening a Payoneer account incorrectly is the #1 cause of frozen Amazon funds. We audit your LLC, IDs, and utility bills before applying to unlock multi-currency receiving accounts with lowest conversion fees.",
    image: "/images/payoneer-card.webp",
    metrics: [
      { label: "Success Rate", value: "99%" },
      { label: "Setups", value: "450+" },
      { label: "Turnaround", value: "24-48h" },
    ],
    highlights: [
      "Pre-submission LLC, ID & address compliance audit",
      "USD, GBP, EUR & multi-currency receiving accounts",
      "Seamless Amazon Seller Central deposit linkage",
      "Fee optimization for international withdrawals",
    ],
    process: [
      { step: "01", title: "Document Compliance Check", detail: "Verify LLC EIN, passport/CNIC, and proof of address alignment." },
      { step: "02", title: "Account Registration & KYC", detail: "Submit clean application to prevent verification loops or holds." },
      { step: "03", title: "Amazon Payout Integration", detail: "Link USD receiving details directly into Seller Central." },
    ],
    deliverables: [
      "Verified Payoneer Business account",
      "Multi-currency Global Payment Service details",
      "Seller Central payout configuration",
    ],
  },
  {
    slug: "wise-wallet",
    number: "08",
    title: "Wise Setup",
    shortTitle: "Wise Business",
    category: "Banking & Wallets",
    badge: "Mid-Market FX",
    tagline: "Verified Wise Business Account for Global Wires & Amazon Payouts",
    description:
      "Receive USD, GBP, and EUR bank details that match Amazon Seller Central requirements, and transfer funds at real mid-market exchange rates without losing 3-5% to traditional banks.",
    image: "/images/srv-wise.jpg",
    metrics: [
      { label: "FX Rate", value: "Mid-Market" },
      { label: "Currencies", value: "40+" },
      { label: "Status", value: "100% Verified" },
    ],
    highlights: [
      "Dedicated US routing & account numbers for Amazon",
      "Real mid-market exchange rates with transparent fees",
      "Unified dashboard for cards, wires & supplier payouts",
      "Fast compliance & address verification",
    ],
    process: [
      { step: "01", title: "Sign Up & Verify", detail: "Prepare business formation docs and identity verification." },
      { step: "02", title: "Multi-Currency Details", detail: "Activate USD, GBP, and EUR local receiving accounts." },
      { step: "03", title: "Sync with Amazon", detail: "Connect verified USD account details to Seller Central." },
    ],
    deliverables: [
      "Verified Wise Business account",
      "USD/GBP/EUR local bank coordinates",
      "Amazon deposit & supplier wire readiness",
    ],
  },
  {
    slug: "airwallex-wallet",
    number: "09",
    title: "Airwallex Setup",
    shortTitle: "Airwallex",
    category: "Banking & Wallets",
    badge: "11+ Currencies",
    tagline: "Global Airwallex Business Accounts & Unlimited Virtual Visa Cards",
    description:
      "Open local receiving accounts in 11+ currencies instantly. Receive Amazon payouts without forced conversions and issue unlimited virtual Visa cards for inventory and ad spend with zero FX fees.",
    image: "/images/airwallex-card.webp",
    metrics: [
      { label: "Sellers Verified", value: "100+" },
      { label: "Local Accounts", value: "11+" },
      { label: "Virtual Cards", value: "Unlimited" },
    ],
    highlights: [
      "Local accounts in USD, EUR, GBP, HKD & more",
      "Market-leading interbank FX rates",
      "Unlimited virtual Visa company cards for ads & stock",
      "Automated Xero & QuickBooks accounting sync",
    ],
    process: [
      { step: "01", title: "Compliance Packaging", detail: "Prepare UBO, LLC, and e-commerce store proof." },
      { step: "02", title: "Global Account Activation", detail: "Unlock 11+ currency wallets and virtual cards." },
      { step: "03", title: "Store & Card Integration", detail: "Connect to Amazon Seller Central and ad platforms." },
    ],
    deliverables: [
      "Verified Airwallex Business account",
      "Multi-currency local receiving details",
      "Virtual Visa card issuance enabled",
    ],
  },
  {
    slug: "stripe-setup",
    number: "10",
    title: "Stripe Setup",
    shortTitle: "Stripe Gateway",
    category: "Banking & Wallets",
    badge: "Global Payments",
    tagline: "Verified US Stripe Account Setup for E-Commerce & Brand Stores",
    description:
      "Accept global credit card, Apple Pay, and local payment methods seamlessly on Shopify, WooCommerce, or custom storefronts with full US compliance and 2-day automated payouts.",
    image: "/images/stripe-hero.webp",
    metrics: [
      { label: "Payout Speed", value: "2 Days" },
      { label: "Compliance", value: "100%" },
      { label: "Currencies", value: "135+" },
    ],
    highlights: [
      "US LLC + EIN compliant Stripe verification",
      "Shopify, WooCommerce & custom checkout integration",
      "Radar chargeback protection & automated payouts",
      "Zero verification bottlenecks",
    ],
    process: [
      { step: "01", title: "Business Verification", detail: "Align US LLC, EIN, and domain compliance before submission." },
      { step: "02", title: "Gateway Configuration", detail: "Enable card, Apple Pay, and global acquiring routing." },
      { step: "03", title: "Live Payouts", detail: "Link US business bank account for automated 2-day settlements." },
    ],
    deliverables: [
      "Fully verified US Stripe merchant account",
      "Storefront checkout integration",
      "Bank settlement & dispute rules configured",
    ],
  },
  {
    slug: "chase-bank",
    number: "11",
    title: "Chase Bank Setup",
    shortTitle: "Chase Bank",
    category: "Banking & Wallets",
    badge: "Tier-1 Physical US Bank",
    tagline: "Remote US Chase Business Banking for High-Volume Amazon Sellers",
    description:
      "Secure tier-1 physical US banking with Chase remotely—no rolling reserves, high-limit global wire transfers, Chase Ink Business cards, and Ultimate Rewards on inventory & ad spend.",
    image: "/images/chase-hand.webp",
    metrics: [
      { label: "Active Sellers", value: "100+" },
      { label: "Travel Needed", value: "0% Remote" },
      { label: "Compliance", value: "100%" },
    ],
    highlights: [
      "100% remote setup without traveling to the USA",
      "High-limit international wire transfers to suppliers",
      "Chase Ink Business cards & Ultimate Rewards",
      "Tier-1 banking stability with zero rolling reserves",
    ],
    process: [
      { step: "01", title: "US Entity Structuring", detail: "Ensure LLC, EIN, and commercial address meet Chase branch standards." },
      { step: "02", title: "Branch Onboarding", detail: "Coordinate remote verification and account activation." },
      { step: "03", title: "Seller Central Sync", detail: "Link Chase routing/account numbers for direct Amazon payouts." },
    ],
    deliverables: [
      "Active US Chase Business checking account",
      "Physical & virtual Chase Ink card eligibility",
      "Global wire & ACH payment access",
    ],
  },
  {
    slug: "bank-of-america",
    number: "12",
    title: "Bank of America Setup",
    shortTitle: "Bank of America",
    category: "Banking & Wallets",
    badge: "Tier-1 Physical US Bank",
    tagline: "Remote US Bank of America Business Advantage Account Setup",
    description:
      "Establish a top-tier physical Bank of America business account remotely to store USD payouts safely, send instant supplier wires/ACH, and unlock corporate Visa/Mastercard credit lines.",
    image: "/images/boa-hand.webp",
    metrics: [
      { label: "Active Sellers", value: "100+" },
      { label: "Travel Needed", value: "0% Remote" },
      { label: "Rating", value: "5.0 ★" },
    ],
    highlights: [
      "Tier-1 physical US bank credibility with Amazon",
      "Instant ACH & international wire transfers",
      "Corporate Visa/Mastercard for ad spend & inventory",
      "No third-party wallet freezes or rolling reserves",
    ],
    process: [
      { step: "01", title: "Entity & Address Prep", detail: "Structure compliant US LLC & commercial banking resolutions." },
      { step: "02", title: "Remote Account Opening", detail: "Complete Bank of America Business Advantage onboarding." },
      { step: "03", title: "Direct Payout Setup", detail: "Connect directly to Amazon Seller Central for USD settlements." },
    ],
    deliverables: [
      "Verified Bank of America Business Advantage account",
      "Corporate debit/credit card access",
      "Full global wire & cash-flow dashboard",
    ],
  },
  {
    slug: "llc-formation",
    number: "13",
    title: "US LLC Formation",
    shortTitle: "US LLC Overview",
    category: "US LLC Formation",
    badge: "All US States",
    tagline: "Complete US Company Setup for Non-Residents & Global Amazon Sellers",
    description:
      "Register your US LLC 100% online from anywhere—complete with state filing, registered agent, US address, IRS EIN tax number, FinCEN BOI filing, and business bank setup for Amazon Wholesale and Stripe.",
    image: "/images/srv-llc.jpg",
    metrics: [
      { label: "State Tax", value: "0%" },
      { label: "Approval", value: "2–5 Days" },
      { label: "EIN Filing", value: "Included" },
    ],
    highlights: [
      "100% Non-Resident Remote Setup — no US visa, travel, or SSN required; form purely with your passport",
      "US Business Banking & Stripe Ready — guaranteed support for Mercury, Relay, Wise, Chase & Stripe",
      "Amazon US Seller Central Compliant — US physical address, EIN & documentation to pass verification",
      "Mandatory FinCEN BOI Included — Beneficial Ownership Information filed with the US Treasury at no extra cost",
    ],
    process: [
      { step: "01", title: "State & Name Selection", detail: "Pick your ideal state (Wyoming, Florida, or Texas) and provide company name options with passport copy." },
      { step: "02", title: "Secretary of State Approval", detail: "We file your Articles of Organization with registered agent appointment and commercial US address." },
      { step: "03", title: "IRS Federal EIN Issuance", detail: "We submit Form SS-4 directly to the IRS to assign your official Employer Identification Number without SSN." },
      { step: "04", title: "Bank Account & Amazon Launch", detail: "We guide your application for US business bank accounts (Mercury/Relay/Wise/Chase) and connect to Seller Central." },
    ],
    packages: [
      {
        name: "Wyoming LLC — #1 Choice for Non-Residents",
        badge: "Most Popular · Turnkey Setup",
        summary: "Top privacy, anonymous member protection, $0 state income tax, and the lowest ongoing annual report fees in the nation.",
        items: [
          "Strong Privacy & Anonymity",
          "Low Annual Report Fees",
          "0% State Income Tax",
          "Fastest Approval Timeline (2–4 Days)",
        ],
        href: "/services/wyoming-llc",
        ctaLabel: "View Full Wyoming LLC Details",
      },
      {
        name: "Florida LLC — East Coast E-Commerce Gateway",
        badge: "Best Value · Turnkey Setup",
        summary: "Ideal for sellers importing cargo through East Coast ports. Direct Sunbiz electronic processing and $0 personal state income tax.",
        items: [
          "State Filing Fee Included",
          "0% Personal Income Tax",
          "Direct Sunbiz Electronic Filing",
          "Prime Amazon East Coast Hub",
        ],
        href: "/services/florida-llc",
        ctaLabel: "View Full Florida LLC Details",
      },
      {
        name: "Texas LLC — Commercial Industrial Powerhouse",
        badge: "High Growth · Turnkey Setup",
        summary: "Establish your firm in the #2 economy in the US with top-tier corporate status and central logistics across 25+ Amazon fulfillment centers.",
        items: [
          "Texas SOS Fee Included",
          "0% Personal Income Tax",
          "Top Corporate Prestige",
          "Tier-1 Physical Bank Weight",
        ],
        href: "/services/texas-llc",
        ctaLabel: "View Full Texas LLC Details",
      },
    ],
    deliverables: [
      "Articles of Organization / Certificate of Formation",
      "IRS Federal EIN Confirmation Letter (Form SS-4)",
      "1-Year Registered Agent & Commercial US Street Address",
      "Custom Operating Agreement & Mandatory FinCEN BOI Filing",
      "US Business Bank & Amazon Seller Central Onboarding",
    ],
    faqs: [
      {
        q: "Which state is best for my Amazon FBA business?",
        a: "Over 70% of international sellers choose Wyoming for its member anonymity, 0% state tax, and lowest annual fees. Florida is ideal for East Coast port imports, while Texas offers unmatched physical banking prestige and central US FBA hubs.",
      },
      {
        q: "Can I form a US LLC if I don't live in the United States?",
        a: "Yes. 100% of our US LLC formations are completed remotely without any US residency, visa, travel, or Social Security Number (SSN).",
      },
      {
        q: "What documents do I need to get started?",
        a: "Only a clear scan of your valid passport, your residential address, and 2–3 preferred company name choices.",
      },
      {
        q: "Will this LLC allow me to accept international payments?",
        a: "Yes. Your US LLC + IRS EIN qualifies you for US business banking (Chase, Bank of America, Mercury, Relay, Wise, Payoneer) as well as Stripe and Amazon US payouts.",
      },
    ],
  },
  {
    slug: "wyoming-llc",
    number: "14",
    title: "Wyoming LLC",
    shortTitle: "Wyoming LLC",
    category: "US LLC Formation",
    badge: "#1 Non-Resident Choice",
    tagline: "Anonymous Privacy, 0% State Income Tax & Lowest Annual Fees",
    description:
      "Over 70% of our international Amazon sellers choose Wyoming—featuring member anonymity, 0% personal & corporate state income tax, strong asset protection, and fast 2-4 day approval.",
    image: "/images/srv-llc.jpg",
    metrics: [
      { label: "Filing Speed", value: "2-4 Days" },
      { label: "Income Tax", value: "0%" },
      { label: "Privacy", value: "Anonymous" },
    ],
    highlights: [
      "Anonymous LLC — owner names kept off public records",
      "0% state personal & corporate income tax",
      "Lowest annual report fee in the USA",
      "IRS EIN issued in 10-14 business days without SSN",
    ],
    process: [
      { step: "01", title: "Wyoming SOS Filing", detail: "Fast electronic filing with Wyoming Secretary of State (2-4 days)." },
      { step: "02", title: "Registered Agent & Address", detail: "1-year Wyoming registered agent + commercial mail forwarding." },
      { step: "03", title: "EIN & Banking Pack", detail: "Non-resident IRS EIN + Operating Agreement + bank setup." },
    ],
    deliverables: [
      "Wyoming Certificate of Organization",
      "IRS EIN Tax ID & FinCEN BOI Filing",
      "1-Year Wyoming Registered Agent",
      "Operating Agreement & Banking Resolution",
    ],
  },
  {
    slug: "florida-llc",
    number: "15",
    title: "Florida LLC",
    shortTitle: "Florida LLC",
    category: "US LLC Formation",
    badge: "East Coast FBA Hub",
    tagline: "Direct Sunbiz Filing, 0% Personal Tax & Prime East Coast Port Access",
    description:
      "Ideal for Amazon sellers importing containers through PortMiami or Port Everglades into East Coast FBA centers. Includes direct Sunbiz electronic filing, state fee, EIN, and commercial address.",
    image: "/images/srv-llc.jpg",
    metrics: [
      { label: "Filing Speed", value: "3-5 Days" },
      { label: "Personal Tax", value: "0%" },
      { label: "Franchise Tax", value: "$0" },
    ],
    highlights: [
      "Florida Division of Corporations (Sunbiz) filing fee included",
      "0% constitutionally protected personal state income tax",
      "Prime East Coast logistics & port proximity",
      "High commercial banking prestige",
    ],
    process: [
      { step: "01", title: "Sunbiz Electronic Filing", detail: "Direct filing with Florida Division of Corporations." },
      { step: "02", title: "Florida Address & Agent", detail: "1-year Registered Agent + commercial Florida street address." },
      { step: "03", title: "EIN, BOI & Banking", detail: "IRS EIN + custom Operating Agreement + FinCEN BOI + bank support." },
    ],
    deliverables: [
      "Stamped Sunbiz Articles of Organization",
      "Commercial Florida Street Address with mail forwarding",
      "Federal EIN & Mandatory FinCEN BOI Filing",
      "Custom Florida LLC Operating Agreement",
    ],
  },
  {
    slug: "texas-llc",
    number: "16",
    title: "Texas LLC",
    shortTitle: "Texas LLC",
    category: "US LLC Formation",
    badge: "#2 US Economy",
    tagline: "Central US FBA Mega-Hub & $0 Franchise Tax Under $2.47M Revenue",
    description:
      "Establish your firm in the #2 US economy with 25+ Amazon Fulfillment Centers (DFW, Houston, Austin), $0 Texas Franchise Tax under $2.47M revenue, and tier-1 physical bank prestige.",
    image: "/images/srv-llc.jpg",
    metrics: [
      { label: "Tax Exempt", value: "<$2.47M" },
      { label: "FBA Hubs", value: "25+" },
      { label: "Personal Tax", value: "0%" },
    ],
    highlights: [
      "Texas Secretary of State statutory filing fee included",
      "$0 Texas Franchise Tax for businesses under $2.47M",
      "Central US distribution across 25+ FBA warehouses",
      "Maximum trust with Chase & Bank of America",
    ],
    process: [
      { step: "01", title: "Texas SOS Filing", detail: "Official Certificate of Formation filed with Texas Secretary of State." },
      { step: "02", title: "Agent & Mail Scanning", detail: "1-year Texas Registered Agent + commercial street address." },
      { step: "03", title: "EIN & Banking Guidance", detail: "IRS EIN + Member Certificates + Mercury/Relay/Wise/Chase support." },
    ],
    deliverables: [
      "Texas Certificate of Formation & Stamped SOS Filing",
      "1-Year Texas Registered Agent & Street Address",
      "IRS Federal EIN & FinCEN BOI Filing",
      "Custom Texas LLC Operating Agreement & Member Certificates",
    ],
  },
  {
    slug: "brand-approvals",
    number: "17",
    title: "Brand Approvals",
    shortTitle: "Brand Approvals",
    category: "Brand & IP",
    badge: "LOA + Paid Invoices",
    tagline: "Official Amazon Brand Approvals & Seller Central Ungating in 3-5 Days",
    description:
      "Get official permission to sell high-demand wholesale brands on Amazon with a genuine Letter of Authorization (LOA), real distributor proforma & paid invoices, and full Seller Central ungating.",
    image: "/images/srv-growth.jpg",
    metrics: [
      { label: "Margins", value: "20-45%" },
      { label: "Processing", value: "3-5 Days" },
      { label: "Invoices", value: "100% Real" },
    ],
    highlights: [
      "Direct Letter of Authorization (LOA) from brands",
      "100% genuine proforma & paid distributor invoices",
      "Full Seller Central category & brand ungating",
      "20-30% and 20-45% profit margin brand tiers",
    ],
    process: [
      { step: "01", title: "Select Margin Tier", detail: "Choose between 20-30% or 20-45% profit margin wholesale brand packages." },
      { step: "02", title: "LOA & Genuine Invoices", detail: "Secure official LOA and distributor invoices matching your LLC details." },
      { step: "03", title: "Seller Central Ungating", detail: "Submit documentation inside your Seller Central until fully unlocked." },
    ],
    packages: [
      {
        name: "Package 1 — 20% to 30% Profit Margin",
        badge: "Direct Wholesaler",
        summary: "Direct wholesaler brand approvals with complete documents to start selling.",
        items: [
          "20% to 30% Profit Margin Brands",
          "Letter of Authorization (LOA)",
          "Brand Registry Approval",
          "Proforma & Paid Invoices",
          "Full Ungating Setup in Seller Central",
        ],
      },
      {
        name: "Package 2 — 20% to 45% Profit Margin",
        badge: "Fast 3-5 Days",
        summary: "Higher-margin wholesale brand approvals for maximum ROI and catalog variety.",
        items: [
          "20% to 45% Profit Margin Brands",
          "Letter of Authorization (LOA)",
          "Brand Registry Approval",
          "Proforma & Paid Invoices",
          "Fast 3 to 5 Days Processing",
        ],
      },
    ],
    deliverables: [
      "Official Letter of Authorization (LOA)",
      "Proforma & Paid Distributor Invoices",
      "Unlocked brand selling status in Seller Central",
    ],
  },
  {
    slug: "trademark-brand-registry",
    number: "18",
    title: "Trademark & Brand Registry",
    shortTitle: "Trademark & Registry",
    category: "Brand & IP",
    badge: "USPTO · 2-3 Day Serial",
    tagline: "Amazon Trademark & Brand Registry Protection",
    description:
      "Protect your brand name and logo legally with the USPTO through a licensed US attorney. Get your official serial number in 2 to 3 days to unlock Amazon Brand Registry, A+ Content, Brand Store, and full protection against hijackers.",
    image: "/images/srv-brand.jpg",
    metrics: [
      { label: "Serial Number", value: "2-3 Days" },
      { label: "Filed By", value: "US Attorney" },
      { label: "Unlocks", value: "A+ & Store" },
    ],
    highlights: [
      "Logo Trademark & Word Trademark USPTO filing options",
      "Complete brand name & logo availability clearance search",
      "Prepared and filed directly by a Licensed US Attorney",
      "Official USPTO Serial Number delivered in 48 to 72 hours",
    ],
    process: [
      { step: "01", title: "Name & Logo Search", detail: "We check the USPTO database to make sure your name or logo is available and safe to register." },
      { step: "02", title: "USPTO Application Filing", detail: "Our licensed US attorney files your official application directly with the US government." },
      { step: "03", title: "Serial Number in 2-3 Days", detail: "You receive your official USPTO serial number within 48 to 72 hours." },
      { step: "04", title: "Amazon Brand Registry", detail: "We enroll your serial number on Amazon to activate Brand Registry, A+ Content & listing protection." },
    ],
    packages: [
      {
        name: "Logo Trademark",
        badge: "Logo Protection · 2-3 Days Serial",
        summary: "Best if your brand uses a unique logo design or symbol that you want to protect on your products and packaging.",
        items: [
          "Official US Trademark Registration (USPTO)",
          "Complete Logo Availability Check",
          "Filed by a Licensed US Attorney",
          "Serial Number Ready in 2 to 3 Days",
          "Fast Amazon Brand Registry Approval",
          "Unlocks A+ Content & Brand Store",
          "Protects Your Listings from Fake Sellers",
        ],
      },
      {
        name: "Word Trademark",
        badge: "Most Popular · Full Brand Protection",
        summary: "Strongest protection by securing your actual brand name words—even if you change your logo design in the future.",
        items: [
          "Official US Trademark Registration (USPTO)",
          "Complete Brand Name Availability Check",
          "Filed by a Licensed US Attorney",
          "Serial Number Ready in 2 to 3 Days",
          "Fast Amazon Brand Registry Approval",
          "No One Else Can Use Your Brand Name",
          "Unlocks A+ Content, Store & Video Ads",
          "Full Protection Against Copycats & Hijackers",
        ],
      },
    ],
    deliverables: [
      "Official USPTO filing receipt & 2-3 day serial number",
      "Licensed US Attorney representation",
      "Full USPTO clearance search report",
      "Amazon Brand Registry enrollment & activation",
    ],
    faqs: [
      {
        q: "What is the difference between a Logo Trademark and a Word Trademark?",
        a: "A Logo Trademark protects your specific graphic logo design, while a Word Trademark protects the actual brand name words in any font or style—giving you the strongest legal protection even if you redesign your logo later.",
      },
      {
        q: "Can I get Amazon Brand Registry before final trademark approval?",
        a: "Yes. Amazon Brand Registry accepts your official pending USPTO Serial Number, which we deliver within 2 to 3 days of filing.",
      },
      {
        q: "What does Amazon Brand Registry give me?",
        a: "It unlocks A+ Content (EBC), Amazon Brand Storefront, Sponsored Brands & Video Ads, and automated IP protection tools to remove hijackers and counterfeit sellers.",
      },
      {
        q: "Are the government and attorney fees included in the package?",
        a: "Yes, our licensed US attorney filing, clearance search, and Brand Registry enrollment guidance are handled end-to-end with transparent pricing.",
      },
    ],
  },
];

export const TESTIMONIALS = [
  {
    index: "01",
    name: "Ali Waris Shoro",
    date: "6 January",
    category: "Amazon Wholesale",
    quote:
      "Anees IT Firm & AmazonFast offers reliable e-commerce services with professional and responsive client handling. Highly recommended.",
  },
  {
    index: "02",
    name: "Bilal Jameel",
    date: "19 July",
    category: "Wholesale FBA",
    quote:
      "I have been using Amazon Wholesale services for the last 6 months, and I can honestly say it has been a positive experience. Highly professional, responsive and supportive.",
  },
  {
    index: "03",
    name: "Rana Faizan",
    date: "Verified Client",
    category: "5.0 Rating",
    quote:
      "Professional team with clear communication and helpful support. Highly dependable services and a great experience overall.",
  },
  {
    index: "04",
    name: "Wali Muhammad",
    date: "Verified Client",
    category: "5.0 Rating",
    quote:
      "Great experience to work with them. Highly dependable services, prompt communication, and exceptional commitment to client satisfaction.",
  },
];

export const FAQS = [
  {
    q: "What is Amazon FBA and how do you help with it?",
    a: "FBA (Fulfillment by Amazon) means Amazon stores, packs, and ships your products. We handle the entire FBA setup—from brand approvals, product sourcing, and prep-center labeling to Send-to-Amazon shipment creation and daily inventory management.",
  },
  {
    q: "How long does it take to launch a new Amazon store?",
    a: "A fully optimized Amazon store with verified Seller Central, listings, A+ content, and PPC campaigns can be launched in 2-4 weeks. Wholesale brand approvals typically process in 3-5 business days.",
  },
  {
    q: "Can I form a US LLC and open US bank accounts without visiting the USA?",
    a: "Yes. We form Wyoming, Florida, and Texas LLCs 100% remotely with IRS EIN (no SSN required) and set up Payoneer, Wise, Airwallex, Stripe, Chase Bank, and Bank of America remotely.",
  },
  {
    q: "What documents are required for Amazon Seller Account creation?",
    a: "You need a fresh Gmail account, a recent bank statement (Wise, Payoneer, or local bank), valid government ID (CNIC/Passport for Pakistan, Aadhaar/Passport for India, National ID globally), and a matching utility bill.",
  },
  {
    q: "How fast can I get Amazon Brand Registry via USPTO Trademark?",
    a: "Our licensed US attorney files your Logo or Word Trademark with the USPTO and delivers your official serial number in 2-3 days, allowing immediate Amazon Brand Registry enrollment.",
  },
  {
    q: "What marketplaces do you support?",
    a: "We operate across all major Amazon marketplaces—USA, UK, Germany, Netherlands, Canada, and UAE—handling everything from wholesale FBA to full Private Label scaling.",
  },
];


