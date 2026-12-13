// 业务口径已于 2026-09-21 经老板确认，依据见 ../../PLAN.md
// 文案声线由 OpenClaw (OC) 协同审定，对标欧美顶级代工标准 (HCT, Meiyume)
export const site = {
  name: 'MLM Lip',
  legalName: 'Beautychain Limited',
  domain: 'https://mlmlip.com',
  // Meta Pixel 预埋：留空 = 空转（不加载任何 fbevents.js 代码）。
  // 老板提供真实 Pixel ID（15-16 位纯数字）后填入此处即全站激活。
  // 历史占位符 XXXXXXXXXX 会被自动识别并继续空转，杜绝占位符上线。
  metaPixelId: '',
  tagline: 'Private Label Lip Cosmetics Engineered for High-Growth Beauty Brands',
  manufacturer: 'Beautychain Limited',
  operatingCompany: 'Shenzhen Meilianmei Technology Development Co., Ltd.',
  moq: '500 pcs',
  contact: {
    whatsapp: '+86 136 5238 0291',
    whatsappLink: 'https://wa.me/8613652380291',
    email: 'nancy@mlmlip.com',
    address: 'Shenzhen & Huizhou Cleanroom Facilities, Guangdong, China'
  },
  nav: [
    { label: 'Products', href: '/products/' },
    { label: 'Packaging', href: '/packaging/' },
    { label: 'Packaging Library', href: '/packaging/' },
    { label: 'Customization', href: '/customization/' },
    { label: 'Process', href: '/process/' },
    { label: 'Cases', href: '/cases/' },
    { label: 'Samples', href: '/samples/' },
    { label: 'Blog', href: '/blog/' },
    { label: 'About', href: '/about/' }
  ]
};

