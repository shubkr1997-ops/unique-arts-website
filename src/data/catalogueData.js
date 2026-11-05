/**
 * The Unique Arts - Complete Visual Product Catalogue
 * Organized across verified business categories.
 * Supports: ID, Name, Category, Image Path, Description, Classification, Materials, Dimensions, Features.
 */

export const CATALOGUE_CATEGORIES = [
  "All Categories",
  "LED Signboards",
  "Illuminated Signage",
  "3D Acrylic Letters",
  "Stainless Steel Letters",
  "Brass and Metallic Letters",
  "ACP Signboards",
  "Shop Front Signage",
  "Retro and Radium Signboards",
  "Standard Nameplates",
  "Wooden Nameplates",
  "Acrylic Nameplates",
  "Engraved Nameplates",
  "Fancy and Decorative Nameplates",
  "Vinyl Printing",
  "One-Way Vision Film",
  "Glass Branding",
  "Custom Mug Printing",
  "Custom T-Shirt Printing",
  "Pocket Badges",
  "Glazing Work"
];

export const CATALOGUE_ITEMS = [
  {
    id: "UA-LED-001",
    name: "Commercial LED Glow Signboard",
    category: "LED Signboards",
    image: "/images/samples/led-signboard-retail.jpg",
    description: "High-lumen front-lit LED commercial signboard on matte composite backing for retail storefronts.",
    classification: "design_inspiration",
    classificationNote: "Design Inspiration sample demonstrating custom fabrication possibilities. Customizable to your exact storefront size.",
    materials: "Cast Acrylic Face, Samsung LED Modules, 3mm ACP Sheet Backing, Powder Coated Aluminum Profile",
    dimensions: "Customizable (Standard: 10ft x 3ft, 12ft x 4ft, 15ft x 5ft)",
    features: [
      "Weatherproof IP67 LED Modules",
      "Low Power Consumption",
      "High Day/Night Legibility",
      "Seamless ACP Tray Backing"
    ],
    enquiryAvailable: true
  },
  {
    id: "UA-3D-002",
    name: "Warm Halo-Lit 3D Acrylic Letters",
    category: "3D Acrylic Letters",
    image: "/images/samples/acrylic-3d-letters-halo.jpg",
    description: "Architectural 3D channel letters featuring warm backlight halo glow mounted on textured masonry facade.",
    classification: "design_inspiration",
    classificationNote: "Design Inspiration sample demonstrating back-lit halo lettering style.",
    materials: "Cast Acrylic Face, Dark Aluminum Bended Returns, Waterproof Backlit LED Modules",
    dimensions: "Letter Height: 8 inches to 36 inches (Custom Font/Logo)",
    features: [
      "Warm White 3000K or Amber Glow",
      "Precision Laser Cut Lettering",
      "Concealed Wiring & Standoff Spacers",
      "Indoor & Outdoor Weatherproof"
    ],
    enquiryAvailable: true
  },
  {
    id: "UA-STL-003",
    name: "Brushed Stainless Steel 3D Letters",
    category: "Stainless Steel Letters",
    image: "/images/samples/steel-letters-brushed.jpg",
    description: "Executive grade brushed SS-304 metallic letters mounted with beveled edges on slate reception wall.",
    classification: "design_inspiration",
    classificationNote: "Design Inspiration sample for corporate reception and premium facade lettering.",
    materials: "SS-304 Grade Heavy-Gauge Stainless Steel, Hairline Brushed Finish, Sturdy Mounting Studs",
    dimensions: "Letter Height: 6 inches to 48 inches",
    features: [
      "Rustproof SS-304 Metal Grade",
      "Hairline Satin Brushed Finish",
      "Deep Dimensional Beveled Returns",
      "Minimalist Corporate Aesthetics"
    ],
    enquiryAvailable: true
  },
  {
    id: "UA-ACP-004",
    name: "Commercial Storefront ACP Cladding Facade",
    category: "ACP Signboards",
    image: "/images/samples/acp-cladding-facade.jpg",
    description: "Modern architectural facade elevation combining dark charcoal ACP panelling with flush illuminated signage.",
    classification: "design_inspiration",
    classificationNote: "Design Inspiration sample demonstrating complete building elevation and shopfront cladding.",
    materials: "4mm Exterior Grade ACP Panels, Heavy MS Tubular Framework, Weather-Resistant Joint Silicone",
    dimensions: "Customized to building elevation & frontage dimensions",
    features: [
      "Fire-Retardant PVDF Coated ACP",
      "Structural Steel Sub-Frame",
      "Integrated Signage Lighting",
      "Modern Minimalist Grid Lines"
    ],
    enquiryAvailable: true
  },
  {
    id: "UA-SHP-005",
    name: "Dual-Tone Retail Shop Front Signage",
    category: "Shop Front Signage",
    image: "/images/samples/shop-front-signage.jpg",
    description: "Eye-level street commercial shop board featuring crisp 3D channel letters with warm under-glow pelmet lighting.",
    classification: "design_inspiration",
    classificationNote: "Design Inspiration sample showcasing high-street commercial storefront branding.",
    materials: "ACP Fascia Tray, Cast Acrylic 3D Letters, High Output Linear LED Warm Light Bar",
    dimensions: "Custom Built (Common: 12ft x 3.5ft, 18ft x 4ft)",
    features: [
      "High Visibility From Distance",
      "Warm Pelmet Architectural Light",
      "Weather-Shielded Letter Housings",
      "Clean Hidden Electrical Fastenings"
    ],
    enquiryAvailable: true
  },
  {
    id: "UA-WNP-006",
    name: "Artisan Teakwood & Brass Residence Nameplate",
    category: "Wooden Nameplates",
    image: "/images/samples/wooden-brass-nameplate.jpg",
    description: "Bespoke residential villa nameplate featuring solid seasoned dark teakwood with gleaming etched brass letters.",
    classification: "design_inspiration",
    classificationNote: "Design Inspiration sample showcasing premium residential entryway craftsmanship.",
    materials: "Natural Seasoned Teak Wood, Pure Brass Metal Letter Inlays, Brass Standoff Screws",
    dimensions: "Standard: 18 x 9 inches, 24 x 12 inches, or bespoke",
    features: [
      "Hand-Polished Rich Teak Wood Base",
      "Mirror-Finished Brass Calligraphy",
      "Exterior Clear Polyurethane Sealant",
      "Anti-Tarnish Protective Coating"
    ],
    enquiryAvailable: true
  },
  {
    id: "UA-ANP-007",
    name: "Crystal Cast Acrylic Floating Nameplate",
    category: "Acrylic Nameplates",
    image: "/images/samples/acrylic-nameplate-sample.jpg",
    description: "Contemporary transparent cast acrylic office nameplate with laser-etched white typography and golden metallic studs.",
    classification: "design_inspiration",
    classificationNote: "Design Inspiration sample for interior office doors, consultation cabins, and modern homes.",
    materials: "8mm High-Clarity Cast Acrylic, Laser-Etched Text, Brushed Gold Brass Standoff Studs",
    dimensions: "Standard: 12 x 5 inches, 16 x 6 inches, 20 x 8 inches",
    features: [
      "Crystal Clear Optical Transparency",
      "Diamond Polished Edge Finishing",
      "Floating Wall Standoff Mounting",
      "Sleek Executive Minimalism"
    ],
    enquiryAvailable: true
  },
  {
    id: "UA-BRS-008",
    name: "Mirror Gold Brass Letters on Marble",
    category: "Brass and Metallic Letters",
    image: "/images/samples/brass-letters-sample.jpg",
    description: "Opulent polished mirror gold brass 3D letters mounted with precision returns on dark polished natural stone.",
    classification: "design_inspiration",
    classificationNote: "Design Inspiration sample for luxury boutique showrooms, jewellery brands, and luxury suites.",
    materials: "Pure Sheet Brass / Titanium PVD Gold Stainless Steel, Hand-Polished Mirror Finish",
    dimensions: "Letter Height: 4 inches to 24 inches",
    features: [
      "Royal Mirror Gold Reflection",
      "Deep Dimensional Metal Returns",
      "Tarnish-Resistant Coating",
      "Precision Architectural Installation"
    ],
    enquiryAvailable: true
  },
  {
    id: "UA-VNL-009",
    name: "High-DPI Storefront Vinyl Graphic Wrap",
    category: "Vinyl Printing",
    image: "/images/samples/vinyl-printing-store.jpg",
    description: "Vibrant high-resolution promotional vinyl wrap installed on retail storefront walls and branded entrance displays.",
    classification: "design_inspiration",
    classificationNote: "Design Inspiration sample for retail promotions, wall murals, and campaign graphics.",
    materials: "High-Grade Polymeric Vinyl Film, UV/Eco-Solvent Outdoor Inks, Matte/Gloss Lamination",
    dimensions: "Printed to exact wall or glass square footage",
    features: [
      "Ultra-Sharp DPI Photographic Print",
      "Scratch & Water-Resistant Lamination",
      "Fade-Resistant Outdoor Pigments",
      "Clean Edge Trimming & Adhesion"
    ],
    enquiryAvailable: true
  },
  {
    id: "UA-OWV-010",
    name: "Perforated One-Way Vision Glass Branding",
    category: "One-Way Vision Film",
    image: "/images/samples/oneway-vision-glass.jpg",
    description: "Micro-perforated one-way window film providing vibrant exterior branding while retaining see-through visibility inside.",
    classification: "design_inspiration",
    classificationNote: "Design Inspiration sample for commercial glass windows and storefront glazing.",
    materials: "60/40 Perforated Polymeric Window Vinyl, High-Definition UV Curable Inks",
    dimensions: "Customized to glass panel sizes",
    features: [
      "100% Outdoor Branding Visibility",
      "Interior See-Through Transparency",
      "Cuts Sun Glare & Reduces UV Rays",
      "Removable Without Glass Residue"
    ],
    enquiryAvailable: true
  },
  {
    id: "UA-GLZ-011",
    name: "Spider Glazing & Toughened Glass Showroom Facade",
    category: "Glazing Work",
    image: "/images/samples/glazing-facade-work.jpg",
    description: "Commercial architectural spider glazing glass installation with heavy-duty SS-304 point fixings and frameless glass entry.",
    classification: "design_inspiration",
    classificationNote: "Design Inspiration sample for commercial showroom glass facades and glazing structures.",
    materials: "12mm Toughened Safety Glass, Heavy-Duty SS-304 Spider Brackets, Structural Silicone",
    dimensions: "Engineered to building elevation height and span",
    features: [
      "Clear Panoramic Showroom Visibility",
      "Certified Toughened Safety Glass",
      "Anti-Corrosion SS-304 Hardware",
      "Weather-Tight Seismic Resistance"
    ],
    enquiryAvailable: true
  },
  {
    id: "UA-MRC-012",
    name: "Branded Corporate Merchandise & Custom Printing",
    category: "Custom Mug Printing",
    image: "/images/samples/custom-merch-printing.jpg",
    description: "Corporate gift package with personalized logo ceramic mugs, branded combed cotton apparel, and metallic pocket badges.",
    classification: "design_inspiration",
    classificationNote: "Design Inspiration sample for corporate welcome kits, promotional branding, and staff identity.",
    materials: "Glossy Ceramic Mugs, 200 GSM Cotton Apparel, Anodized Metal Badges with Magnetic Fasteners",
    dimensions: "Standard Mug (330ml), T-Shirts (S to 3XL), Badges (70x25mm)",
    features: [
      "Dishwasher-Safe Sublimation Prints",
      "Durable Color-Fast Textile Printing",
      "Magnetic No-Pin Clothing Badges",
      "Bulk and Flexible Batch Quantities"
    ],
    enquiryAvailable: true
  },
  {
    id: "UA-RAD-013",
    name: "High-Intensity Prismatic Radium Safety Sign",
    category: "Retro and Radium Signboards",
    image: "/images/samples/radium-retro-signboard.jpg",
    description: "Prismatic retro-reflective safety cautionary board engineered with high-visibility radium lettering for 24/7 industrial notice.",
    classification: "design_inspiration",
    classificationNote: "Design Inspiration sample for industrial safety, highway warnings, and warehouse guidance.",
    materials: "High Intensity Prismatic (HIP) Sheeting, Phosphorescent Vinyl, Heavy GI Sheet Plate",
    dimensions: "Standard: 24 x 18 inches, 36 x 24 inches, 48 x 36 inches",
    features: [
      "Immediate Headlight Retro-Reflection",
      "Phosphorescent Night Afterglow",
      "Rustproof Heavy Galvanized Base",
      "Weather & Chemical Resistant"
    ],
    enquiryAvailable: true
  },
  {
    id: "UA-ILM-014",
    name: "Front-Lit Ultra-Bright Illuminated Signage",
    category: "Illuminated Signage",
    image: "/images/samples/led-signboard-retail.jpg",
    description: "Continuous glowing backlit lightbox signage engineered with high-density LED arrays and diffuse optical sheeting.",
    classification: "design_inspiration",
    classificationNote: "Design Inspiration sample for high-impact commercial roadside visibility.",
    materials: "Extruded Aluminum Box, Optically Diffuse Polycarbonate, Waterproof LED Matrix",
    dimensions: "Custom fabricated up to 20ft length seamlessly",
    features: [
      "Edge-to-Edge Uniform Illumination",
      "Heavy Aluminum Heat Dissipation",
      "IP65 Weatherproof Enclosure",
      "Energy Efficient 12V DC System"
    ],
    enquiryAvailable: true
  },
  {
    id: "UA-STD-015",
    name: "Classic Stainless Steel Residence Doorplate",
    category: "Standard Nameplates",
    image: "/images/samples/steel-letters-brushed.jpg",
    description: "Durable and understated SS-304 etched nameplate with deep black enameled family and bungalow names.",
    classification: "design_inspiration",
    classificationNote: "Design Inspiration sample for durable residential and apartment door signage.",
    materials: "SS-304 Brushed Stainless Steel, Chemical Etching, Industrial Baking Enamel",
    dimensions: "Standard: 12 x 4 inches, 15 x 6 inches",
    features: [
      "Etched Text Will Never Peel",
      "Anti-Fingerprint Coated",
      "Simple Concealed Screw Mounting",
      "Zero Maintenance Required"
    ],
    enquiryAvailable: true
  },
  {
    id: "UA-ENG-016",
    name: "CNC Laser Engraved Acrylic & Metal Nameplate",
    category: "Engraved Nameplates",
    image: "/images/samples/acrylic-nameplate-sample.jpg",
    description: "Multi-layered precision laser-engraved door plate combining frost-engraved acrylic with brushed metallic backplate.",
    classification: "design_inspiration",
    classificationNote: "Design Inspiration sample for clinics, advocate chambers, and executive suites.",
    materials: "Dual-Tone Engraving Laminate, Cast Acrylic, Metallic Border Spacers",
    dimensions: "Standard: 12 x 6 inches, 16 x 8 inches",
    features: [
      "Ultra-Fine Typographic Detail",
      "Multi-Layer 3D Depth",
      "Scratch-Resistant Surface",
      "Custom Logo & Bilingual Hindi/English Inscriptions"
    ],
    enquiryAvailable: true
  },
  {
    id: "UA-FNC-017",
    name: "Decorative Golden Filigree Villa Nameplate",
    category: "Fancy and Decorative Nameplates",
    image: "/images/samples/wooden-brass-nameplate.jpg",
    description: "Ornamental handcrafted entrance nameplate with intricate floral border filigree, embossed golden letters, and wood grain backdrop.",
    classification: "design_inspiration",
    classificationNote: "Design Inspiration sample for luxury private residences and villas.",
    materials: "High-Density Composite Wood, Laser-Cut Golden Acrylic/Brass Accents, PU Clear Coat",
    dimensions: "Standard: 20 x 10 inches, 24 x 14 inches",
    features: [
      "Ornate Traditional & Modern Motifs",
      "Gleaming Embossed 3D Letterforms",
      "Weatherproof Multi-Layer Lacquer",
      "Vastu-Friendly Layout Options"
    ],
    enquiryAvailable: true
  },
  {
    id: "UA-TSH-018",
    name: "Custom Corporate Staff Branded T-Shirts",
    category: "Custom T-Shirt Printing",
    image: "/images/samples/custom-merch-printing.jpg",
    description: "Durable color-fast screen and heat-transfer printed polo and crewneck shirts for company uniforms and promotional events.",
    classification: "design_inspiration",
    classificationNote: "Design Inspiration sample for company uniforms and promotional events.",
    materials: "100% Bio-Washed Combed Cotton / Moisture-Wicking Dry-Fit Fabric",
    dimensions: "All standard sizes (S, M, L, XL, XXL, 3XL)",
    features: [
      "High-Density Screen Printing & Embroidery",
      "Color-Fast After Multiple Machine Washes",
      "Comfortable Breathable Fabric",
      "Available for Small & Large Batch Orders"
    ],
    enquiryAvailable: true
  },
  {
    id: "UA-BDG-019",
    name: "Executive Metallic Magnetic Pocket Badges",
    category: "Pocket Badges",
    image: "/images/samples/custom-merch-printing.jpg",
    description: "Brushed aluminum identity badges with crystal clear resin doming and strong dual-neodymium magnet fasteners.",
    classification: "design_inspiration",
    classificationNote: "Design Inspiration sample for corporate staff, hospital personnel, and hospitality teams.",
    materials: "Brushed Aluminum Sheet, Clear Crystal Polyurethane Resin Dome, Neodymium Dual Magnet",
    dimensions: "Standard: 70 x 25 mm, 75 x 30 mm",
    features: [
      "Strong Magnetic Grip Without Puncturing Uniforms",
      "Scratch-Proof Dome Lens",
      "Brushed Metallic Silver & Gold Options",
      "Individual Name & Designation Customization"
    ],
    enquiryAvailable: true
  },
  {
    id: "UA-GLS-020",
    name: "Frosted Privacy & Glass Branding Graphic Film",
    category: "Glass Branding",
    image: "/images/samples/oneway-vision-glass.jpg",
    description: "Precision plotter-cut decorative frosted vinyl graphics and branded glass manifestations for corporate office partitions.",
    classification: "design_inspiration",
    classificationNote: "Design Inspiration sample for office meeting rooms and retail glass partitions.",
    materials: "Polymeric Etched Glass Frosted Vinyl, Air-Release Adhesive",
    dimensions: "Customized to glass door and partition dimensions",
    features: [
      "Provides Discretion & Privacy While Transmitting Light",
      "Computer-Cut Corporate Logos & Patterns",
      "Removable Without Glass Etching Damage",
      "Meets Architectural Safety Manifestation Standards"
    ],
    enquiryAvailable: true
  }
];

