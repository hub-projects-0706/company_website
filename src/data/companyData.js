import hero1 from '../assets/hero-1.jpg';
import hero2 from '../assets/hero-2.jpg';
import hero3 from '../assets/hero-3.jpg';
import hero4 from '../assets/hero-4.jpg';
import product1 from '../assets/product-1.jpg';
import product2 from '../assets/product-2.jpg';
import product3 from '../assets/product-3.jpg';

/**
 * Central configuration for Vaganian (Garments & Apparel).
 * Update address, map coordinates, and replace sample placeholders
 * with verified company milestones and client entries before launch.
 */

export const companyInfo = {
  name: 'Vaganian',
  shortName: 'Vaganian',
  tagline: 'Precision Garment Manufacturing, Apparel Sourcing & Private Label',
  description:
    'Vaganian is a dedicated garments and apparel partner delivering tailored woven wear, fine knitwear, private-label production, and disciplined quality control for retail brands and corporate buyers.',
  address: '[Your Garment Unit / Showroom Street Address]',
  cityCountry: '[City, State, PIN Code, India]',
  phone: '+91 83056 43333',
  whatsappNumber: '918305643333',
  email: 'info@Vaganianworld.Com',
  workingHours: 'Mon – Sat: 9:30 AM – 6:30 PM',
  mapEmbedUrl:
    'https://www.google.com/maps?q=India&output=embed',
  social: {
    linkedin: 'https://linkedin.com',
    twitter: 'https://x.com',
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
  },
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'products', label: 'Products' },
  { id: 'projects', label: 'Projects' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export const heroSlides = [
  {
    id: 1,
    image: hero1,
    alt: 'Vaganian garments showroom and tailored apparel display at dusk',
    eyebrow: 'Vaganian Garments & Apparel',
    headline: 'Crafting Refined Garments with Precision & Consistency',
    description:
      'From curated textile sourcing to structured stitching and finishing, Vaganian delivers dependable apparel manufacturing for modern fashion labels and enterprise buyers.',
    primaryCta: { label: 'Explore Our Company', target: '#about' },
    secondaryCta: { label: 'Our Services', target: '#services' },
  },
  {
    id: 2,
    image: hero2,
    alt: 'Contemporary garment design and pattern-making studio with fabric swatches',
    eyebrow: 'Pattern Engineering & Sampling',
    headline: 'From Tech Pack & Fabric Swatch to Production Fit',
    description:
      'Our pattern makers and sampling specialists translate design briefs into accurate silhouettes, graded size runs, and pre-production prototypes.',
    primaryCta: { label: 'Our Services', target: '#services' },
    secondaryCta: { label: 'View Collections', target: '#projects' },
  },
  {
    id: 3,
    image: hero3,
    alt: 'Clean modern garment stitching and apparel production floor',
    eyebrow: 'Scalable Apparel Production',
    headline: 'Disciplined Stitching Lines Built for Reliable Turnaround',
    description:
      'Organized cutting, stitching, and assembly workflows engineered to maintain uniform seam strength, sizing accuracy, and clean garment construction.',
    primaryCta: { label: 'Explore Products', target: '#products' },
    secondaryCta: { label: 'Request a Quote', target: '#contact' },
  },
  {
    id: 4,
    image: hero4,
    alt: 'Apparel merchandising and textile leadership team reviewing samples',
    eyebrow: 'Dedicated Buyer Partnerships',
    headline: 'Transparent Merchandising from Sample to Dispatch',
    description:
      'Work directly with our merchandising and production coordinators for clear lead times, responsive sampling revisions, and dependable communication.',
    primaryCta: { label: 'Contact Vaganian', target: '#contact' },
    secondaryCta: { label: 'Our Services', target: '#services' },
  },
];

export const aboutData = {
  eyebrow: 'About Vaganian',
  title: 'A Quality-Focused Garments Partner Built on Craft & Reliability',
  intro:
    'Vaganian unites fabric sourcing, pattern development, apparel manufacturing, and finishing under one coordinated team.',
  background:
    'Built around practical apparel expertise and transparent buyer communication, Vaganian supports retail labels, wholesalers, and corporate uniform programs. By managing sampling, cutting, stitching, finishing, and final packing within a structured workflow, we help buyers bring consistent garments to market with confidence.',
  image: hero2,
  imageAlt: 'Vaganian garment design and pattern-making studio',
  mission:
    'To manufacture dependable, well-fitted garments using quality textiles, skilled tailoring, and transparent production schedules that build lasting buyer trust.',
  vision:
    'To grow as a trusted apparel manufacturing and garment supply partner recognized for consistency, craftsmanship, and responsive service.',
  coreValues: [
    {
      title: 'Fabric & Stitch Integrity',
      description:
        'Careful fabric inspection, accurate GSM verification, and clean seam construction across every batch.',
    },
    {
      title: 'Fit & Sizing Precision',
      description:
        'Disciplined pattern grading and pre-production fit sampling before bulk cutting begins.',
    },
    {
      title: 'Transparent Schedules',
      description:
        'Honest lead-time commitments and regular milestone updates from sampling to dispatch.',
    },
    {
      title: 'Buyer Accountability',
      description:
        'Direct merchandising contact on +91 83056 43333 and info@Vaganianworld.Com for prompt coordination.',
    },
  ],
  achievements: [
    {
      year: 'Stage 01',
      title: 'Design & Fabric Library',
      detail: 'Curated woven, knit, and structured suiting fabric sourcing network (customizable milestone).',
    },
    {
      year: 'Stage 02',
      title: 'In-House Pattern & Sampling',
      detail: 'Dedicated proto-sampling, fit correction, and size-set approval workflow (customizable milestone).',
    },
    {
      year: 'Stage 03',
      title: 'Multi-Category Garment Lines',
      detail: 'Expanded production across woven shirts, combed knitwear, and corporate outerwear (customizable milestone).',
    },
    {
      year: 'Stage 04',
      title: 'End-to-End Finishing & Dispatch',
      detail: 'Integrated thread trimming, steam pressing, polybagging, and carton dispatch readiness (customizable milestone).',
    },
  ],
};

export const servicesData = [
  {
    id: 'srv-1',
    icon: 'Scissors',
    badge: 'Pre-Production',
    title: 'Pattern Making & Proto Sampling',
    description:
      'Accurate CAD/manual pattern drafting, fit prototypes, and graded size sets developed from your sketches or tech packs.',
    fullDescription:
      'Our pattern masters turn concept sketches, reference garments, or detailed tech packs into balanced, wearable silhouettes. We refine collar roll, shoulder pitch, and shrinkage allowances during sampling so bulk production stays true to fit.',
    highlights: [
      'Tech pack & measurement spec review',
      'Proto, fit & pre-production samples',
      'Accurate multi-size pattern grading',
      'Shrinkage & wash-test adjustments',
    ],
  },
  {
    id: 'srv-2',
    icon: 'Layers',
    badge: 'Material Supply',
    title: 'Fabric & Trim Sourcing',
    description:
      'Sourcing cotton, linen, blends, pique knits, interlinings, buttons, and custom woven labels matched to your garment specs.',
    fullDescription:
      'Great garments begin with dependable textiles. We source breathable shirting cottons, combed jersey and pique knits, twill bottoms, and custom trims—matching shade continuity, GSM weight, and hand-feel targets.',
    highlights: [
      'Woven shirting, twill & denim sourcing',
      'Combed cotton & blended knit fabrics',
      'Custom buttons, zippers & interlinings',
      'Private-label care & woven neck tags',
    ],
  },
  {
    id: 'srv-3',
    icon: 'Shirt',
    badge: 'OEM / ODM',
    title: 'Private Label Garment Manufacturing',
    description:
      'Full-package cut-make-trim (CMT) and FOB apparel manufacturing tailored for emerging and established clothing brands.',
    fullDescription:
      'Partner with Vaganian to produce your branded apparel collections under strict confidentiality. From fabric cutting and line stitching to custom hangtags and retail folding, we handle the full manufacturing cycle.',
    highlights: [
      'Cut, Make & Trim (CMT) or FOB options',
      'Dedicated woven & knit production lines',
      'Custom brand labeling & packaging',
      'Flexible seasonal run coordination',
    ],
  },
  {
    id: 'srv-4',
    icon: 'Sparkles',
    badge: 'Enterprise Apparel',
    title: 'Corporate Uniforms & Workwear',
    description:
      'Durable, comfortable branded shirts, polos, jackets, and hospitality or industrial uniforms crafted for daily wear.',
    fullDescription:
      'Equip your workforce with cohesive, well-tailored corporate apparel. We produce breathable office shirts, embroidered polo tees, and durable workwear jackets engineered for colorfastness and repeated laundering.',
    highlights: [
      'Custom embroidery & logo placement',
      'Colorfast, wash-durable fabrics',
      'Full unisex & tailored size runs',
      'Repeat replenishment support',
    ],
  },
  {
    id: 'srv-5',
    icon: 'ShieldCheck',
    badge: 'Inspection',
    title: 'Quality Control & Finishing',
    description:
      'Inline seam checks, measurement audits, stain inspection, steam pressing, and needle-free retail finishing.',
    fullDescription:
      'Quality is checked throughout production—not just at packing. Our inspection team verifies stitch density, collar symmetry, button pull strength, and measurement tolerances before steam pressing and final folding.',
    highlights: [
      'Raw fabric & shade-band checks',
      'Inline & end-of-line seam audits',
      'Measurement tolerance verification',
      'Steam pressing & clean poly-packing',
    ],
  },
  {
    id: 'srv-6',
    icon: 'PackageCheck',
    badge: 'Logistics',
    title: 'Custom Packaging & Dispatch',
    description:
      'Size-assorted carton packing, barcode tagging, hanger or flat-pack presentation, and coordinated domestic or export dispatch.',
    fullDescription:
      'We prepare finished garments to match your warehouse or retail floor requirements—supporting flat-folded polybags, tissue inserts, hangtag price stickers, and clearly labeled master cartons.',
    highlights: [
      'Flat-pack or hanging garment prep',
      'Ratio & solid-size carton packing',
      'Barcode & SKU carton labeling',
      'Scheduled domestic & export dispatch',
    ],
  },
];

export const productsData = [
  {
    id: 'prod-1',
    badge: 'Woven Collection',
    title: 'Tailored Formal & Casual Shirts',
    subtitle: 'Poplin, Oxford & Linen-Blend Shirting',
    image: product1,
    description:
      'Crisp single-needle and twin-needle stitched woven shirts featuring fused collars, clean plackets, and breathable natural cotton weaves.',
    fullDescription:
      'Engineered for dress, smart-casual, and corporate collections. Available in 100% cotton poplin, Oxford weave, twill, and cotton-linen blends with customizable collar styles, cuffs, and private-label trim packages.',
    highlights: [
      '100% cotton, Oxford & blend options',
      'Clean fused collar & cuff construction',
      'Custom slim, regular & relaxed fits',
      'Private-label woven tags & packaging',
    ],
  },
  {
    id: 'prod-2',
    badge: 'Knitwear Line',
    title: 'Combed Cotton Polos, Tees & Fleece',
    subtitle: 'Single Jersey, Pique & French Terry',
    image: product2,
    description:
      'Soft-touch combed cotton crew necks, structured pique polo shirts, and brushed fleece hoodies with reinforced neck tapes.',
    fullDescription:
      'Produced from bio-washed combed yarns for minimal pilling and lasting shape retention. Ideal for retail essentials, streetwear capsules, and branded corporate or event apparel.',
    highlights: [
      '180–340 GSM jersey, pique & fleece',
      'Pre-shrunk & bio-washed finish',
      'Reinforced shoulder & collar taping',
      'Supports screen print & embroidery',
    ],
  },
  {
    id: 'prod-3',
    badge: 'Bottoms & Outerwear',
    title: 'Structured Chinos, Denim & Work Jackets',
    subtitle: 'Heavy Twill & Stretch Cotton Apparel',
    image: product3,
    description:
      'Durable twill chinos, clean-wash denim, and structured chore or workwear jackets built with reinforced bar-tack stress points.',
    fullDescription:
      'Designed for everyday durability and sharp silhouette retention. Features heavy-duty pocket bags, branded metal hardware options, and enzyme or garment-wash finishing.',
    highlights: [
      'Cotton twill, canvas & denim fabrics',
      'Bar-tack reinforced stress seams',
      'Garment-wash & enzyme softening',
      'Custom hardware & leatherette patches',
    ],
  },
];

export const whyChooseUsData = {
  eyebrow: 'Why Choose Vaganian',
  title: 'Apparel Craftsmanship Backed by Production Discipline',
  subtitle:
    'Brands and corporate buyers work with Vaganian for consistent garment fit, clean finishing, and transparent communication from first sample to final carton.',
  strengths: [
    {
      icon: 'Clock',
      title: 'Reliable Turnaround',
      description:
        'Structured cutting-to-packing schedules keep seasonal retail drops and corporate uniform rollouts on track.',
    },
    {
      icon: 'Users',
      title: 'Skilled Apparel Team',
      description:
        'Experienced pattern masters, tailors, and merchandisers collaborate under one roof.',
    },
    {
      icon: 'Award',
      title: 'Multi-Stage Quality Checks',
      description:
        'Fabric, inline stitching, measurement tolerances, and finishing are audited at every stage.',
    },
    {
      icon: 'HeartHandshake',
      title: 'Direct Communication',
      description:
        'Accessible support via +91 83056 43333 and info@Vaganianworld.Com throughout your order lifecycle.',
    },
  ],
  // Sample placeholder statistics — update with verified Vaganian figures when ready
  stats: [
    { value: 50, suffix: 'K+', label: 'Monthly Piece Capacity (Sample)' },
    { value: 120, suffix: '+', label: 'Styles Developed (Sample)' },
    { value: 35, suffix: '+', label: 'Skilled Specialists (Sample)' },
    { value: 98, suffix: '%', label: 'Inspection Pass Target' },
  ],
};

export const projectCategories = [
  'All',
  'Woven Wear',
  'Knitwear',
  'Corporate Uniforms',
  'Outerwear',
];

export const projectsData = [
  {
    id: 'proj-1',
    category: 'Woven Wear',
    badge: 'Woven Wear',
    title: 'Executive Poplin & Oxford Shirt Capsule',
    subtitle: 'Sample Collection • Private Label Retail',
    image: product1,
    description:
      'Full-package woven shirting production across six core colorways with custom collar interlining and branded packaging.',
    fullDescription:
      'A representative private-label shirting program spanning fabric dyeing coordination, precision collar fusing, single-needle side seams, and retail-ready flat-fold presentation.',
    highlights: [
      '6-colorway cotton poplin & Oxford run',
      'Custom woven neck & care labeling',
      'Consistent collar & placket geometry',
      'Flat-folded retail polybag finish',
    ],
  },
  {
    id: 'proj-2',
    category: 'Knitwear',
    badge: 'Knitwear',
    title: 'Combed Cotton Essentials & Pique Polos',
    subtitle: 'Sample Collection • Direct-to-Consumer Brand',
    image: product2,
    description:
      'Bio-washed 220 GSM jersey tees and 240 GSM pique polos developed with custom rib-knit collars and zero-torque seams.',
    fullDescription:
      'Developed custom-dyed combed cotton knitwear engineered for soft hand-feel and minimal post-wash shrinkage across XS–3XL size grading.',
    highlights: [
      'Bio-washed combed cotton jersey & pique',
      'Color-matched flat-knit collar ribs',
      'Pre-production wash & shrinkage test',
      'Ratio-sorted master carton packing',
    ],
  },
  {
    id: 'proj-3',
    category: 'Corporate Uniforms',
    badge: 'Corporate Uniforms',
    title: 'Enterprise & Hospitality Uniform Program',
    subtitle: 'Sample Program • Corporate Apparel',
    image: hero1,
    description:
      'Coordinated woven dress shirts and breathable polo uniforms tailored for multi-branch corporate teams.',
    fullDescription:
      'Delivered comfortable, easy-care corporate uniforms featuring subtle tonal embroidery, reinforced collar stands, and structured size-set trials prior to bulk dispatch.',
    highlights: [
      'Easy-care breathable cotton-poly blends',
      'High-density crest embroidery',
      'Tailored men’s & women’s size blocks',
      'Branch-wise labeled carton dispatch',
    ],
  },
  {
    id: 'proj-4',
    category: 'Outerwear',
    badge: 'Outerwear',
    title: 'Heavy Twill Work Jackets & Chinos',
    subtitle: 'Sample Collection • Utility & Casualwear',
    image: product3,
    description:
      'Structured twill chore jackets and enzyme-washed trousers crafted with triple-stitched seams and custom hardware.',
    fullDescription:
      'Manufactured utility-inspired outerwear and bottoms using heavy brushed twill and durable metal closures, finished with enzyme softening for immediate wear comfort.',
    highlights: [
      'Heavyweight brushed cotton twill',
      'Bar-tacked pocket & stress points',
      'Enzyme garment-wash softening',
      'Custom snap & zipper branding',
    ],
  },
  {
    id: 'proj-5',
    category: 'Woven Wear',
    badge: 'Pattern & Sampling',
    title: 'Seasonal Fit & Pattern Development Studio',
    subtitle: 'Sample Engagement • Tech Pack Execution',
    image: hero2,
    description:
      'Rapid 24-style seasonal pattern drafting, muslin draping, and fabric swatch curation for an upcoming apparel launch.',
    fullDescription:
      'Converted initial moodboards and measurement charts into production-ready digital patterns, fabric trim cards, and approved fit samples.',
    highlights: [
      'Complete BOM & trim card assembly',
      'Multi-round fit sample refinement',
      'Graded size-spec documentation',
      'Smooth handoff to cutting floor',
    ],
  },
  {
    id: 'proj-6',
    category: 'Knitwear',
    badge: 'Production & QA',
    title: 'Scalable Line Stitching & Quality Inspection',
    subtitle: 'Sample Engagement • Manufacturing & QA',
    image: hero3,
    description:
      'Structured multi-line garment stitching paired with inline measurement checks and clean batch-level quality control.',
    fullDescription:
      'Executed organized cutting-to-stitching line balancing, inline seam verification, and ratio-sorted packing for consistent retail-ready deliveries.',
    highlights: [
      'Inline seam & stitch-density audits',
      'Organized batch color & size tracking',
      'SKU barcode & size sticker accuracy',
      'Moisture-barrier export cartons',
    ],
  },
];

// Sample testimonial cards — replace with verified Vaganian buyer reviews when available
export const testimonialsData = [
  {
    id: 't-1',
    quote:
      'The pattern accuracy and collar finishing on our woven shirt run were spot-on from the very first fit sample. Communication with the merchandising desk stayed clear throughout production.',
    author: 'Aarav Mehta',
    designation: 'Apparel Buyer — Sample Retail Label',
    project: 'Woven Shirting Production',
  },
  {
    id: 't-2',
    quote:
      'Vaganian handled our combed cotton polo and tee capsule seamlessly—from shade-matched ribbing to clean embroidery and tidy carton sorting.',
    author: 'Priya Nair',
    designation: 'Sourcing Manager — Sample Lifestyle Brand',
    project: 'Knitwear & Polo Capsule',
  },
  {
    id: 't-3',
    quote:
      'Our corporate staff uniforms arrived cleanly pressed, accurately sized, and durable enough for everyday wear. A dependable garments manufacturing partner.',
    author: 'Rohan Kapoor',
    designation: 'Operations Lead — Sample Hospitality Group',
    project: 'Corporate Uniform Program',
  },
  {
    id: 't-4',
    quote:
      'Having fabric sourcing, sampling, stitching, and final finishing coordinated under one team saved us weeks of follow-up across multiple vendors.',
    author: 'Neha Sharma',
    designation: 'Founder — Sample Menswear Studio',
    project: 'Private Label Outerwear',
  },
];

export const galleryImages = [
  {
    id: 'g-1',
    src: hero1,
    title: 'Vaganian Apparel Showroom',
    category: 'Showroom',
    caption: 'Tailored garments displayed in our contemporary showroom space.',
  },
  {
    id: 'g-2',
    src: hero2,
    title: 'Pattern & Textile Studio',
    category: 'Design Studio',
    caption: 'Cutting tables, fabric swatch rolls, and pattern-making workspace.',
  },
  {
    id: 'g-3',
    src: hero3,
    title: 'Precision Stitching Floor',
    category: 'Manufacturing',
    caption: 'Aligned industrial sewing lines built for consistent stitch quality.',
  },
  {
    id: 'g-4',
    src: hero4,
    title: 'Merchandising & Sample Review',
    category: 'Team',
    caption: 'Apparel specialists reviewing fabric swatches, blazers, and tech packs.',
  },
  {
    id: 'g-5',
    src: product1,
    title: 'Tailored Woven Shirts',
    category: 'Woven Wear',
    caption: 'Crisp cotton poplin and Oxford shirts ready for private-label branding.',
  },
  {
    id: 'g-6',
    src: product2,
    title: 'Combed Cotton Knitwear',
    category: 'Knitwear',
    caption: 'Folded cotton apparel batches organized for quality inspection.',
  },
  {
    id: 'g-7',
    src: product3,
    title: 'Tailored Outerwear & Forms',
    category: 'Outerwear',
    caption: 'Structured coats, blazers, and jackets fitted on studio dress forms.',
  },
  {
    id: 'g-8',
    src: hero2,
    title: 'Fabric Swatch Archive',
    category: 'Sourcing',
    caption: 'Curated woven and knit fabric rolls in our pattern development studio.',
  },
];