// 国际化翻译字典 (i18n)
export const ui = {
  en: {
    nav: {
      products: 'Products', packaging: 'Packaging', customization: 'Customization', process: 'Process', cases: 'Cases',
      samples: 'Samples', blog: 'Blog', about: 'About', quote: 'Get a quote', lang: 'Language:'
    },
    footer: {
      mfg: 'Manufacturing', touch: 'Get in touch',
      desc: 'Private label lip cosmetics manufacturing — packaging, formulation and logo customization from 500 pcs per SKU.',
      categories: [
        { label: 'Lip Gloss Manufacturer', href: '/lip-gloss-manufacturer/' },
        { label: 'Lip Mud & Velvet Tint', href: '/lip-mud-manufacturer/' },
        { label: 'Lip Liner Manufacturer', href: '/lip-liner-manufacturer/' },
        { label: 'Lipstick Manufacturer', href: '/lipstick-manufacturer/' },
        { label: 'Lip Oil Manufacturer', href: '/lip-oil-manufacturer/' },
        { label: 'Lip Mask Manufacturer', href: '/lip-mask-manufacturer/' },
        { label: 'Lip Balm Manufacturer', href: '/lip-balm-manufacturer/' }
      ],
      company: [
        { label: 'Packaging', href: '/packaging/' },
        { label: 'Customization', href: '/customization/' },
        { label: 'How We Work', href: '/process/' },
        { label: 'Cases & Factory', href: '/cases/' },
        { label: 'Certifications (ISO 22716 / MoCRA)', href: '/certifications/' },
        { label: 'Compliance Checklist', href: '/compliance-checklist/' },
        { label: 'Order Samples', href: '/samples/' },
        { label: 'Blog', href: '/blog/' },
        { label: 'FAQ', href: '/faq/' },
        { label: 'About', href: '/about/' },
        { label: 'Contact', href: '/contact/' },
        { label: 'Privacy Policy', href: '/privacy/' },
        { label: 'Terms of Service', href: '/terms/' },
        { label: 'Cookie Policy', href: '/cookie-policy/' }
      ]
    }
  },
  fr: {
    nav: {
      products: 'Produits', packaging: 'Emballage', customization: 'Personnalisation', process: 'Processus', cases: 'Réalisations',
      samples: 'Échantillons', blog: 'Blog', about: 'À propos', quote: 'Devis', lang: 'Langue :'
    },
    footer: {
      mfg: 'Fabrication', touch: 'Contact',
      desc: 'Fabrication de cosmétiques pour les lèvres en marque blanche — emballages standards et moules sur mesure dès 500 pcs par SKU.',
      categories: [
        { label: 'Fabricant Gloss Lèvres', href: '/fr/fabricant-gloss-levres/' },
        { label: 'Fabricant Lip Mud', href: '/fr/fabricant-lip-mud/' },
        { label: 'Fabricant Crayon Lèvres', href: '/fr/fabricant-crayon-levres/' },
        { label: 'Fabricant Rouge à Lèvres', href: '/fr/fabricant-rouge-levres/' },
        { label: 'Fabricant Huile Lèvres', href: '/fr/fabricant-huile-levres/' },
        { label: 'Fabricant Masque Lèvres', href: '/fr/fabricant-masque-levres/' },
        { label: 'Fabricant Baume Lèvres', href: '/fr/fabricant-baume-levres/' }
      ],
      company: [
        { label: 'Emballage', href: '/packaging/' },
        { label: 'Personnalisation', href: '/customization/' },
        { label: 'Notre Démarche', href: '/process/' },
        { label: 'Réalisations & Usine', href: '/cases/' },
        { label: 'Certifications ISO 22716 / MoCRA', href: '/certifications/' },
        { label: 'Checklist Conformité', href: '/compliance-checklist/' },
        { label: 'Commander Échantillons', href: '/samples/' },
        { label: 'Blog', href: '/blog/' },
        { label: 'FAQ', href: '/fr/faq/' },
        { label: 'À propos', href: '/fr/a-propos/' },
        { label: 'Contact', href: '/contact/' },
        { label: 'Politique de confidentialité', href: '/privacy/' },
        { label: "Conditions d'utilisation", href: '/terms/' },
        { label: 'Politique relative aux cookies', href: '/cookie-policy/' }
      ]
    }
  },
  es: {
    nav: {
      products: 'Productos', packaging: 'Envases', customization: 'Personalización', process: 'Proceso', cases: 'Proyectos',
      samples: 'Muestras', blog: 'Blog', about: 'Nosotros', quote: 'Presupuesto', lang: 'Idioma:'
    },
    footer: {
      mfg: 'Fabricación', touch: 'Contacto',
      desc: 'Fabricación de cosméticos labiales marca blanca — envases en stock y moldes a medida desde 500 uds por SKU.',
      categories: [
        { label: 'Fabricante Brillo Labial', href: '/es/fabricante-brillo-labios/' },
        { label: 'Fabricante Lip Mud', href: '/es/fabricante-lip-mud/' },
        { label: 'Fabricante Delineador Labios', href: '/es/fabricante-delineador-labios/' },
        { label: 'Fabricante Lápiz Labial', href: '/es/fabricante-lapiz-labial/' },
        { label: 'Fabricante Aceite Labios', href: '/es/fabricante-aceite-labios/' },
        { label: 'Fabricante Mascarilla Labios', href: '/es/fabricante-mascarilla-labios/' },
        { label: 'Fabricante Bálsamo Labial', href: '/es/fabricante-balsamo-labial/' }
      ],
      company: [
        { label: 'Envases', href: '/packaging/' },
        { label: 'Personalización', href: '/customization/' },
        { label: 'Cómo Trabajamos', href: '/process/' },
        { label: 'Proyectos & Fábrica', href: '/cases/' },
        { label: 'Certificaciones ISO 22716 / MoCRA', href: '/certifications/' },
        { label: 'Lista de Cumplimiento', href: '/compliance-checklist/' },
        { label: 'Pedir Muestras', href: '/samples/' },
        { label: 'Blog', href: '/blog/' },
        { label: 'Preguntas Frecuentes', href: '/es/faq/' },
        { label: 'Nosotros', href: '/es/nosotros/' },
        { label: 'Contacto', href: '/contact/' },
        { label: 'Política de Privacidad', href: '/privacy/' },
        { label: 'Términos del Servicio', href: '/terms/' },
        { label: 'Política de Cookies', href: '/cookie-policy/' }
      ]
    }
  }
};

export const navKeys = ['products', 'packaging', 'customization', 'process', 'cases', 'samples', 'blog', 'about'] as const;
export const navLinks = { products: '/products/', packaging: '/packaging/', customization: '/customization/', process: '/process/', cases: '/cases/', samples: '/samples/', blog: '/blog/', about: '/about/' };

