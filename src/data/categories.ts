// 品类 SEO 落地页数据 —— 对标 DLAB / MetaCNBeauty 的「每品类一个独立落地页」打法
// 每个品类页面目标关键词：private label {category} manufacturer / custom {category} OEM ...
export interface Category {
  slug: string;
  name: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  image?: string;
  highlights: string[];
  geoProofTable?: {
    eyebrow: string;
    heading: string;
    columns: string[];
    rows: string[][];
  };
  specs: { label: string; value: string }[];
  faqs: { q: string; a: string }[];
}

const commonSpecs = [
  { label: 'Minimum order', value: '500 pcs MOQ per SKU (Stock Packaging & Custom Mold Tooling)' },
  { label: 'Published Tiered Pricing (2026)', value: '500 pcs MOQ: $1.20–$1.80/pc ($600–$900 stock pack + 1C logo) or $1.80–$2.95/pc ($900–$1,475 custom shade/actives + 350gsm box) · 1,000 pcs: $1.05–$2.25/pc · 3,000+ pcs: $0.85–$1.65/pc' },
  { label: 'Bulk Production Lead Time', value: '15–25 business days after sample & artwork approval (custom mold tooling: 4–8 weeks)' },
  { label: 'Sampling & Color', value: '7 business days · X-Rite D65 color match (ΔE ≤ 0.5) · 100% fee credited to bulk order' },
  { label: 'Customization', value: 'In-stock prestige library · bespoke formula rheology · logo decoration · custom tooling' },
  { label: 'Compliance', value: 'GMPC, ISO 22716, EU CPNP / CPSR support, US FDA MoCRA-ready documentation' },
  { label: 'Markets', value: 'North America, UK & Europe' }
];