export const PORTFOLIO_PROJECTS = [
  {
    id: "PRJ-01",
    title: "Commercial Retail Storefront Elevation",
    category: "Storefronts & Facades",
    location: "Main Road, Ranchi",
    image: "/images/samples/acp-cladding-facade.jpg",
    description: "Turnkey storefront transformation including exterior charcoal ACP cladding, integrated structural LED lighting, and 3D illuminated letters.",
    type: "Facade & Signage Installation",
    materials: "4mm ACP, Acrylic 3D Letters, Waterproof LED Modules"
  },
  {
    id: "PRJ-02",
    title: "Corporate Reception 3D Dimensional Letters",
    category: "3D Letters & Steel",
    location: "Citadel Building, Ranchi",
    image: "/images/samples/acrylic-3d-letters-halo.jpg",
    description: "Warm halo-backlit 3D acrylic brand identity signage precision-installed on textured stone reception wall.",
    type: "Interior Architectural Branding",
    materials: "Cast Acrylic, Brushed Aluminum Returns, 3000K Warm LEDs"
  },
  {
    id: "PRJ-03",
    title: "High-Street Retail Glowing Fascia Signboard",
    category: "Storefronts & Facades",
    location: "Kantatoli Commercial Zone, Ranchi",
    image: "/images/samples/shop-front-signage.jpg",
    description: "Dual-tone illuminated shop board with high-lumen front-lit channel letters engineered for 24/7 visibility on busy transit road.",
    type: "Commercial LED Signboard",
    materials: "Matte Black ACP Tray, Front-Lit Acrylic 3D Letters, High-Output LED Modules"
  },
  {
    id: "PRJ-04",
    title: "Automobile Showroom Spider Glazing Facade",
    category: "Glass & Glazing Work",
    location: "Namkum Road, Ranchi",
    image: "/images/samples/glazing-facade-work.jpg",
    description: "Large-span structural spider glazing facade using certified 12mm toughened safety glass with SS-304 point fixings.",
    type: "Commercial Structural Glazing",
    materials: "12mm Toughened Glass, SS-304 Heavy Spider Fittings, Structural Silicone"
  },
  {
    id: "PRJ-05",
    title: "Luxury Residential Teakwood & Brass Nameplate",
    category: "Bespoke Nameplates",
    location: "Morabadi, Ranchi",
    image: "/images/samples/wooden-brass-nameplate.jpg",
    description: "Custom entrance doorplate crafted with seasoned natural teakwood base and laser-cut pure brass lettering with protective PU lacquer.",
    type: "Residential Bespoke Nameplate",
    materials: "Natural Seasoned Teak Wood, Pure Sheet Brass, Brass Standoff Screws"
  },
  {
    id: "PRJ-06",
    title: "High-Visibility Industrial Retro-Reflective Signage",
    category: "Safety & Radium",
    location: "Tupudana Industrial Area, Ranchi",
    image: "/images/samples/radium-retro-signboard.jpg",
    description: "Industrial caution and directional signage fabricated with high-intensity prismatic retro-reflective sheeting on heavy GI frame.",
    type: "Industrial Safety Signage",
    materials: "HIP Prismatic Sheeting, Radium Vinyl, Galvanized Iron Base Plate"
  }
];