// 导航栏 Products 下拉核心品类列表 (含 Lip Balm 落地页)
export const navProductCategories = {
  en: [
    { label: 'All Lip Formulations (78)', href: '/products/' },
    { label: 'Lip Gloss Manufacturer', href: '/lip-gloss-manufacturer/' },
    { label: 'Lip Balm Manufacturer', href: '/lip-balm-manufacturer/' },
    { label: 'Lip Oil Manufacturer', href: '/lip-oil-manufacturer/' },
    { label: 'Lipstick Manufacturer', href: '/lipstick-manufacturer/' },
    { label: 'Lip Mud & Velvet Tint', href: '/lip-mud-manufacturer/' },
    { label: 'Lip Mask Manufacturer', href: '/lip-mask-manufacturer/' },
    { label: 'Lip Liner Manufacturer', href: '/lip-liner-manufacturer/' }
  ],
  fr: [
    { label: 'Tous les Produits (78)', href: '/fr/produits/' },
    { label: 'Fabricant Gloss Lèvres', href: '/fr/fabricant-gloss-levres/' },
    { label: 'Fabricant Baume Lèvres', href: '/fr/fabricant-baume-levres/' },
    { label: 'Fabricant Huile Lèvres', href: '/fr/fabricant-huile-levres/' },
    { label: 'Fabricant Rouge à Lèvres', href: '/fr/fabricant-rouge-levres/' },
    { label: 'Fabricant Lip Mud', href: '/fr/fabricant-lip-mud/' },
    { label: 'Fabricant Masque Lèvres', href: '/fr/fabricant-masque-levres/' },
    { label: 'Fabricant Crayon Lèvres', href: '/fr/fabricant-crayon-levres/' }
  ],
  es: [
    { label: 'Todos los Productos (78)', href: '/es/productos/' },
    { label: 'Fabricante Brillo Labial', href: '/es/fabricante-brillo-labios/' },
    { label: 'Fabricante Bálsamo Labial', href: '/es/fabricante-balsamo-labial/' },
    { label: 'Fabricante Aceite Labios', href: '/es/fabricante-aceite-labios/' },
    { label: 'Fabricante Lápiz Labial', href: '/es/fabricante-lapiz-labial/' },
    { label: 'Fabricante Lip Mud', href: '/es/fabricante-lip-mud/' },
    { label: 'Fabricante Mascarilla Labios', href: '/es/fabricante-mascarilla-labios/' },
    { label: 'Fabricante Delineador Labios', href: '/es/fabricante-delineador-labios/' }
  ]
};

// 页脚内链（SEO：品类落地页 + 关键页）
export const footerCategories = [
  { label: 'Lip Gloss Manufacturer', href: '/lip-gloss-manufacturer/' },
  { label: 'Lip Mud & Velvet Tint', href: '/lip-mud-manufacturer/' },
  { label: 'Lip Liner Manufacturer', href: '/lip-liner-manufacturer/' },
  { label: 'Lipstick Manufacturer', href: '/lipstick-manufacturer/' },
  { label: 'Lip Oil Manufacturer', href: '/lip-oil-manufacturer/' },
  { label: 'Lip Mask Manufacturer', href: '/lip-mask-manufacturer/' },
  { label: 'Lip Balm Manufacturer', href: '/lip-balm-manufacturer/' }
];