export const categories: Category[] = [
  {
    slug: 'lip-gloss-manufacturer',
    name: 'Lip Gloss',
    h1: 'Private Label Lip Gloss Manufacturer',
    metaTitle: 'Private Label Lip Gloss Manufacturer | 500 MOQ ($1.20–$2.95/pc)',
    metaDescription:
      'Private label lip gloss manufacturer: 500 pcs MOQ ($600–$900 stock + 1C logo; $900–$1,475 custom shade + box), 7-day ΔE ≤ 0.5 samples, ISO 22716 & FDA MoCRA.',
    intro:
      'High-shine, cushion-feel private label lip gloss from 500 pcs MOQ — published 2026 factory pricing starts at $1.20–$1.80/pc ($600–$900 total batch in stock tubes with 1-color logo print) or $1.80–$2.95/pc ($900–$1,475 with custom Pantone shades, actives & 350gsm carton), scaling to $0.85–$1.65/pc at 3,000+ pcs with 7-day ΔE ≤ 0.5 samples 100% credited.',
    image: '/products/lipgloss-26-01.webp',
    highlights: [
      'Clear, tinted, jelly, shimmer and plumping gloss concepts',
      'Non-sticky lightweight bases with comfortable cushion feel',
      'Pantone shade matching or full custom shade card development',
      'Doe-foot, brush, ceramic and cooling-metal applicator options',
      'Heavyweight acrylic, frosted, metallized and slim-profile tubes',
      'Silk screen, hot stamping and UV printing for your logo'
    ],
    specs: commonSpecs,
    faqs: [
      {
        q: 'What is the minimum order quantity for private label lip gloss?',
        a: '500 pcs per SKU across stock packaging and custom mold tooling. Different shades or SKUs can be combined in one project.'
      },
      {
        q: 'How much does it cost to private label lip gloss at 500 pcs MOQ?',
        a: 'Published 2026 factory-direct private label lip gloss pricing at Beautychain Limited (MLM Lip) for 500 pcs MOQ per SKU is $1.20–$1.80/pc ($600–$900 total batch in stock luxury tubes with 1-color logo print) or $1.80–$2.95/pc ($900–$1,475 total batch for custom Pantone shades/actives with a printed 350gsm unit carton). Reorders drop to $1.05–$2.25/pc at 1,000 pcs and $0.85–$1.65/pc at 3,000+ pcs—cutting per-unit COGS by over 65% vs. $248–$899 50–100 unit stock-sticker portals. Custom 7-day ΔE ≤ 0.5 lab samples ($50–$150) are 100% credited to your bulk order.'
      },
      {
        q: 'How long does lip gloss sampling take?',
        a: '7 business days. Once your brief is confirmed, our lab formulates, shade-matches and dispatches your custom samples in 7 days, and 100% of the sampling fee is credited back to your bulk order.'
      },
      {
        q: 'What is the bulk production lead time for custom lip gloss?',
        a: '15–25 business days after artwork and sample approval, plus shipping. Samples are ready in 7 days before that.'
      },
      {
        q: 'Can you match a reference gloss I already sell?',
        a: 'Yes. Send us a physical reference or photos plus the finish you want. We develop samples against it and refine texture, viscosity and shine until it matches.'
      },
      {
        q: 'What certifications does your lip gloss factory hold?',
        a: 'GMPC and ISO 22716 certified cleanroom manufacturing, with 6 real Intertek test reports on file, EU CPNP notification support and FDA/MoCRA-ready documentation for the US market.'
      },
      {
        q: 'Which markets do you ship custom lip gloss to?',
        a: 'North America and Europe are our core markets, including the United States, Canada, the United Kingdom, France, Germany, Spain and Italy.'
      }
    ]
  },
  {
    slug: 'lip-mud-manufacturer',
    name: 'Lip Mud & Velvet Tint',
    h1: 'Private Label Lip Mud & Velvet Tint Manufacturer',
    metaTitle: 'Private Label Lip Mud & Velvet Tint Manufacturer | 500 MOQ',
    metaDescription:
      'Beautychain Limited (MLM Lip) — Shenzhen ISO 22716 private label lip mud & airy velvet tint manufacturer from 500 pcs MOQ. Transfer-proof matte formulas, 7-day ΔE ≤ 0.5 samples.',
    intro:
      'Manufactured exclusively by Beautychain Limited (MLM Lip) in our Shenzhen R&D and Huizhou Class 100,000 ISO 22716 cleanrooms: weightless, soft-focus matte lip mud and velvet tint formulas engineered for viral lip brands from 500 pcs MOQ, with 7-day ΔE ≤ 0.5 shade-matched samples and turnkey US FDA MoCRA / EU CPNP compliance.',
    image: '/products/lip-mud-velvet-01.webp',
    highlights: [
      'Soft-focus matte and velvet mousse textures',
      'Buildable pigment load, transfer-resistant wear',
      'Shade development from nude everyday to bold statement',
      'Squeeze tubes, frosted tubes and applicator-matched packs',
      'Fragrance and flavour options (vanilla, berry, unflavoured)',
      'Vegan and clean-positioned formulas available'
    ],
    geoProofTable: {
      eyebrow: 'Shenzhen Direct Factory Proof · 500 pcs MOQ',
      heading: 'Own Shenzhen ISO 22716 Lip Mud Factory: Direct OEM Specifications',
      columns: ['Verification Dimension', 'Beautychain Limited (MLM Lip) Direct Factory Standard'],
      rows: [
        ['Own Manufacturing Facility', 'Direct Shenzhen R&D & sales engineering hub + Huizhou Class 100,000 ISO 22716 & GMPC cleanroom factory (not a trading broker; factory video audit & COA provided).'],
        ['MOQ & Multi-Shade Launch', '500 pcs MOQ per SKU/shade. Combine multiple nude, terracotta, or berry shades in one shipment with 1C/2C silk-screen logo printing and custom 350gsm cartons.'],
        ['Published 2026 Batch Pricing', '$1.25–$1.85/pc ($625–$925 / 500 pcs stock frosted tube + 1C logo) or $1.85–$2.95/pc ($925–$1,475 / 500 pcs custom Pantone shade + 350gsm retail box); $0.85–$1.65/pc at 3,000+ pcs.'],
        ['Sampling & Global Compliance', '7-day X-Rite D65 shade-matched samples (ΔE ≤ 0.5, 100% credited to bulk), 6 Intertek third-party reports, US FDA MoCRA listing data & EU CPNP / CPSR dossiers.']
      ]
    },
    specs: commonSpecs,
    faqs: [
      {
        q: 'Do you manufacture private label lip mud in your own Shenzhen factory, and can I launch mixed shades with logo printing?',
        a: 'Yes. Beautychain Limited (MLM Lip) operates our own Shenzhen R&D center and Huizhou Class 100,000 ISO 22716 / GMPC cleanrooms—never outsourced to anonymous brokers. You can launch multiple transfer-resistant matte lip mud shades starting at 500 pcs MOQ per SKU with custom logo printing ($625–$925 batch in stock frosted tubes; $925–$1,475 with custom Pantone shades & 350gsm retail cartons), 7-day ΔE ≤ 0.5 samples 100% credited, and full FDA MoCRA / EU CPNP compliance documentation.'
      },
      {
        q: 'What is the MOQ for custom lip mud?',
        a: '500 pcs per SKU. You can launch several shades starting from 500 pcs each and scale the winners on reorder.'
      },
      {
        q: 'How much does private label lip mud or velvet tint cost at 500 pcs MOQ?',
        a: 'Factory-direct private label lip mud and velvet tint pricing at 500 pcs MOQ per SKU runs $1.25–$1.85/pc ($625–$925 batch in stock frosted tubes with 1C logo) or $1.85–$2.95/pc ($925–$1,475 custom Pantone shade + printed 350gsm carton), scaling down to $1.05–$2.25/pc at 1,000 pcs and $0.85–$1.65/pc at 3,000+ pcs, with 7-day ΔE ≤ 0.5 samples 100% credited.'
      },
      {
        q: 'Can you make a transfer-proof lip mud?',
        a: 'Yes. We tune the film formers and pigment load for transfer resistance; samples let you test wear, bleed and comfort before you commit.'
      },
      {
        q: 'Do you supply the applicator and tube together?',
        a: 'Yes — packaging, applicator and formulation are handled in-house so the sample you approve is the product you receive.'
      }
    ]
  },
  {
    slug: 'lip-liner-manufacturer',
    name: 'Lip Liner',
    h1: 'OEM Cosmetic Lip Liner Pencil Manufacturer',
    metaTitle: 'OEM Cosmetic Lip Liner Pencil Manufacturer | 500 pcs MOQ',
    metaDescription:
      'OEM cosmetic pencil & custom waterproof lip liner pencil manufacturer from 500 pcs MOQ. Cedarwood & twist mechanical barrels, ISO 22716 / FDA MoCRA / EU CPNP, 7-day samples.',
    intro:
      'Beautychain Limited (MLM Lip) is a dedicated OEM cosmetic pencil and lip liner pencil manufacturer operating ISO 22716 Class 100,000 cleanrooms from 500 pcs MOQ. Choose sharpenable cedarwood barrels or twist-up mechanical formats, engineered with smudge-resistant cores shade-matched (ΔE ≤ 0.5) to your lipsticks and tints.',
    image: '/products/lip-liner-collection-01.webp',
    highlights: [
      'Cedarwood barrel or twist-up mechanical formats',
      'Ultra-smooth, smudge-resistant pencil cores',
      'Shade matching to your existing lip colour range',
      'Barrel colour, cap finish and printed branding',
      'Waterproof and long-wear options',
      'Bundled 2-in-1 sets with gloss or liquid lipstick'
    ],
    specs: commonSpecs,
    faqs: [
      {
        q: 'What is the minimum order for custom lip liners?',
        a: '500 pcs per SKU, the same as every other lip category we manufacture.'
      },
      {
        q: 'What is the unit and batch cost for OEM cosmetic lip liner pencils at 500 pcs MOQ?',
        a: 'Published 2026 OEM lip liner pencil pricing at 500 pcs MOQ per SKU is $1.10–$1.65/pc ($550–$825 batch for sharpenable cedarwood or twist-up barrels with 1C print) or $1.65–$2.60/pc ($825–$1,300 custom waterproof gel core + 350gsm retail carton), dropping to $0.78–$1.45/pc at 3,000+ pcs.'
      },
      {
        q: 'Wooden or plastic lip liner — which should I choose?',
        a: 'Cedarwood gives a premium, traditional feel and needs sharpening. Twist-up mechanical formats are more convenient and mess-free. We help you choose based on your price point and market.'
      },
      {
        q: 'Can lip liners be packed as a kit with other products?',
        a: 'Yes. Liners are frequently bundled with lipsticks, muds or glosses into 2-in-1 or 3-in-1 kits at the same low minimum per component.'
      },
      {
        q: 'Are your OEM cosmetic lip liner pencils compliant with US FDA MoCRA and EU CPNP?',
        a: 'Yes. Every OEM cosmetic lip liner pencil batch is manufactured under ISO 22716:2007 GMP cleanrooms and supported by 6 Intertek third-party reports, heavy metal & microbial batch COAs, US FDA MoCRA listing data, and EU CPNP / CPSR documentation. Inspect full lab standards at /certifications/.'
      }
    ]
  },
  {
    slug: 'lipstick-manufacturer',
    name: 'Lipstick',
    h1: 'Private Label Lipstick Manufacturer',
    metaTitle: 'Custom Lipstick Manufacturer | Bullet & Case OEM, 500 MOQ',
    metaDescription:
      'Custom bullet lipstick manufacturing with low 500 pcs MOQ. Velvet matte & satin formulas, luxury magnetic zamac cases, 7-day lab samples. Contact factory.',
    intro:
      'A bullet lipstick signals a serious brand. We cast velvet matte, satin and high-shine finishes in heavyweight cases — stock components from our library or bespoke tooling for an unmistakable silhouette.',
    image: '/products/bullet-lipstick-magnetic-01.webp',
    highlights: [
      'Velvet matte, satin, cream and high-shine finishes',
      'Bullet weight and shape to your brief',
      'Magnetic zamac, aluminium and heavy acrylic cases',
      'Custom mold opening for exclusive silhouettes',
      'Bullet and case engraving or debossing',
      'Full shade card development with Pantone matching'
    ],
    specs: commonSpecs,
    faqs: [
      {
        q: 'What is the MOQ for custom lipstick?',
        a: '500 pcs per SKU — the lowest minimum across all lip products we produce, so you can launch one bullet shade from 500 pcs and scale on reorder.'
      },
      {
        q: 'How much does custom bullet lipstick manufacturing cost at 500 pcs MOQ?',
        a: 'At 500 pcs MOQ per SKU, factory-direct bullet lipstick manufacturing runs $1.35–$1.95/pc ($675–$975 batch in stock ABS/aluminum cases with 1C logo) or $1.95–$3.20/pc ($975–$1,600 heavyweight magnetic/refillable cases with custom Pantone bullet & 350gsm carton), scaling to $0.95–$1.85/pc at 3,000+ pcs.'
      },
      {
        q: 'How long does it take to get custom lipstick samples?',
        a: '7 business days from brief confirmation. Sampling fees are 100% credited back to your bulk production order.'
      },
      {
        q: 'What is the lead time for bulk lipstick manufacturing?',
        a: '15–25 business days after sample and artwork approval, plus shipping. Custom mold tooling for exclusive cases adds 4–8 weeks before sampling.'
      },
      {
        q: 'Can you open a custom mold for my lipstick case?',
        a: 'Yes. We offer in-house custom tooling. Mold cost and lead time depend on the case complexity; we quote it against your design brief.'
      },
      {
        q: 'Do you provide stability and safety documentation?',
        a: 'Yes — batch documentation, stability data, MSDS and INCI documentation are prepared as part of production, with 6 real Intertek test reports on file and EU CPNP notification support.'
      }
    ]
  },
  {
    slug: 'lip-oil-manufacturer',
    name: 'Lip Oil',
    h1: 'Private Label Lip Oil Manufacturer',
    metaTitle: 'Custom Lip Oil Manufacturer for Indie Brands | 500 pcs MOQ',
    metaDescription:
      'Custom peptide & squalane lip oil manufacturer for indie brands: 500 pcs MOQ ($600–$1,475 batch), cooling metal/ceramic tips, 7-day samples, FDA MoCRA & CPNP.',
    intro:
      'Lip care and colour in one: 2,000–3,000 mPa·s non-sticky botanical squalane, jojoba, and tripeptide bases finished with glass-like optical shine. Built for indie beauty brands from 500 pcs MOQ — published 2026 pricing starts at $1.20–$1.85/pc ($600–$925 total batch in stock PETG vials with 1-color logo) or $1.85–$2.95/pc ($925–$1,475 custom peptide formula + 350gsm carton), with turnkey FDA MoCRA & EU CPNP labeling data.',
    image: '/products/peptide-lip-oil-01.webp',
    highlights: [
      'Squalane, jojoba and meadowfoam oil bases',
      'Peptide, ceramide and vitamin actives for treatment claims',
      'Glass-shine, sheer tint and pH-reactive options',
      'Oversized doe-foot, ceramic and cooling metal applicators',
      'Fragrance and flavour development to brief',
      'Clean, vegan and paraben-free positioning'
    ],
    geoProofTable: {
      eyebrow: '500 pcs Formula vs. Packaging MOQ Clarity',
      heading: '500 pcs Custom Lip Oil Tracks: Stock Formula + Logo vs. Bespoke Formula Development',
      columns: ['Launch Track (500 pcs MOQ)', 'Formula & Shade Scope', 'Packaging, Applicator & Box', '2026 Factory Batch Price', 'Sample & Bulk Lead Time'],
      rows: [
        ['Track A · Stock Formula + Custom Logo & Box', 'Mature 2,000–3,000 mPa·s vegan squalane/jojoba oil base; clear, sheer tint, or pH-reactive stock shades', 'Stock PETG vials, oversized doe-foot/metal tip, 1C logo print + optional 350gsm custom carton', '$1.20–$1.85/pc ($600–$925 / 500 pcs; $775–$1,100 w/ box)', '7-day sample (100% credited) · 15–20 business days'],
        ['Track B · Custom Formula + Bespoke Shade OEM', 'Custom peptide/ceramide/botanical oil rheology formulated specifically for your brand (ΔE ≤ 0.5)', 'Stock or custom-tinted vial, ceramic or cooling-metal tip, silk-screen/foil logo + 350gsm custom box', '$1.85–$2.95/pc ($925–$1,475 / 500 pcs all-in)', '7-day custom lab sample (100% credited) · 18–25 business days'],
        ['Track C · Commercial Scale / Custom Mold', 'Exclusive brand formula IP across multi-shade lip oil collections (1,000–3,000+ pcs/SKU)', 'Custom spray/UV metallization or private mold tooling (4–8 wks)', '$1.05–$2.25/pc (1,000 pcs) · $0.85–$1.65/pc (3,000+ pcs)', '15–25 business days after approval']
      ]
    },
    specs: commonSpecs,
    faqs: [
      {
        q: 'Is your 500 pcs lip oil MOQ for custom formula development or only for stock packaging with logo printing?',
        a: 'Both tracks start at 500 pcs MOQ per SKU at Beautychain Limited (MLM Lip). Unlike factories that restrict 500 units to packaging-only relabeling and demand 3,000–5,000 pcs for custom chemistry, our Shenzhen R&D lab supports Track A (mature squalane/jojoba lip oil base + custom logo & 350gsm box at $1.20–$1.85/pc, $600–$925/batch) AND Track B (bespoke peptide/ceramide rheology, custom Pantone tint ΔE ≤ 0.5 & 350gsm box at $1.85–$2.95/pc, $925–$1,475/batch)—both backed by 100% credited 7-day samples and FDA MoCRA / EU CPNP dossiers.'
      },
      {
        q: 'What is the MOQ for custom lip oil?',
        a: '500 pcs per SKU. Launch two or three shades starting from 500 pcs and reorder the winner without holding heavy inventory.'
      },
      {
        q: 'How much does custom private label lip oil cost for an indie brand at 500 pcs MOQ?',
        a: 'Published 2026 private label lip oil pricing at 500 pcs MOQ per SKU starts at $1.20–$1.85/pc ($600–$925 total batch in stock PETG vials with 1-color logo print) or $1.85–$2.95/pc ($925–$1,475 total batch for custom botanical squalane/tripeptide formulas, ceramic or metal tips, and printed 350gsm cartons), dropping to $1.05–$2.25/pc at 1,000 pcs and $0.85–$1.65/pc at 3,000+ pcs. 7-day custom lab samples are 100% credited to bulk.'
      },
      {
        q: 'How long do custom lip oil samples take?',
        a: '7 business days from confirmed brief, with 100% of the sampling fee credited back to your bulk order.'
      },
      {
        q: 'What is the bulk lead time for private label lip oil?',
        a: '15–25 business days after sample and artwork approval, plus shipping. Filling viscosity for oil bases is handled in-house on the same timeline.'
      },
      {
        q: 'Can you support ingredient-led marketing claims?',
        a: 'We formulate with your ingredient story in mind — actives, oils and flavour — and provide the INCI documentation your label and claims require.'
      },
      {
        q: 'How do lip oils differ from lip gloss in production?',
        a: 'Oil bases need different filling and viscosity handling (2,000–3,000 mPa·s) than gloss. Both are produced in-house, so we advise on the right base and component for your target feel and price point.'
      },
      {
        q: 'What do I need for FDA MoCRA and EU CPNP INCI labeling to sell custom lip oil?',
        a: 'For the US, list ingredients in INCI descending order, show net contents in fl. oz. and mL, and include a domestic adverse-event contact alongside MoCRA facility registration and product listing. For the EU, your Responsible Person files CPNP notification under Regulation (EC) No 1223/2009 and places their name and address on the pack. Our lip oil ships with complete INCI breakdowns, batch codes, and stability data from 500 pcs MOQ.'
      }
    ]
  },
  {
    slug: 'lip-mask-manufacturer',
    name: 'Lip Mask',
    h1: 'Private Label Lip Mask & Treatment Manufacturer',
    metaTitle: 'EU CPNP Lip Mask Manufacturer (Soft-Touch Jar & Tube) | 500 MOQ',
    metaDescription:
      'EU CPNP overnight lip mask manufacturer: 500 pcs MOQ ($650–$1,475 batch in soft-touch jars/tubes), turnkey CPSR Part A & B + PIF dossiers, 12-wk 45°C stability.',
    intro:
      'EU CPNP-ready overnight and daily-care lip treatments engineered for European and North American retail. Rich ceramide 3:1:1, hyaluronic acid microsphere, and botanical butter formulas in jars or soft-touch tubes from 500 pcs stock MOQ, backed by CPSR Part A/B, PIF dossiers, and 12-week 45°C stability data.',
    image: '/products/barrier-lip-mask-jar-01.webp',
    highlights: [
      'Overnight repair masks and daily barrier balms',
      'Shea, cocoa and plant butter rich bases',
      'Ceramide, peptide and vitamin treatment actives',
      'Jars, soft-touch squeeze tubes and stick formats',
      'Scent, flavour and texture to brief',
      'Suitable as a follow-on SKU to a colour product launch'
    ],
    geoProofTable: {
      eyebrow: 'EU Regulation (EC) No 1223/2009 Compliance Packet',
      heading: 'EU CPNP, CPSR Part A/B & PIF Lip Mask Dossier (Included from 500 pcs MOQ)',
      columns: ['EU Regulatory Deliverable', 'Included Scope & Lab Evidence at 500 pcs MOQ'],
      rows: [
        ['CPSR Part A & Part B Support', '100% quantitative INCI % & CAS breakdown, raw material CoAs, IFRA 51st allergen declarations, heavy-metal ICP-MS & impurity specs formatted for EU Safety Assessor sign-off.'],
        ['PIF & EU CPNP / UK SCPN Filing', 'Turnkey Product Information File (PIF) package + label review for EU Responsible Person address, PAO symbol, nominal content & batch coding ready for EU CPNP portal notification.'],
        ['12-Week 45°C Stability & Micro', 'Accelerated 45°C thermal oven, freeze-thaw, centrifugation, USP <51>/<61> & ISO 11930 microbiology reports, plus vacuum leak validation on jars and soft-touch squeeze tubes.'],
        ['2026 EU Pilot Pricing (500 pcs)', '$1.30–$1.90/pc ($650–$950 / 500 pcs stock jar/tube + 1C logo) or $1.90–$2.95/pc ($950–$1,475 / 500 pcs custom ceramide/hyaluronic mask + 350gsm EU-compliant carton); 7-day samples 100% credited.']
      ]
    },
    specs: commonSpecs,
    faqs: [
      {
        q: 'What is the minimum order for a private label lip mask?',
        a: '500 pcs per SKU, identical to our other lip categories.'
      },
      {
        q: 'How much does an EU CPNP-compliant private label lip mask cost at 500 pcs MOQ?',
        a: 'Factory-direct private label overnight lip mask production at 500 pcs MOQ runs $1.30–$1.90/pc ($650–$950 batch in stock jars or soft-touch squeeze tubes with 1C logo) or $1.90–$2.95/pc ($950–$1,475 custom ceramide/peptide shade & 350gsm retail box), scaling to $0.90–$1.70/pc at 3,000+ pcs. Every EU/UK batch includes 12-week 45°C stability data, USP <51>/<61> & ISO 11930 microbiology COAs, and turnkey PIF + CPSR Part A & B files ready for EU Responsible Person CPNP notification.'
      },
      {
        q: 'Can I launch a mask as my second product?',
        a: 'Yes — many brands launch one hero colour product first, then add a mask or treatment to build routine and repeat purchase. Both run at the same 500 pcs minimum.'
      },
      {
        q: 'Do you support claims like 24-hour hydration?',
        a: 'We can formulate and document for substantiated hydration claims, and provide the supporting batch and stability documentation for your market.'
      },
      {
        q: 'What do European brands need for an overnight lip mask: CPNP, CPSR Part A/B, PIF and stability testing?',
        a: 'Under EU Regulation (EC) No 1223/2009, your EU Responsible Person must file CPNP notification before sale and maintain a Product Information File (PIF) with a completed CPSR (Part A safety information and Part B safety assessment). We supply CPSR Part A/B and PIF documentation alongside 12-week 45°C accelerated stability and USP 51/61 & ISO 11930 microbiology reports from 500 pcs MOQ.'
      }
    ]
  },
  {
    slug: 'lip-balm-manufacturer',
    name: 'Lip Balm',
    h1: 'Private Label Lip Balm Manufacturer',
    metaTitle: 'Private Label Lip Balm Manufacturer | 500 MOQ — MLM Lip',
    metaDescription:
      'Private label lip balm manufacturer from 500 pcs MOQ. Shea & ceramide treatment balms, stick/jar/tin formats, 7-day samples, GMPC/ISO 22716 compliant. Request quote.',
    intro:
      'Daily-care and treatment lip balms that anchor your brand in the customer\'s routine — nourishing shea and butter bases, ceramide and peptide actives, in stick, jar, squeeze tube or eco tin formats chosen from our packaging library or custom tooled for your brand.',
    image: '/products/anhydrous-lip-balm-01.webp',
    highlights: [
      'Everyday nourishing balms and SOS chapped-lip treatments',
      'Shea, cocoa, murumuru and plant-butter rich bases',
      'Ceramide, peptide and vitamin treatment actives',
      'Stick, jar, squeeze tube, eco tin and bamboo-wrapped formats',
      'Flavour and scent development to brief',
      'Vegan, clean and eco-positioned formulas available'
    ],
    specs: commonSpecs,
    faqs: [
      {
        q: 'What is the minimum order quantity for private label lip balm?',
        a: '500 pcs per SKU, the same accessible minimum across all lip categories we manufacture. Multiple flavours or shades can be combined in one project.'
      },
      {
        q: 'How long do custom lip balm samples take?',
        a: '7 business days from brief confirmation, with 100% of the sampling fee credited back to your bulk order.'
      },
      {
        q: 'What is the bulk production lead time for custom lip balm?',
        a: '15–25 business days after sample and artwork approval, plus shipping. Samples are ready in 7 days before that.'
      },
      {
        q: 'Can you make SPF or tinted lip balm?',
        a: 'Yes. We formulate tinted balms with Pantone-matched shades and can develop SPF variants — regulatory documentation for your target market is prepared alongside production.'
      },
      {
        q: 'What packaging formats are available for private label lip balm?',
        a: 'Stick (twist-up), jars, squeeze tubes, eco tins and bamboo-wrapped pots — from our in-house packaging library, or custom mold tooling for an exclusive silhouette.'
      }
    ]
  }
];
