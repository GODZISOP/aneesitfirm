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
      "We create and verify your Amazon Seller Central account safely from start to finishâ€”auditing your ID (CNIC/Passport for Pakistan, Aadhaar/Passport for India, National ID globally), utility bill, bank statement, and tax interview for zero-rejection approval.",
    image: "/images/srv-account.jpg",
    metrics: [
      { label: "Approval Rate", value: "99.4%" },
      { label: "Setup Window", value: "3â€“5 Days" },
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
      "From winning product research and manufacturer sourcing to custom packaging, photography, A+ Content, and aggressive PPC launchâ€”we build your proprietary Amazon brand from concept to category leader.",
    image: "/images/srv-growth.jpg",
    metrics: [
      { label: "Launch Time", value: "2â€“4 Wks" },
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
      { label: "CVR Lift", value: "+18â€“32%" },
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
      "We structure, launch, and daily-optimize Sponsored Products, Sponsored Brands, and Sponsored Display campaignsâ€”cutting wasted ad spend while accelerating sales velocity.",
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
    badge: "450+ Setups Â· 99% Approval",
    tagline: "Flawless Payoneer Business Account Opening & Amazon Payout Verification",
    description:
      "Opening a Payoneer account incorrectly is the #1 cause of frozen Amazon funds. We audit your LLC, IDs, and utility bills before applying to unlock multi-currency receiving accounts with lowest conversion fees.",
    image: "/images/srv-banking.jpg",
    metrics: [
      { label: "Success Rate", value: "99%" },
      { label: "Setups", value: "450+" },
      { label: "Turnaround", value: "24â€“48h" },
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
      "Receive USD, GBP, and EUR bank details that match Amazon Seller Central requirements, and transfer funds at real mid-market exchange rates without losing 3â€“5% to traditional banks.",
    image: "/images/srv-banking.jpg",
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
    image: "/images/srv-banking.jpg",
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
    image: "/images/srv-banking.jpg",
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
      "Secure tier-1 physical US banking with Chase remotelyâ€”no rolling reserves, high-limit global wire transfers, Chase Ink Business cards, and Ultimate Rewards on inventory & ad spend.",
    image: "/images/srv-banking.jpg",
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
    image: "/images/srv-banking.jpg",
    metrics: [
      { label: "Active Sellers", value: "100+" },
      { label: "Travel Needed", value: "0% Remote" },
      { label: "Rating", value: "5.0 â˜…" },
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
    tagline: "100% Online US LLC Formation for Global Non-Resident Amazon Sellers",
    description:
      "Register your US LLC from anywhere in the worldâ€”complete with state filing, 1-year registered agent, commercial US address, IRS EIN tax ID, Operating Agreement, FinCEN BOI filing, and US bank support.",
    image: "/images/srv-llc.jpg",
    metrics: [
      { label: "State Tax", value: "0%" },
      { label: "Approval", value: "2â€“5 Days" },
      { label: "EIN Filing", value: "Included" },
    ],
    highlights: [
      "Wyoming, Florida & Texas specialized packages",
      "IRS Federal EIN for non-residents (no SSN needed)",
      "1-year Registered Agent & commercial US address",
      "FinCEN BOI & Operating Agreement included",
    ],
    process: [
      { step: "01", title: "State Selection & Name Check", detail: "Pick Wyoming, Florida, or Texas and clear company name availability." },
      { step: "02", title: "Articles of Organization", detail: "File official formation documents with the Secretary of State." },
      { step: "03", title: "IRS EIN & BOI Filing", detail: "Obtain your Federal EIN tax ID and complete mandatory FinCEN BOI filing." },
      { step: "04", title: "Banking & Amazon Ready", detail: "Deliver stamped docs, Operating Agreement, and bank onboarding." },
    ],
    deliverables: [
      "Articles of Organization / Certificate of Formation",
      "IRS Federal EIN Confirmation Letter",
      "1-Year Registered Agent & US Street Address",
      "Custom Operating Agreement & FinCEN BOI Receipt",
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
      "Over 70% of our international Amazon sellers choose Wyomingâ€”featuring member anonymity, 0% personal & corporate state income tax, strong asset protection, and fast 2â€“4 day approval.",
    image: "/images/srv-llc.jpg",
    metrics: [
      { label: "Filing Speed", value: "2â€“4 Days" },
      { label: "Income Tax", value: "0%" },
      { label: "Privacy", value: "Anonymous" },
    ],
    highlights: [
      "Anonymous LLC â€” owner names kept off public records",
      "0% state personal & corporate income tax",
      "Lowest annual report fee in the USA",
      "IRS EIN issued in 10â€“14 business days without SSN",
    ],
    process: [
      { step: "01", title: "Wyoming SOS Filing", detail: "Fast electronic filing with Wyoming Secretary of State (2â€“4 days)." },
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
      { label: "Filing Speed", value: "3â€“5 Days" },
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
    tagline: "Official Amazon Brand Approvals & Seller Central Ungating in 3â€“5 Days",
    description:
      "Get official permission to sell high-demand wholesale brands on Amazon with a genuine Letter of Authorization (LOA), real distributor proforma & paid invoices, and full Seller Central ungating.",
    image: "/images/srv-growth.jpg",
    metrics: [
      { label: "Margins", value: "20â€“45%" },
      { label: "Processing", value: "3â€“5 Days" },
      { label: "Invoices", value: "100% Real" },
    ],
    highlights: [
      "Direct Letter of Authorization (LOA) from brands",
      "100% genuine proforma & paid distributor invoices",
      "Full Seller Central category & brand ungating",
      "20â€“30% and 20â€“45% profit margin brand tiers",
    ],
    process: [
      { step: "01", title: "Select Margin Tier", detail: "Choose between 20â€“30% or 20â€“45% profit margin wholesale brand packages." },
      { step: "02", title: "LOA & Genuine Invoices", detail: "Secure official LOA and distributor invoices matching your LLC details." },
      { step: "03", title: "Seller Central Ungating", detail: "Submit documentation inside your Seller Central until fully unlocked." },
    ],
    packages: [
      {
        name: "Package 1 â€” 20% to 30% Profit Margin",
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
        name: "Package 2 â€” 20% to 45% Profit Margin",
        badge: "Fast 3â€“5 Days",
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
    badge: "USPTO Â· 2â€“3 Day Serial",
    tagline: "USPTO Trademark Filing & Amazon Brand Registry Enrollment",
    description:
      "Protect your brand name and logo legally with the USPTO through a licensed US attorney. Receive your official serial number in 2â€“3 days to unlock Amazon Brand Registry, A+ Content, and hijacker protection.",
    image: "/images/srv-brand.jpg",
    metrics: [
      { label: "Serial Number", value: "2â€“3 Days" },
      { label: "Filed By", value: "US Attorney" },
      { label: "Unlocks", value: "A+ & Store" },
    ],
    highlights: [
      "Logo Trademark & Word Trademark options",
      "Comprehensive USPTO availability clearance check",
      "Filed by a licensed US Trademark Attorney",
      "Unlocks Brand Registry, A+ Content, Brand Store & Video Ads",
    ],
    process: [
      { step: "01", title: "Availability Search", detail: "Run full USPTO clearance check on your brand name or logo mark." },
      { step: "02", title: "Attorney Filing", detail: "Licensed US attorney prepares and files your USPTO application." },
      { step: "03", title: "Serial Number in 2â€“3 Days", detail: "Receive your official USPTO serial number immediately." },
      { step: "04", title: "Brand Registry Enrollment", detail: "Verify ownership in Amazon Brand Registry and unlock A+ Content & IP protection." },
    ],
    packages: [
      {
        name: "Logo Trademark",
        badge: "Design Mark",
        summary: "Protect your unique brand logo design or symbol on products and packaging.",
        items: [
          "Official USPTO Trademark Registration",
          "Complete Logo Availability Check",
          "Filed by a Licensed US Attorney",
          "Serial Number Ready in 2â€“3 Days",
          "Unlocks A+ Content & Brand Store",
        ],
      },
      {
        name: "Word Trademark",
        badge: "Most Popular",
        summary: "Strongest legal protection securing your actual brand name words in any style.",
        items: [
          "Official USPTO Trademark Registration",
          "Complete Brand Name Availability Check",
          "Filed by a Licensed US Attorney",
          "Serial Number Ready in 2â€“3 Days",
          "Full Protection Against Copycats & Hijackers",
        ],
      },
    ],
    deliverables: [
      "Official USPTO filing receipt & serial number",
      "Licensed US Attorney representation",
      "Amazon Brand Registry enrollment support",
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
    a: "FBA (Fulfillment by Amazon) means Amazon stores, packs, and ships your products. We handle the entire FBA setupâ€”from brand approvals, product sourcing, and prep-center labeling to Send-to-Amazon shipment creation and daily inventory management.",
  },
  {
    q: "How long does it take to launch a new Amazon store?",
    a: "A fully optimized Amazon store with verified Seller Central, listings, A+ content, and PPC campaigns can be launched in 2â€“4 weeks. Wholesale brand approvals typically process in 3â€“5 business days.",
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
    a: "Our licensed US attorney files your Logo or Word Trademark with the USPTO and delivers your official serial number in 2â€“3 days, allowing immediate Amazon Brand Registry enrollment.",
  },
  {
    q: "What marketplaces do you support?",
    a: "We operate across all major Amazon marketplacesâ€”USA, UK, Germany, Netherlands, Canada, and UAEâ€”handling everything from wholesale FBA to full Private Label scaling.",
  },
];