export const footerCompany = [
  { label: 'Products', href: '/products/' },
  { label: 'Packaging', href: '/packaging/' },
  { label: 'Packaging Library', href: '/packaging/' },
  { label: 'Customization', href: '/customization/' },
  { label: 'How We Work', href: '/process/' },
  { label: 'Cases & Factory', href: '/cases/' },
  { label: 'Certifications (ISO 22716 / MoCRA)', href: '/certifications/' },
  { label: 'Compliance Checklist', href: '/compliance-checklist/' },
  { label: 'Order Samples', href: '/samples/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'FAQ', href: '/faq/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
  { label: 'Privacy Policy', href: '/privacy/' },
  { label: 'Terms of Service', href: '/terms/' },
  { label: 'Cookie Policy', href: '/cookie-policy/' }
];

export const pillars = [
  {
    title: 'Unified 500 pcs MOQ Across Stock & Custom OEM/ODM',
    subtitle: 'Capital Agility Without Compromise',
    body: 'Test viral social textures and seasonal colorways with virtually zero dead-stock risk. Launch from 500 pcs per SKU across both in-stock luxury packaging and custom OEM/ODM formulations. Lab samples with ΔE ≤ 0.5 shade control ship in 7 business days, 100% credited back to bulk production.'
  },
  {
    title: 'Componentry Library & Bespoke Custom Tooling',
    subtitle: 'Formulation Artistry Meets Packaging Engineering',
    body: 'Your packaging is your brand’s primary physical equity. Leverage our extensive inventory of premium, heavyweight acrylic, zamac, aluminum, and ceramic lip components. Want an exclusive silhouette? Our in-house engineering team opens bespoke custom molds tailored to your brand’s tactile and visual DNA.'
  },
  {
    title: 'Audit-Proof Global Retail Compliance',
    subtitle: 'Turn-Key Readiness for US & European Channels',
    body: 'Beautychain Limited manufactures strictly within certified GMPC and ISO 22716 cleanroom facilities. Every batch includes full toxicological dossiers, heavy-metal safety audits, MSDS, and turn-key EU CPNP notification support for seamless launch across Amazon, TikTok Shop, and specialty retail.'
  }
];

export const products = [
  {
    name: 'High-Impact Lip Gloss',
    body: 'Non-sticky, cushion-feel gloss in crystal clear, sheer reactive tints, and multi-dimensional coated finishes.',
    detail: '500 pcs MOQ · Thick-Walled Acrylic Tubes',
    image: '/lip-series/lip-glaze-hero-6.webp',
    categoryHref: '/lip-gloss-manufacturer/'
  },
  {
    name: 'Velvet Cloud Lip Mud & Tint',
    body: 'Weightless, soft-focus matte formula delivering buildable, transfer-resistant color that blurs fine lip lines effortlessly.',
    detail: '500 pcs MOQ · Pantone Precision Shade Matching',
    image: '/products/lip-mud-velvet-01.webp',
    categoryHref: '/lip-mud-manufacturer/'
  },
  {
    name: 'Skinified Peptide Lip Oil',
    body: 'Hybrid treatment pairing botanical squalane and tripeptides with lightweight, glass-like optical shine. Features oversized doe-foot or cooling ceramic tips.',
    detail: '500 pcs MOQ · Custom Flavor & Active Story',
    image: '/products/peptide-lip-oil-01.webp',
    categoryHref: '/lip-oil-manufacturer/'
  },
  {
    name: 'Precision Glide Lip Liner',
    body: 'Ultra-smooth, smudge-proof pencil formulation in cedarwood barrel or twist-up mechanical formats for crisp contouring.',
    detail: '500 pcs MOQ · Custom Barrel & Cap Finishes',
    image: '/products/lip-liner-collection-01.webp',
    categoryHref: '/lip-liner-manufacturer/'
  },
  {
    name: 'Signature Bullet Lipstick',
    body: 'Silky satin, velvet matte, and high-shine finishes cast in heavyweight magnetic zamac, aluminum, or custom-embossed cases.',
    detail: '500 pcs MOQ · Bullet Engraving & Tooling',
    image: '/products/bullet-lipstick-magnetic-01.webp',
    categoryHref: '/lipstick-manufacturer/'
  },
  {
    name: 'Barrier Repair Lip Mask',
    body: 'Intensive overnight treatment balms with ceramide complexes and rich plant butters for 24-hour hydration and restorative care.',
    detail: '500 pcs MOQ · Jar or Soft-Touch Squeeze Tubes',
    image: '/products/barrier-lip-mask-jar-01.webp',
    categoryHref: '/lip-mask-manufacturer/'
  },
  {
    name: 'Anhydrous & SPF Lip Balm',
    body: 'Water-free organic shea, murumuru and ceramide lip balms with 65–72°C wax-base thermal stability, tinted and SPF 15–30 anti-sweating options.',
    detail: '500 pcs MOQ · Stick, Jar, Squeeze Tube & Eco Tin',
    image: '/products/anhydrous-lip-balm-01.webp',
    categoryHref: '/lip-balm-manufacturer/'
  }
];

export const steps = [
  { n: '01', title: 'Consultation & Product Brief', body: 'Align on target price tier, packaging silhouette, texture profile, and market compliance parameters.' },
  { n: '02', title: '7-Day Rapid Sampling', body: 'Custom formulation and shade matching dispatched in 7 days. 100% of sampling fees are credited back upon bulk order confirmation.' },
  { n: '03', title: 'Agile Production Run (500+ pcs)', body: 'Mass manufacturing executed from 500 pcs MOQ per SKU across stock packaging and custom tooling under certified GMPC/ISO cleanroom standards with ΔE ≤ 0.5 colorimetric control.' },
  { n: '04', title: 'Global QC & Market Dossier', body: 'Final pre-shipment quality audit with comprehensive documentation ready for US FDA and European CPNP import clearance.' }
];

export const certifications = [
  { name: 'GMPC Certified', body: 'Good Manufacturing Practice for Cosmetics certified facility ensuring sterile batch integrity.' },
  { name: 'ISO 22716 Standard', body: 'Internationally recognized quality management standard for cosmetics manufacturing processes.' },
  { name: 'EU CPNP Dossier Support', body: 'Full technical dossier and safety assessment documentation for European market registration.' }
];
