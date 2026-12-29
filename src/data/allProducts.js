/**
 * Nixia Fabric — Product Data Source
 * ---------------------------------------------------------------------------
 * Single source of truth for every product page on the B2B site.
 *
 * The ProductDetail.astro component renders ALL products from exactly ONE
 * layout (the plain-iridescent reference). This file holds ONLY business
 * data — no UI, no styles, no layout logic.
 *
 * Each object must contain EVERY field below (a missing field breaks the build).
 *
 * "availableColors": "现货颜色数量，是否支持定制颜色，例：8 stock colors, support custom color；无特殊配置默认：1 standard color"
 *
 * To add a new product (the 7th, 8th ... 100th):
 *   1. Copy one existing object below and paste it into the `allProducts` array.
 *   2. First read products-data/面料独立站产品数据.xlsx, sheet
 *      "Independent Site Product Data", and fill product facts from that row
 *      before using images or same-category assumptions.
 *   3. Fill in every field with that product's data (title, slug, images, ...).
 *   4. Only add products that match the current performance fabric positioning:
 *      foil, laser foil, iridescent, stretch, stage costume, dancewear,
 *      performance wear, party apparel, props, backdrops or event decoration. Do not add glitter
 *      leather, PU accessory, shoes/bags/crafts or other off-position products.
 *   5. Write US-buyer SEO before saving:
 *      - metaTitle = one specific buyer search term + " | Nixia Fabric"
 *      - title/H1 starts with the product material/effect, not an internal process
 *      - metaDesc includes application, wholesale/supplier intent, samples/custom
 *        support, and key MOQ/stock facts when confirmed
 *      - keep hot-stamping as a supporting process term, not the primary phrase
 *      - use inches for width and meters for MOQ:
 *        MOQ: 50m Stock / 200m Custom for in-stock products; 200m for made-to-order products
 *   6. Save. The static site will automatically generate the new page at
 *      /products/{slug} and add it to the catalog listing — no page file needed.
 */

const stockAndCustomSampleNote =
  "Free standard stock swatches take 1-3 working days to prepare. Custom samples carry a fee and take 3-5 calendar days after confirmation. Buyers pay international shipping. Transit time is separate.";

const stockAndCustomSampleFaq = {
  question: "How long does it take to prepare a stock swatch or a custom sample?",
  answer: stockAndCustomSampleNote,
};

const fabricTestingFaq = {
  question: "Can I request an SGS test report or REACH documentation?",
  answer:
    "Send the fabric code, color, destination market and required tests. We check whether an existing report covers that exact fabric and finish. If additional testing is needed, we can arrange it for your project.",
};

export const allProducts = [
  {
    slug: "rainbow-stripe-foil-4-way-stretch-fabric",
    metaTitle: "Rainbow Stripe Foil Stretch Fabric | Nixia Fabric",
    metaDesc:
      "Rainbow stripe foil stretch fabric for stage costumes and dancewear. Made to order, 200m MOQ. Samples and custom colors available.",
    title: "Rainbow Stripe Foil 4-Way Stretch Fabric for Stage Costumes",
    sku: "H2013060102",
    mainImageUrl: "/images/products/H2013060102/main/rainbow-stripe-foil-4-way-stretch-fabric-main-1.webp",
    mainImageWebp: "/images/products/H2013060102/main/rainbow-stripe-foil-4-way-stretch-fabric-main-1.webp",
    mainImageAlt:
      "Rainbow stripe metallic foil 4-way stretch fabric for dance costumes and stagewear",
    imageList: [
      {
        src: "/images/products/H2013060102/main/rainbow-stripe-foil-4-way-stretch-fabric-main-1.webp",
        webp: "/images/products/H2013060102/main/rainbow-stripe-foil-4-way-stretch-fabric-main-1.webp",
        alt: "Rainbow stripe metallic foil 4-way stretch fabric main view for dance costumes",
      },
      {
        src: "/images/products/H2013060102/main/rainbow-stripe-foil-4-way-stretch-fabric-main-2.webp",
        webp: "/images/products/H2013060102/main/rainbow-stripe-foil-4-way-stretch-fabric-main-2.webp",
        alt: "Reflective rainbow stripe foil stretch fabric drape for stage costume production",
      },
      {
        src: "/images/products/H2013060102/main/rainbow-stripe-foil-4-way-stretch-fabric-main-3.webp",
        webp: "/images/products/H2013060102/main/rainbow-stripe-foil-4-way-stretch-fabric-main-3.webp",
        alt: "Colorful rainbow stripe foil fabric surface with 4-way stretch for performance apparel",
      },
      {
        src: "/images/products/H2013060102/main/rainbow-stripe-foil-4-way-stretch-fabric-main-4.webp",
        webp: "/images/products/H2013060102/main/rainbow-stripe-foil-4-way-stretch-fabric-main-4.webp",
        alt: "Close-up of metallic rainbow stripe foil 4-way stretch fabric surface",
      },
      {
        src: "/images/products/H2013060102/main/rainbow-stripe-foil-4-way-stretch-fabric-main-5.webp",
        webp: "/images/products/H2013060102/main/rainbow-stripe-foil-4-way-stretch-fabric-main-5.webp",
        alt: "Rainbow stripe reflective foil stretch fabric close-up for dancewear and carnival costumes",
      },
    ],
    galleryMainPath: "/images/products/H2013060102/main/",
    galleryImages: ["rainbow-stripe-foil-4-way-stretch-fabric-main-1.webp", "rainbow-stripe-foil-4-way-stretch-fabric-main-2.webp", "rainbow-stripe-foil-4-way-stretch-fabric-main-3.webp", "rainbow-stripe-foil-4-way-stretch-fabric-main-4.webp", "rainbow-stripe-foil-4-way-stretch-fabric-main-5.webp"],
    detailImagePath: "/images/products/H2013060102/detail/",
    video: null,
    shortIntro:
      "This rainbow stripe foil stretch fabric has a 180 GSM base of 95% polyester and 5% spandex. Choose from two colors for dance costumes and stagewear. Check that the stripes line up at the waist seam when stretched.",
    fullDescription:
      "Rainbow stripe foil fabric with a flexible 4-way stretch base for colorful stage costumes and performance garments. Factory wholesale supply with OEM/ODM support for buyers and apparel manufacturers.",
    specs: {
      width: "59\"",
      weight: "180 GSM",
      baseMaterial: "95% Polyester 5% Spandex",
      thickness: "",
      moq: "200m",
      leadTime: "7-15 days",
    },
    specTable: [
      { label: "Product Type", value: "Rainbow Stripe Foil 4-Way Stretch Fabric" },
      { label: "Surface Effect", value: "Rainbow stripe foil; full-print effect" },
      { label: "Base Fabric", value: "95% Polyester 5% Spandex" },
      { label: "Stretch", value: "4-Way Stretch" },
      { label: "Width", value: "59\"" },
      { label: "Weight", value: "180 GSM" },
      { label: "Color", value: "2 colors available; custom colors on request" },
      { label: "MOQ", value: "200m" },
      { label: "Density", value: "80T" },
      { label: "Yarn Count", value: "300D*10S" },
      { label: "Finishing", value: "Hot-stamping foil" },
      { label: "Typical Applications", value: "Stage costumes, dancewear, performance outfits, carnival costumes" },
    ],
    b2bTable: [
      { label: "MOQ", value: "200m" },
      { label: "Supply type", value: "Factory wholesale supply with OEM/ODM support" },
      { label: "Sample", value: "Availability, preparation time and shipping to be confirmed by project" },
      { label: "Bulk Lead time", value: "7-15 days production" },
      { label: "Available Colors", value: "2 colors available; custom colors on request" },
      { label: "OEM / ODM", value: "OEM/ODM support; custom color details to be confirmed" },
      { label: "Testing & Compliance", value: "To be confirmed according to buyer requirements" },
      { label: "Package type", value: "To be confirmed in quotation" },
      { label: "Trade Terms", value: "To be confirmed in quotation" },
    ],
    applications: [
      "Stage Costumes",
      "Dancewear",
      "Performance Outfits",
      "Carnival Costumes",
    ],
    inStock: false,
    stockStatus: "Made to Order",
    badge: "2 colors",
    colorCount: 2,
    tags: ["rainbow-stripe", "foil", "spandex", "4-way-stretch", "stage-costume", "dancewear", "performance-outfit", "carnival-costume"],
    availableColors: "2 colors available; custom colors on request",
    sampleNote: "Custom sample; customization fee applies; preparation in 3-5 calendar days. Buyer covers international shipping.",
    customizationNote: "OEM/ODM support; custom color details to be confirmed",
    packaging: "To be confirmed in quotation",
    tradeTerms: "To be confirmed in quotation",
    heroHighlights: [
      "Rainbow Stripe Foil",
      "Full-Print Effect",
      "4-Way Stretch",
      "59\" Width",
      "180 GSM Weight",
      "MOQ 200m",
    ],
    whyChooseHeading: "Key Features",
    whyChoose: [
      {
        title: "Rainbow Stripe Surface",
        desc: "A colorful stripe effect creates a strong visual direction for stage and performance garment designs.",
      },
      {
        title: "Full-Print Foil Effect",
        desc: "The foil surface provides a continuous reflective appearance across the fabric.",
      },
      {
        title: "4-Way Stretch",
        desc: "The flexible construction supports movement-focused performance garments and fitted costume designs.",
      },
      {
        title: "Polyester-Spandex Base",
        desc: "The confirmed 95% polyester and 5% spandex base combines a stable textile base with stretch.",
      },
      {
        title: "Two Color Options",
        desc: "Two colors are listed in the source data, with custom colors available on request.",
      },
      {
        title: "OEM/ODM Support",
        desc: "Factory wholesale and OEM/ODM support can be discussed for qualified buyer projects.",
      },
    ],
    valueStory: {
      title: "Why Choose This Rainbow Stripe Foil Fabric?",
      body: "This rainbow stripe foil fabric combines a full-print visual effect with a 4-way stretch base, giving stage costume and performance garment buyers a colorful surface direction for movement-focused designs.",
    },
    applicationsHeading: "Recommended Applications",
    buyerApplications: [
      {
        title: "Stage Costumes",
        desc: "Rainbow stripe foil creates a high-visibility surface for stage costume production.",
      },
      {
        title: "Dancewear",
        desc: "4-way stretch supports dancewear designs that require movement and visual impact.",
      },
      {
        title: "Performance Outfits",
        desc: "The full-print foil effect gives performance garments a continuous colorful finish.",
      },
      {
        title: "Carnival Costumes",
        desc: "Colorful stripes suit carnival and event costume collections.",
      },
    ],
    stockDevelopment: [
      {
        title: "Factory Wholesale Supply",
        desc: "Wholesale supply is available for buyers and apparel manufacturers, subject to project confirmation.",
      },
      {
        title: "OEM/ODM Support",
        desc: "OEM/ODM and custom color requirements can be reviewed before quotation.",
      },
    ],
    sampleCta: {
      title: "Need Rainbow Stripe Foil Fabric?",
      body: "Request a project review to confirm sample availability, color options and the surface effect before production.",
      buttonLabel: "Request a Sample",
    },
    samplePrompt:
      "Request a project review to confirm sample availability, color options and the surface effect before production.",
    faqList: [
      {
        question: "What is the MOQ for this fabric?",
        answer: "The confirmed MOQ is 200m.",
      },
      {
        question: "Does this fabric have 4-way stretch?",
        answer: "Yes. The source data confirms this is a 4-way stretch fabric.",
      },
      {
        question: "How many colors are available?",
        answer: "The source data lists 2 colors, with custom colors available on request.",
      },
      {
        question: "What applications is this fabric suitable for?",
        answer: "Recommended applications include stage costumes, dancewear, performance outfits and carnival costumes.",
      },
    ],
    skuImages: [],
    detailImageAlts: {
      "rainbow-stripe-foil-4-way-stretch-fabric-detail-1.webp": "Rainbow stripe metallic foil stretch fabric detail showing reflective stripe direction",
      "rainbow-stripe-foil-4-way-stretch-fabric-detail-2.webp": "Close-up of colorful rainbow stripe foil surface on 4-way stretch fabric",
      "rainbow-stripe-foil-4-way-stretch-fabric-detail-3.webp": "Rainbow stripe foil fabric texture for dance costume and stagewear sourcing",
      "rainbow-stripe-foil-4-way-stretch-fabric-detail-4.webp": "Polyester spandex stretch fabric with colorful rainbow stripe foil finish",
      "rainbow-stripe-foil-4-way-stretch-fabric-detail-5.webp": "Rainbow stripe foil 4-way stretch fabric detail for performance apparel buyers",
      "rainbow-stripe-foil-4-way-stretch-fabric-detail-6.webp": "Reflective rainbow stripe foil fabric surface for carnival costume production",
      "rainbow-stripe-foil-4-way-stretch-fabric-detail-7.webp": "Wholesale rainbow stripe foil stretch fabric detail for US fabric buyers",
    },
    detailImages: ["rainbow-stripe-foil-4-way-stretch-fabric-detail-1.webp", "rainbow-stripe-foil-4-way-stretch-fabric-detail-2.webp", "rainbow-stripe-foil-4-way-stretch-fabric-detail-3.webp", "rainbow-stripe-foil-4-way-stretch-fabric-detail-4.webp", "rainbow-stripe-foil-4-way-stretch-fabric-detail-5.webp", "rainbow-stripe-foil-4-way-stretch-fabric-detail-6.webp", "rainbow-stripe-foil-4-way-stretch-fabric-detail-7.webp"],
  },
  {
    slug: "plain-iridescent-laser-spandex-4-way-stretch",
    metaTitle: "Iridescent Laser Foil Spandex | Nixia Fabric",
    metaDesc:
      "Iridescent laser foil spandex with 4-way stretch for dancewear and stage costumes. Ready stock, samples and 50m Stock / 200m Custom MOQ. Custom options.",
    title: "Iridescent Spandex Laser Foil 4-Way Stretch Fabric",
    sku: "H2013090102",
    mainImageUrl: "/images/products/H2013090102/main/plain-iridescent-laser-spandex-4-way-stretch-main-1.webp",
    mainImageWebp: "/images/products/H2013090102/main/plain-iridescent-laser-spandex-4-way-stretch-main-1.webp",
    mainImageAlt:
      "Iridescent laser foil spandex 4-way stretch fabric for dancewear and stage costumes",
    imageList: [
      {
        src: "/images/products/H2013090102/main/plain-iridescent-laser-spandex-4-way-stretch-main-1.webp",
        webp: "/images/products/H2013090102/main/plain-iridescent-laser-spandex-4-way-stretch-main-1.webp",
        alt: "Iridescent laser foil spandex 4-way stretch fabric main view for dancewear",
      },
      {
        src: "/images/products/H2013090102/main/plain-iridescent-laser-spandex-4-way-stretch-main-2.webp",
        webp: "/images/products/H2013090102/main/plain-iridescent-laser-spandex-4-way-stretch-main-2.webp",
        alt: "Close-up of color-shifting iridescent laser foil 4-way stretch fabric surface",
      },
      {
        src: "/images/products/H2013090102/main/plain-iridescent-laser-spandex-4-way-stretch-main-3.webp",
        webp: "/images/products/H2013090102/main/plain-iridescent-laser-spandex-4-way-stretch-main-3.webp",
        alt: "Reflective iridescent laser foil stretch fabric surface for stage costumes",
      },
      {
        src: "/images/products/H2013090102/main/plain-iridescent-laser-spandex-4-way-stretch-main-4.webp",
        webp: "/images/products/H2013090102/main/plain-iridescent-laser-spandex-4-way-stretch-main-4.webp",
        alt: "Iridescent laser foil spandex fabric texture for fitted performance apparel",
      },
    ],
    galleryMainPath: "/images/products/H2013090102/main/",
    galleryImages: ["plain-iridescent-laser-spandex-4-way-stretch-main-1.webp", "plain-iridescent-laser-spandex-4-way-stretch-main-2.webp", "plain-iridescent-laser-spandex-4-way-stretch-main-3.webp", "plain-iridescent-laser-spandex-4-way-stretch-main-4.webp"],
    detailImagePath:
      "/images/products/H2013090102/detail/",
    video: null,
    shortIntro:
      "Iridescent laser foil spandex fabric with 4-way stretch for dancewear, stage costumes, fitted performance apparel and carnival costumes.",
    fullDescription:
      "A smooth laser foil finish gives this 180 GSM iridescent fabric a continuous shift in color. The 4-way stretch base contains 92% polyester and 8% spandex. For fitted dancewear, drape a swatch over a curved seam and turn it under one light to see where the highlight falls.",
    specs: {
      width: "59\"",
      weight: "180 GSM",
      baseMaterial: "92% Polyester, 8% Spandex",
      thickness: "0.35–0.40 mm",
      moq: "50m Stock / 200m Custom",
      leadTime: "7-15 days",
    },
    specTable: [
      { label: "Name", value: "Iridescent Spandex Laser Foil 4-Way Stretch Fabric" },
      { label: "Material", value: "92% Polyester, 8% Spandex" },
      { label: "Surface", value: "Iridescent laser hot-stamping" },
      { label: "Width", value: "59\"" },
      { label: "Weight", value: "180 GSM" },
      { label: "Thickness", value: "0.35–0.40 mm" },
      { label: "Stretch", value: "4-way stretch" },
      { label: "Color", value: "One standard color" },
      { label: "MOQ", value: "50m Stock / 200m Custom" },
      { label: "Sample", value: "Available" },
      { label: "Usage", value: "Dancewear, stage costumes, performance outfits" },
    ],
    b2bTable: [
      { label: "MOQ", value: "50m Stock / 200m Custom" },
      { label: "Supply type", value: "In-stock available" },
      { label: "Sample", value: "Free standard stock swatch; preparation in 1-3 working days. Buyer covers international shipping." },
      { label: "Bulk Lead time", value: "7-15 days production" },
      { label: "OEM / ODM", value: "Custom color, width, new fabric development & private label available" },
      { label: "Testing & Compliance", value: "SGS / REACH on request" },
      { label: "Package type", value: "Roll packing with paper tube inside, plastic bag outside; can follow customer requirement" },
      { label: "Trade Terms", value: "FOB, CIF available, provide commercial invoice & packing list" },
    ],
    applications: [
      "Dancewear",
      "Stage costumes",
      "Performance outfits",
      "Festival & carnival costumes",
    ],
    inStock: true,
    stockStatus: "In-Stock",
    badge: "1 standard color",
    colorCount: 1,
    tags: ["metallic", "hot-stamping", "spandex", "dancewear", "stage-costume", "performance-wear", "party-wear"],
    availableColors: "1 standard color",
    sampleNote: "Free standard stock swatch; preparation in 1-3 working days. Buyer covers international shipping.",
    customizationNote: "OEM / ODM available for bulk development",
    packaging: "Roll packing, export carton",
    tradeTerms: "FOB, CIF upon quotation",
    heroHighlights: [
      "4-Way Stretch",
      "Iridescent Laser Finish",
      "59\" Width",
      "180 GSM",
      "MOQ 50m Stock / 200m Custom",
      "Sample Available",
    ],
    whyChoose: [
      {
        title: "Iridescent Spandex Laser Effect",
        desc: "Reflective surface effect that changes with light and viewing angle.",
      },
      {
        title: "4-Way Stretch",
        desc: "Flexible stretch performance for fitted garments and movement.",
      },
      {
        title: "Soft & Flexible Base",
        desc: "Suitable for apparel applications that need body movement and drape.",
      },
      {
        title: "Built for Performance",
        desc: "Designed for dancewear, stage costumes and performance outfits.",
      },
    ],
    buyerApplications: [
      {
        title: "Dancewear & Performance Wear",
        desc: "Flexible stretch fabric for fitted performance garments.",
      },
      {
        title: "Stage Costume Manufacturers",
        desc: "Iridescent spandex surface effect helps costumes stand out under stage lighting.",
      },
      {
        title: "Festival & Carnival Costume Companies",
        desc: "Color-shifting stretch fabric for expressive festival and carnival costumes.",
      },
    ],
    samplePrompt:
      "Request a fabric sample to confirm color, stretch and surface effect before bulk order. The standard stock swatch is free; custom sampling is charged. Buyer covers international shipping.",
    faqList: [
      {
        question: "What is this iridescent laser stretch fabric used for?",
        answer:
          "It is used for dancewear, stage costumes and performance outfits that need a reflective iridescent foil appearance with stretch performance.",
      },
      {
        question: "Does the fabric have 4-way stretch?",
        answer:
          "Yes. The fabric is built on a stretch base with 4-way stretch performance for fitted garments and movement-based applications.",
      },
      {
        question: "What is the MOQ?",
        answer:
          "The MOQ is 50m Stock / 200m Custom.",
      },
      {
        question: "Can I request a sample before placing a bulk order?",
        answer:
          "Yes. This is an in-stock product. The standard stock swatch is free and prepared in 1-3 working days. The buyer covers international shipping.",
      },
      {
        question: "What is the fabric width and weight?",
        answer:
          "The fabric width is 59\" and the weight is 180 GSM.",
      },
      {
        question: "Can you provide custom development?",
        answer:
          "OEM / ODM support is available for bulk development according to buyer requirements.",
      },
      {
        question: "How should I test the fabric before bulk production?",
        answer:
          "We recommend requesting a sample and checking the stretch, surface effect and sewing performance with your own production process before bulk approval.",
      },
    ],
    skuImages: [],
    detailImageAlts: {
      "plain-iridescent-laser-spandex-4-way-stretch-detail-1.webp": "Iridescent laser foil spandex fabric detail showing color-shifting reflective surface",
      "plain-iridescent-laser-spandex-4-way-stretch-detail-2.webp": "Close-up of 4-way stretch iridescent laser foil fabric for dancewear sourcing",
      "plain-iridescent-laser-spandex-4-way-stretch-detail-3.webp": "Iridescent spandex stretch fabric texture for stage costume production",
      "plain-iridescent-laser-spandex-4-way-stretch-detail-4.webp": "Reflective laser foil surface on stretch spandex fabric for fitted apparel",
    },
    detailImages: ["plain-iridescent-laser-spandex-4-way-stretch-detail-1.webp", "plain-iridescent-laser-spandex-4-way-stretch-detail-2.webp", "plain-iridescent-laser-spandex-4-way-stretch-detail-3.webp", "plain-iridescent-laser-spandex-4-way-stretch-detail-4.webp"],
  },
  {
    slug: "rainbow-iridescent-laser-foil-nylon-spandex-fabric",
    metaTitle: "Rainbow Iridescent Foil 4-Way Stretch Spandex",
    metaDesc:
      "Source 180 GSM rainbow iridescent foil spandex for dance bodysuits. Compare 15 colors and request a free stock swatch. Stock orders start at 50m.",
    title: "Rainbow Iridescent Foil 4-Way Stretch Spandex Fabric",
    sku: "H2013120101",
    mainImageUrl: "/images/products/H2013120101/main/rainbow-iridescent-laser-foil-nylon-spandex-fabric-main-1.webp",
    mainImageWebp: "/images/products/H2013120101/main/rainbow-iridescent-laser-foil-nylon-spandex-fabric-main-1.webp",
    mainImageAlt:
      "Rainbow iridescent foil polyester spandex 4-way stretch fabric for swimwear and bodysuits",
    imageList: [
      {
        src: "/images/products/H2013120101/main/rainbow-iridescent-laser-foil-nylon-spandex-fabric-main-1.webp",
        webp: "/images/products/H2013120101/main/rainbow-iridescent-laser-foil-nylon-spandex-fabric-main-1.webp",
        alt: "Rainbow iridescent foil polyester spandex 4-way stretch fabric main view for bodysuits",
      },
      {
        src: "/images/products/H2013120101/main/rainbow-iridescent-laser-foil-nylon-spandex-fabric-main-2.webp",
        webp: "/images/products/H2013120101/main/rainbow-iridescent-laser-foil-nylon-spandex-fabric-main-2.webp",
        alt: "Rainbow iridescent foil stretch fabric drape with glossy color-shifting surface",
      },
      {
        src: "/images/products/H2013120101/main/rainbow-iridescent-laser-foil-nylon-spandex-fabric-main-3.webp",
        webp: "/images/products/H2013120101/main/rainbow-iridescent-laser-foil-nylon-spandex-fabric-main-3.webp",
        alt: "Polyester spandex 4-way stretch foil fabric for swimwear and fitted apparel",
      },
      {
        src: "/images/products/H2013120101/main/rainbow-iridescent-laser-foil-nylon-spandex-fabric-main-4.webp",
        webp: "/images/products/H2013120101/main/rainbow-iridescent-laser-foil-nylon-spandex-fabric-main-4.webp",
        alt: "Rainbow iridescent foil polyester spandex fabric surface for bodysuits and dancewear",
      },
      {
        src: "/images/products/H2013120101/main/rainbow-iridescent-laser-foil-nylon-spandex-fabric-main-5.webp",
        webp: "/images/products/H2013120101/main/rainbow-iridescent-laser-foil-nylon-spandex-fabric-main-5.webp",
        alt: "Close-up of rainbow iridescent foil surface on 4-way stretch fabric",
      },
    ],
    galleryMainPath: "/images/products/H2013120101/main/",
    galleryImages: ["rainbow-iridescent-laser-foil-nylon-spandex-fabric-main-1.webp", "rainbow-iridescent-laser-foil-nylon-spandex-fabric-main-2.webp", "rainbow-iridescent-laser-foil-nylon-spandex-fabric-main-3.webp", "rainbow-iridescent-laser-foil-nylon-spandex-fabric-main-4.webp", "rainbow-iridescent-laser-foil-nylon-spandex-fabric-main-5.webp"],
    detailImagePath: "/images/products/H2013120101/detail/",
    video: null,
    shortIntro:
      "Choose from 15 colors of rainbow iridescent foil on 180 GSM polyester spandex fabric with 4-way stretch. For dance bodysuits, check the lining edge at full reach under stage lights.",
    fullDescription:
      "Rainbow iridescent foil on a 4-way stretch polyester-spandex base for bodysuits, swimwear and stagewear.",
    specs: {
      width: "59\"",
      weight: "180 GSM",
      baseMaterial: "92% Polyester 8% Spandex",
      thickness: "",
      moq: "50m Stock / 200m Custom",
      leadTime: "7-15 days",
    },
    specTable: [
      { label: "Product Type", value: "Rainbow Iridescent Foil 4-Way Stretch Spandex Fabric" },
      { label: "Surface Effect", value: "Rainbow iridescent foil" },
      { label: "Base Fabric", value: "92% Polyester 8% Spandex" },
      { label: "Stretch", value: "4-Way Stretch" },
      { label: "Width", value: "59\"" },
      { label: "Weight", value: "180 GSM" },
      { label: "Color", value: "15 colors available; custom colors on request" },
      { label: "MOQ", value: "50m Stock / 200m Custom" },
      { label: "Density", value: "110T" },
      { label: "Yarn Count", value: "75D*70D" },
      { label: "Finishing", value: "Hot-stamping foil" },
      { label: "Pattern / Construction", value: "Hot-stamping foil" },
      { label: "Typical Applications", value: "Bodysuits, swimwear, dancewear, stage costumes, performance outfits" },
    ],
    b2bTable: [
      { label: "MOQ", value: "50m Stock / 200m Custom" },
      { label: "Supply type", value: "Factory wholesale supply with OEM/ODM support" },
      { label: "Sample", value: "Free standard stock swatch; preparation in 1-3 working days. Buyer covers international shipping." },
      { label: "Bulk Lead time", value: "7-15 days production" },
      { label: "Available Colors", value: "15 colors available; custom colors on request" },
      { label: "OEM / ODM", value: "Custom colors and OEM/ODM support available" },
      { label: "Testing & Compliance", value: "To be confirmed according to buyer requirements" },
      { label: "Package type", value: "Roll packing with paper tube inside, plastic bag outside; can follow customer requirement" },
      { label: "Trade Terms", value: "To be confirmed in quotation" },
    ],
    applications: [
      "Bodysuits",
      "Swimwear",
      "Dancewear",
      "Stage Costumes",
      "Performance Outfits",
    ],
    inStock: true,
    stockStatus: "In-Stock",
    badge: "15 colors",
    colorCount: 15,
    tags: ["rainbow", "iridescent", "foil", "polyester-spandex", "4-way-stretch", "bodysuit", "swimwear", "dancewear", "stage-costume"],
    availableColors: "15 colors available; custom colors on request",
    sampleNote: "Free standard stock swatch; preparation in 1-3 working days. Buyer covers international shipping.",
    customizationNote: "Custom colors and OEM/ODM support available",
    packaging: "Roll packing with paper tube inside, plastic bag outside; can follow customer requirement",
    tradeTerms: "To be confirmed in quotation",
    heroHighlights: [
      "Rainbow Iridescent Foil",
      "Polyester-Spandex Blend",
      "4-Way Stretch",
      "59\" Width",
      "180 GSM Weight",
      "MOQ 50m Stock / 200m Custom",
    ],
    whyChooseHeading: "Key Features",
    whyChoose: [
      {
        title: "Iridescent Foil",
        desc: "A rainbow iridescent foil surface shifts with light and viewing angle for high-impact bodysuits, swimwear and stagewear.",
      },
      {
        title: "4-Way Stretch",
        desc: "The source data confirms a 4-way stretch construction for fitted apparel and movement-focused garments.",
      },
      {
        title: "Polyester-Spandex Blend",
        desc: "The source data lists a 92% polyester and 8% spandex base, suitable for stretch apparel development.",
      },
      {
        title: "15 Color Options",
        desc: "The product data lists 15 available colors, with custom color requirements available on request.",
      },
      {
        title: "Factory Wholesale Support",
        desc: "Factory wholesale supply and OEM/ODM support are available for buyers and apparel manufacturers.",
      },
    ],
    valueStory: {
      title: "Why Choose This Rainbow Iridescent Spandex Fabric?",
      body: "This product combines a rainbow iridescent foil surface with a 4-way stretch polyester-spandex base, giving bodysuit, swimwear and stagewear buyers a reflective fabric direction with width, weight, density, yarn count and color policy from the product data sheet. In stock. MOQ: 50m Stock / 200m Custom.",
    },
    applicationsHeading: "Recommended Applications",
    buyerApplications: [
      {
        title: "Bodysuits",
        desc: "4-way stretch supports fitted bodysuit development where shine and movement both matter.",
      },
      {
        title: "Swimwear",
        desc: "A stretch polyester-spandex base can be sampled for swimwear styles that need a reflective iridescent surface.",
      },
      {
        title: "Dancewear",
        desc: "The stretch construction and foil finish support dancewear with strong lighting response.",
      },
      {
        title: "Stage Costumes",
        desc: "Rainbow iridescent reflection helps stage costume panels stand out under show lighting.",
      },
    ],
    stockDevelopment: [
      {
        title: "15 Color Options",
        desc: "The product data lists 15 colors, with selected color availability confirmed before quotation.",
      },
      {
        title: "Sample Review",
        desc: "Request a sample to review the iridescent effect, stretch, hand-feel and sewing behavior.",
      },
      {
        title: "Custom Development",
        desc: "Custom colors and OEM/ODM requirements can be reviewed for qualified wholesale projects.",
      },
    ],
    sampleCta: {
      title: "Need a Rainbow Iridescent Spandex Fabric?",
      body: "Request a sample to review the rainbow iridescent foil effect, 4-way stretch, hand-feel and sewing performance before production.",
      buttonLabel: "Request a Sample",
    },
    samplePrompt:
      "Request a sample to review the rainbow iridescent foil effect, 4-way stretch, hand-feel and sewing performance before production.",
    faqList: [
      {
        question: "What is this rainbow iridescent foil fabric used for?",
        answer:
          "The source data recommends bodysuits, swimwear, dancewear, stage costumes and performance outfits.",
      },
      {
        question: "What is the MOQ?",
        answer:
          "The confirmed MOQ is 50m Stock / 200m Custom.",
      },
      {
        question: "Does this fabric have 4-way stretch?",
        answer:
          "Yes. The product data lists this as a 4-way stretch fabric.",
      },
      {
        question: "How many colors are available?",
        answer:
          "The product data lists 15 colors available, with custom colors on request.",
      },
      {
        question: "Can I request a sample before bulk production?",
        answer:
          "Yes. A physical sample is recommended so you can confirm the rainbow iridescent surface, 4-way stretch, hand-feel and sewing performance.",
      },
    ],
    skuImages: [],
    applicationImageAlts: {
      "rainbow-iridescent-laser-foil-nylon-spandex-fabric-application-1.webp": "Rainbow iridescent foil 4-way stretch fabric application for bodysuits and swimwear design",
    },
    detailImageAlts: {
      "rainbow-iridescent-laser-foil-nylon-spandex-fabric-detail-1.webp": "Close-up detail of rainbow iridescent foil on polyester spandex stretch fabric",
      "rainbow-iridescent-laser-foil-nylon-spandex-fabric-detail-2.webp": "Reflective rainbow foil fabric surface for bodysuit and swimwear sourcing",
      "rainbow-iridescent-laser-foil-nylon-spandex-fabric-detail-3.webp": "4-way stretch polyester spandex fabric with rainbow iridescent foil finish",
      "rainbow-iridescent-laser-foil-nylon-spandex-fabric-detail-4.webp": "Rainbow iridescent foil stretch fabric detail for dancewear and stage costumes",
      "rainbow-iridescent-laser-foil-nylon-spandex-fabric-detail-5.webp": "Color-shifting foil surface on stretch polyester spandex base",
      "rainbow-iridescent-laser-foil-nylon-spandex-fabric-detail-6.webp": "Rainbow iridescent foil fabric close-up for color and surface detail",
      "rainbow-iridescent-laser-foil-nylon-spandex-fabric-detail-7.webp": "Wholesale polyester spandex 4-way stretch foil fabric detail",
      "rainbow-iridescent-laser-foil-nylon-spandex-fabric-detail-8.webp": "Iridescent rainbow foil fabric texture for fitted performance garments",
      "rainbow-iridescent-laser-foil-nylon-spandex-fabric-detail-9.webp": "Foil polyester spandex stretch fabric surface for costume manufacturing",
      "rainbow-iridescent-laser-foil-nylon-spandex-fabric-detail-10.webp": "Rainbow iridescent 4-way stretch fabric detail for swimwear buyers",
      "rainbow-iridescent-laser-foil-nylon-spandex-fabric-detail-11.webp": "Reflective foil stretch fabric texture for bodysuits and dancewear",
      "rainbow-iridescent-laser-foil-nylon-spandex-fabric-detail-12.webp": "Rainbow iridescent polyester spandex fabric detail for wholesale fabric sourcing",
    },
    detailImages: [
      "rainbow-iridescent-laser-foil-nylon-spandex-fabric-detail-1.webp",
      "rainbow-iridescent-laser-foil-nylon-spandex-fabric-detail-2.webp",
      "rainbow-iridescent-laser-foil-nylon-spandex-fabric-detail-3.webp",
      "rainbow-iridescent-laser-foil-nylon-spandex-fabric-detail-4.webp",
      "rainbow-iridescent-laser-foil-nylon-spandex-fabric-detail-5.webp",
      "rainbow-iridescent-laser-foil-nylon-spandex-fabric-detail-6.webp",
      "rainbow-iridescent-laser-foil-nylon-spandex-fabric-detail-7.webp",
      "rainbow-iridescent-laser-foil-nylon-spandex-fabric-detail-8.webp",
      "rainbow-iridescent-laser-foil-nylon-spandex-fabric-detail-9.webp",
      "rainbow-iridescent-laser-foil-nylon-spandex-fabric-detail-10.webp",
      "rainbow-iridescent-laser-foil-nylon-spandex-fabric-detail-11.webp",
      "rainbow-iridescent-laser-foil-nylon-spandex-fabric-detail-12.webp",
    ],
  },
  {
    slug: "gradient-rainbow-dot-foil-knit-fabric",
    metaTitle: "Gradient Rainbow Dot Foil Fabric | Nixia Fabric",
    metaDesc:
      "Gradient rainbow dot foil knit fabric for stage costumes and performance wear. Made to order with a 200m MOQ. Samples and custom colors are available.",
    title: "Gradient Rainbow Dot Foil Knit Fabric for Stage Costumes",
    sku: "H2013120103",
    mainImageUrl: "/images/products/H2013120103/main/gradient-rainbow-dot-foil-knit-fabric-main-1.webp",
    mainImageWebp: "/images/products/H2013120103/main/gradient-rainbow-dot-foil-knit-fabric-main-1.webp",
    mainImageAlt:
      "Gradient rainbow dot foil knit fabric for stage costumes and dancewear",
    imageList: [
      {
        src: "/images/products/H2013120103/main/gradient-rainbow-dot-foil-knit-fabric-main-1.webp",
        webp: "/images/products/H2013120103/main/gradient-rainbow-dot-foil-knit-fabric-main-1.webp",
        alt: "Gradient rainbow dot foil knit fabric main view for stage costumes",
      },
      {
        src: "/images/products/H2013120103/main/gradient-rainbow-dot-foil-knit-fabric-main-2.webp",
        webp: "/images/products/H2013120103/main/gradient-rainbow-dot-foil-knit-fabric-main-2.webp",
        alt: "Close-up of gradient rainbow dot foil knit fabric with reflective dot pattern",
      },
      {
        src: "/images/products/H2013120103/main/gradient-rainbow-dot-foil-knit-fabric-main-3.webp",
        webp: "/images/products/H2013120103/main/gradient-rainbow-dot-foil-knit-fabric-main-3.webp",
        alt: "Gradient rainbow dot foil knit fabric drape for dancewear and costume production",
      },
      {
        src: "/images/products/H2013120103/main/gradient-rainbow-dot-foil-knit-fabric-main-4.webp",
        webp: "/images/products/H2013120103/main/gradient-rainbow-dot-foil-knit-fabric-main-4.webp",
        alt: "Gradient rainbow dot foil knit fabric for stage costume panels and performance apparel",
      },
      {
        src: "/images/products/H2013120103/main/gradient-rainbow-dot-foil-knit-fabric-main-5.webp",
        webp: "/images/products/H2013120103/main/gradient-rainbow-dot-foil-knit-fabric-main-5.webp",
        alt: "Lightweight gradient rainbow dot foil knit fabric texture detail",
      },
    ],
    galleryMainPath: "/images/products/H2013120103/main/",
    galleryImages: ["gradient-rainbow-dot-foil-knit-fabric-main-1.webp", "gradient-rainbow-dot-foil-knit-fabric-main-2.webp", "gradient-rainbow-dot-foil-knit-fabric-main-3.webp", "gradient-rainbow-dot-foil-knit-fabric-main-4.webp", "gradient-rainbow-dot-foil-knit-fabric-main-5.webp"],
    detailImagePath: "/images/products/H2013120103/detail/",
    video: null,
    shortIntro:
      "For light costume panels, this 90 GSM gradient rainbow dot foil knit combines 92% polyester and 8% spandex with slight stretch. Compare the 15 colors using a cutting the size of your panel.",
    fullDescription:
      "Gradient rainbow dot foil on a lightweight knit fabric for stage costumes, performance wear and colorful costume accessories.",
    specs: {
      width: "59\"",
      weight: "90 GSM",
      baseMaterial: "92% Polyester 8% Spandex",
      thickness: "",
      moq: "200m",
      leadTime: "7-15 days",
    },
    specTable: [
      { label: "Product Type", value: "Gradient Rainbow Dot Foil Knit Fabric" },
      { label: "Surface Effect", value: "Gradient rainbow dot foil" },
      { label: "Base Fabric", value: "92% Polyester 8% Spandex" },
      { label: "Stretch", value: "Slight stretch" },
      { label: "Width", value: "59\"" },
      { label: "Weight", value: "90 GSM" },
      { label: "Color", value: "15 colors available; custom colors on request" },
      { label: "MOQ", value: "200m" },
      { label: "Density", value: "To be confirmed" },
      { label: "Yarn Count", value: "30D" },
      { label: "Finishing", value: "Hot-stamping foil" },
      { label: "Pattern / Construction", value: "Knit jacquard" },
      { label: "Typical Applications", value: "Stage costumes, performance wear, dancewear, costume accessories" },
    ],
    b2bTable: [
      { label: "MOQ", value: "200m" },
      { label: "Supply type", value: "Factory wholesale supply with OEM/ODM support" },
      { label: "Sample", value: "Custom sample; customization fee applies; preparation in 3-5 calendar days. Buyer covers international shipping." },
      { label: "Bulk Lead time", value: "7-15 days production" },
      { label: "Available Colors", value: "15 colors available; custom colors on request" },
      { label: "OEM / ODM", value: "Custom colors and OEM/ODM support available" },
      { label: "Testing & Compliance", value: "To be confirmed according to buyer requirements" },
      { label: "Package type", value: "Roll packing with paper tube inside, plastic bag outside; can follow customer requirement" },
      { label: "Trade Terms", value: "To be confirmed in quotation" },
    ],
    applications: [
      "Stage Costumes",
      "Performance Wear",
      "Dancewear",
      "Costume Accessories",
    ],
    inStock: false,
    stockStatus: "Made to Order",
    badge: "15 colors",
    colorCount: 15,
    tags: ["gradient", "rainbow-dot", "dot-foil", "knit-jacquard", "slight-stretch", "stage-costume", "performance-wear", "dancewear", "costume-accessories"],
    availableColors: "15 colors available; custom colors on request",
    sampleNote: "Custom sample; customization fee applies; preparation in 3-5 calendar days. Buyer covers international shipping.",
    customizationNote: "Custom colors and OEM/ODM support available",
    packaging: "Roll packing with paper tube inside, plastic bag outside; can follow customer requirement",
    tradeTerms: "To be confirmed in quotation",
    heroHighlights: [
      "Gradient Rainbow Dot Foil",
      "Knit Jacquard",
      "Slight Stretch",
      "59\" Width",
      "90 GSM Weight",
      "MOQ 200m",
    ],
    whyChooseHeading: "Key Features",
    whyChoose: [
      {
        title: "Gradient Rainbow Effect",
        desc: "The source data describes a colorful gradient rainbow foil effect for strong stage and costume visibility.",
      },
      {
        title: "Dot Foil Surface",
        desc: "The dot foil finish creates a textured reflective look for performance apparel and accessories.",
      },
      {
        title: "Lightweight Knit Fabric",
        desc: "A 90 GSM knit fabric base supports lightweight costume panels and decorative apparel uses.",
      },
      {
        title: "Knit Jacquard Construction",
        desc: "The pattern construction is listed as knit jacquard in the product data sheet.",
      },
      {
        title: "15 Color Options",
        desc: "The product data lists 15 available colors, with custom colors available on request.",
      },
      {
        title: "Factory Wholesale Support",
        desc: "Factory wholesale supply and OEM/ODM support are available for buyers and apparel manufacturers.",
      },
    ],
    valueStory: {
      title: "Why Choose This Gradient Rainbow Dot Foil Fabric?",
      body: "This product combines a gradient rainbow dot foil surface with a lightweight knit jacquard base, giving stage costume, performance wear and costume accessory buyers a colorful reflective fabric direction with confirmed width, weight, MOQ, yarn count and color policy from the product data sheet.",
    },
    applicationsHeading: "Recommended Applications",
    buyerApplications: [
      {
        title: "Stage Costumes",
        desc: "Gradient rainbow dot foil creates a bright surface for stage costume panels and showwear.",
      },
      {
        title: "Performance Wear",
        desc: "The lightweight knit base supports decorative performance apparel and event looks.",
      },
      {
        title: "Dancewear",
        desc: "Slight stretch and reflective dots can be sampled for movement-focused dancewear accents.",
      },
      {
        title: "Costume Accessories",
        desc: "The colorful foil effect suits bows, panels and accessory pieces for costume collections.",
      },
    ],
    stockDevelopment: [
      {
        title: "15 Color Options",
        desc: "The product data lists 15 colors, with selected color availability confirmed before quotation.",
      },
      {
        title: "Sample Review",
        desc: "Request a sample to review the gradient rainbow effect, dot foil surface, hand-feel and sewing behavior.",
      },
      {
        title: "Custom Development",
        desc: "Custom colors and OEM/ODM requirements can be reviewed for qualified wholesale projects.",
      },
    ],
    sampleCta: {
      title: "Need a Gradient Rainbow Dot Foil Fabric?",
      body: "Request a sample to review the gradient rainbow dot foil effect, knit base, hand-feel and sewing performance before production.",
      buttonLabel: "Request a Sample",
    },
    samplePrompt:
      "Request a sample to review the gradient rainbow dot foil effect, knit base, hand-feel and sewing performance before production.",
    faqList: [
      {
        question: "What is this gradient rainbow dot foil fabric used for?",
        answer:
          "The source data recommends stage costumes, performance wear, dancewear and costume accessories.",
      },
      {
        question: "What is the MOQ?",
        answer:
          "The confirmed MOQ is 200m.",
      },
      {
        question: "How many colors are available?",
        answer:
          "The product data lists 15 colors available, with custom colors on request.",
      },
      {
        question: "What is the base material?",
        answer:
          "The product data lists the base material as 92% polyester and 8% spandex.",
      },
      {
        question: "Can I request a sample before bulk production?",
        answer:
          "Yes. A physical sample is recommended so you can confirm the gradient rainbow effect, dot foil surface, hand-feel and sewing performance.",
      },
    ],
    skuImages: [],
    detailImageAlts: {
      "gradient-rainbow-dot-foil-knit-fabric-detail-1.webp": "Gradient rainbow dot foil knit fabric detail showing reflective dot surface",
      "gradient-rainbow-dot-foil-knit-fabric-detail-2.webp": "Close-up of lightweight gradient rainbow dot foil knit fabric texture",
      "gradient-rainbow-dot-foil-knit-fabric-detail-3.webp": "Gradient rainbow foil dots on knit fabric for stage costume sourcing",
      "gradient-rainbow-dot-foil-knit-fabric-detail-4.webp": "Reflective gradient dot foil fabric surface for dancewear panels",
      "gradient-rainbow-dot-foil-knit-fabric-detail-5.webp": "Lightweight polyester spandex knit fabric with rainbow dot foil finish",
      "gradient-rainbow-dot-foil-knit-fabric-detail-6.webp": "Gradient rainbow dot foil knit fabric detail for performance apparel",
      "gradient-rainbow-dot-foil-knit-fabric-detail-7.webp": "Rainbow dot foil fabric texture for costume accessory production",
      "gradient-rainbow-dot-foil-knit-fabric-detail-8.webp": "Color-shifting dot foil surface on lightweight stretch knit fabric",
      "gradient-rainbow-dot-foil-knit-fabric-detail-9.webp": "Wholesale gradient rainbow dot foil fabric detail for US buyers",
      "gradient-rainbow-dot-foil-knit-fabric-detail-10.webp": "Knit jacquard base with reflective gradient rainbow foil dots",
      "gradient-rainbow-dot-foil-knit-fabric-detail-11.webp": "Gradient rainbow dot foil knit fabric close-up for color and surface review",
    },
    detailImages: [
      "gradient-rainbow-dot-foil-knit-fabric-detail-1.webp",
      "gradient-rainbow-dot-foil-knit-fabric-detail-2.webp",
      "gradient-rainbow-dot-foil-knit-fabric-detail-3.webp",
      "gradient-rainbow-dot-foil-knit-fabric-detail-4.webp",
      "gradient-rainbow-dot-foil-knit-fabric-detail-5.webp",
      "gradient-rainbow-dot-foil-knit-fabric-detail-6.webp",
      "gradient-rainbow-dot-foil-knit-fabric-detail-7.webp",
      "gradient-rainbow-dot-foil-knit-fabric-detail-8.webp",
      "gradient-rainbow-dot-foil-knit-fabric-detail-9.webp",
      "gradient-rainbow-dot-foil-knit-fabric-detail-10.webp",
      "gradient-rainbow-dot-foil-knit-fabric-detail-11.webp",
    ],
  },
  {
    slug: "rainbow-fingerprint-dot-foil-ice-silk-fabric",
    metaTitle: "Rainbow Fingerprint Dot Foil Fabric | Nixia Fabric",
    metaDesc:
      "Rainbow fingerprint-dot foil on ice-silk stretch knit for formalwear and performance garments. Made to order, 200m MOQ. Samples available.",
    title: "Rainbow Fingerprint Dot Foil Stretch Knit Fabric",
    sku: "H2013120104",
    mainImageUrl: "/images/products/H2013120104/main/rainbow-fingerprint-dot-foil-ice-silk-fabric-main-1.webp",
    mainImageWebp: "/images/products/H2013120104/main/rainbow-fingerprint-dot-foil-ice-silk-fabric-main-1.webp",
    mainImageAlt:
      "Rainbow fingerprint dot foil stretch knit fabric for dresses, tops and dancewear",
    imageList: [
      {
        src: "/images/products/H2013120104/main/rainbow-fingerprint-dot-foil-ice-silk-fabric-main-1.webp",
        webp: "/images/products/H2013120104/main/rainbow-fingerprint-dot-foil-ice-silk-fabric-main-1.webp",
        alt: "Rainbow fingerprint dot foil stretch knit fabric main view for dresses",
      },
      {
        src: "/images/products/H2013120104/main/rainbow-fingerprint-dot-foil-ice-silk-fabric-main-2.webp",
        webp: "/images/products/H2013120104/main/rainbow-fingerprint-dot-foil-ice-silk-fabric-main-2.webp",
        alt: "Rainbow fingerprint dot foil stretch fabric color stack for apparel buyers",
      },
      {
        src: "/images/products/H2013120104/main/rainbow-fingerprint-dot-foil-ice-silk-fabric-main-3.webp",
        webp: "/images/products/H2013120104/main/rainbow-fingerprint-dot-foil-ice-silk-fabric-main-3.webp",
        alt: "Close-up of rainbow fingerprint dot foil stretch knit fabric surface",
      },
      {
        src: "/images/products/H2013120104/main/rainbow-fingerprint-dot-foil-ice-silk-fabric-main-4.webp",
        webp: "/images/products/H2013120104/main/rainbow-fingerprint-dot-foil-ice-silk-fabric-main-4.webp",
        alt: "Fingerprint dot foil knit fabric backing and reflective surface detail",
      },
      {
        src: "/images/products/H2013120104/main/rainbow-fingerprint-dot-foil-ice-silk-fabric-main-5.webp",
        webp: "/images/products/H2013120104/main/rainbow-fingerprint-dot-foil-ice-silk-fabric-main-5.webp",
        alt: "Ice-silk stretch knit fabric with rainbow fingerprint dot foil finish",
      },
    ],
    galleryMainPath: "/images/products/H2013120104/main/",
    galleryImages: ["rainbow-fingerprint-dot-foil-ice-silk-fabric-main-1.webp", "rainbow-fingerprint-dot-foil-ice-silk-fabric-main-2.webp", "rainbow-fingerprint-dot-foil-ice-silk-fabric-main-3.webp", "rainbow-fingerprint-dot-foil-ice-silk-fabric-main-4.webp", "rainbow-fingerprint-dot-foil-ice-silk-fabric-main-5.webp"],
    detailImagePath: "/images/products/H2013120104/detail/",
    video: null,
    shortIntro:
      "This rainbow fingerprint dot foil stretch knit weighs 150 GSM. The ice-silk base contains 98% polyester and 2% spandex with 4-way stretch. For a fitted dress, pin a dart to check where the dots meet. Custom colors are available on request.",
    fullDescription:
      "Rainbow fingerprint-dot foil on an ice-silk knit base for dresses, tops, formalwear and performance garments.",
    specs: {
      width: "57\"",
      weight: "150 GSM",
      baseMaterial: "98% Polyester 2% Spandex",
      thickness: "",
      moq: "200m",
      leadTime: "7-15 days",
    },
    specTable: [
      { label: "Product Type", value: "Rainbow Fingerprint Dot Foil Ice-Silk Knit Fabric" },
      { label: "Surface Effect", value: "Rainbow fingerprint-dot foil" },
      { label: "Base Fabric", value: "98% Polyester 2% Spandex" },
      { label: "Stretch", value: "4-Way Stretch" },
      { label: "Width", value: "57\"" },
      { label: "Weight", value: "150 GSM" },
      { label: "Color", value: "To be confirmed; custom colors on request" },
      { label: "MOQ", value: "200m" },
      { label: "Density", value: "To be confirmed" },
      { label: "Yarn Count", value: "30s" },
      { label: "Finishing", value: "Hot-stamping foil" },
      { label: "Pattern / Construction", value: "Hot-stamping foil" },
      { label: "Typical Applications", value: "Dresses, tops, formalwear, stage costumes, dancewear" },
    ],
    b2bTable: [
      { label: "MOQ", value: "200m" },
      { label: "Supply type", value: "Factory wholesale supply with OEM/ODM support" },
      { label: "Sample", value: "Custom sample; customization fee applies; preparation in 3-5 calendar days. Buyer covers international shipping." },
      { label: "Bulk Lead time", value: "7-15 days production" },
      { label: "Available Colors", value: "To be confirmed; custom colors on request" },
      { label: "OEM / ODM", value: "Custom colors and OEM/ODM support available" },
      { label: "Testing & Compliance", value: "To be confirmed according to buyer requirements" },
      { label: "Package type", value: "Roll packing with paper tube inside, plastic bag outside; can follow customer requirement" },
      { label: "Trade Terms", value: "To be confirmed in quotation" },
    ],
    applications: [
      "Dresses",
      "Tops",
      "Formalwear",
      "Stage Costumes",
      "Dancewear",
    ],
    inStock: false,
    stockStatus: "Made to Order",
    badge: "Custom colors on request",
    colorCount: 0,
    tags: ["rainbow-fingerprint-dot", "dot-foil", "ice-silk-knit", "stretch-knit", "dresses", "tops", "formalwear", "stage-costume", "dancewear"],
    availableColors: "To be confirmed; custom colors on request",
    sampleNote: "Custom sample; customization fee applies; preparation in 3-5 calendar days. Buyer covers international shipping.",
    customizationNote: "Custom colors and OEM/ODM support available",
    packaging: "Roll packing with paper tube inside, plastic bag outside; can follow customer requirement",
    tradeTerms: "To be confirmed in quotation",
    heroHighlights: [
      "Rainbow Fingerprint-Dot Foil",
      "Ice-Silk Knit Base",
      "4-Way Stretch",
      "57\" Width",
      "150 GSM Weight",
      "MOQ 200m",
    ],
    whyChooseHeading: "Key Features",
    whyChoose: [
      {
        title: "Fingerprint Dot Foil",
        desc: "The source data identifies a rainbow fingerprint-dot foil effect for a bright decorative garment surface.",
      },
      {
        title: "Ice-Silk Knit Direction",
        desc: "The product name and description position this fabric on an ice-silk knit base for apparel sampling.",
      },
      {
        title: "Stretch Construction",
        desc: "The source data confirms a 4-way stretch construction for fitted apparel and performance garments.",
      },
      {
        title: "Dress and Top Applications",
        desc: "The source data recommends dresses, tops, formalwear and performance garments.",
      },
      {
        title: "Confirmed Composition",
        desc: "The base material is confirmed as 98% polyester 2% spandex.",
      },
      {
        title: "Confirmed Production Details",
        desc: "The current specifications are 57-inch width, 150 GSM weight, 200m MOQ, 30s yarn count and hot-stamping foil finishing.",
      },
      {
        title: "Custom Color Support",
        desc: "Color availability is not confirmed in the source row, but custom colors can be reviewed on request.",
      },
      {
        title: "Factory Wholesale Support",
        desc: "Factory wholesale supply and OEM/ODM support are available for buyers and apparel manufacturers.",
      },
    ],
    valueStory: {
      title: "Why Choose This Rainbow Fingerprint Dot Foil Fabric?",
      body: "This product combines a rainbow fingerprint-dot foil surface with a 98% polyester 2% spandex, 4-way stretch knit base for dresses, tops, formalwear, stage costumes and dancewear. The confirmed 57-inch width, 150 GSM weight and 200m MOQ support production planning, while color availability and compliance details can be confirmed during sampling and quotation review.",
    },
    applicationsHeading: "Recommended Applications",
    buyerApplications: [
      {
        title: "Dresses",
        desc: "The rainbow fingerprint-dot foil surface can be sampled for decorative dress panels and bright occasionwear.",
      },
      {
        title: "Tops",
        desc: "The ice-silk knit direction supports lightweight top concepts once hand-feel and stretch are confirmed.",
      },
      {
        title: "Formalwear",
        desc: "The reflective foil effect can be reviewed for formalwear accents and special-event apparel.",
      },
      {
        title: "Stage Costumes",
        desc: "The rainbow foil surface offers a visible stage look for performance costume projects.",
      },
      {
        title: "Dancewear",
        desc: "The 4-way stretch base supports dancewear concepts, with sample review recommended for recovery and sewing performance.",
      },
    ],
    stockDevelopment: [
      {
        title: "Partial Source Data",
        desc: "Width, weight, MOQ, base material, stretch, yarn count and finishing are confirmed; color count, density and compliance details remain to be confirmed.",
      },
      {
        title: "Sample Review",
        desc: "Request a sample to review the fingerprint-dot foil effect, 4-way stretch recovery, hand-feel and sewing performance.",
      },
      {
        title: "Custom Development",
        desc: "Custom colors and OEM/ODM requirements can be reviewed for qualified wholesale projects.",
      },
    ],
    sampleCta: {
      title: "Need a Rainbow Fingerprint Dot Foil Fabric?",
      body: "Request a sample to review the rainbow fingerprint-dot foil effect, 4-way stretch recovery, hand-feel and sewing performance before production.",
      buttonLabel: "Request a Sample",
    },
    samplePrompt:
      "Request a sample to review the rainbow fingerprint-dot foil effect, 4-way stretch recovery, hand-feel and sewing performance before production.",
    faqList: [
      {
        question: "What is this rainbow fingerprint dot foil fabric used for?",
        answer:
          "The source data recommends dresses, tops, formalwear, stage costumes and dancewear.",
      },
      {
        question: "What is the MOQ?",
        answer:
          "The MOQ is 200m.",
      },
      {
        question: "How many colors are available?",
        answer:
          "Color availability is to be confirmed; custom colors can be reviewed on request.",
      },
      {
        question: "What fabric specifications still need confirmation?",
        answer:
          "Color count, density, testing and compliance details should be confirmed before bulk quotation. The source data confirms 57-inch width, 150 GSM weight, 98% polyester 2% spandex, 4-way stretch, 30s yarn count and hot-stamping foil finishing.",
      },
      {
        question: "Can I request a sample before bulk production?",
        answer:
          "Yes. A physical sample is recommended so you can confirm the fingerprint-dot foil surface, hand-feel, stretch and sewing performance.",
      },
    ],
    skuImages: [],
    detailImageAlts: {
      "rainbow-fingerprint-dot-foil-ice-silk-fabric-detail-1.webp": "Rainbow fingerprint dot foil stretch knit fabric detail for dresses and tops",
      "rainbow-fingerprint-dot-foil-ice-silk-fabric-detail-2.webp": "Close-up of fingerprint dot foil surface on ice-silk stretch knit fabric",
      "rainbow-fingerprint-dot-foil-ice-silk-fabric-detail-3.webp": "Rainbow foil dot texture for formalwear and stage costume sourcing",
      "rainbow-fingerprint-dot-foil-ice-silk-fabric-detail-4.webp": "Stretch knit fabric with rainbow fingerprint dot foil finish",
      "rainbow-fingerprint-dot-foil-ice-silk-fabric-detail-5.webp": "Reflective fingerprint dot foil surface for dancewear and apparel buyers",
      "rainbow-fingerprint-dot-foil-ice-silk-fabric-detail-6.webp": "Ice-silk knit fabric detail showing rainbow dot foil shine",
      "rainbow-fingerprint-dot-foil-ice-silk-fabric-detail-7.webp": "Rainbow fingerprint dot foil fabric texture for decorative garment panels",
      "rainbow-fingerprint-dot-foil-ice-silk-fabric-detail-8.webp": "Close-up of 4-way stretch knit fabric with rainbow fingerprint dot foil effect",
      "rainbow-fingerprint-dot-foil-ice-silk-fabric-detail-9.webp": "Rainbow fingerprint dot foil fabric detail for wholesale sourcing",
      "rainbow-fingerprint-dot-foil-ice-silk-fabric-detail-10.webp": "Reflective fingerprint dot foil stretch knit fabric for stage costume production",
      "rainbow-fingerprint-dot-foil-ice-silk-fabric-detail-11.webp": "Rainbow fingerprint dot foil surface detail on polyester spandex stretch knit fabric",
      "rainbow-fingerprint-dot-foil-ice-silk-fabric-detail-12.webp": "Fingerprint dot foil knit fabric detail for color and surface review",
      "rainbow-fingerprint-dot-foil-ice-silk-fabric-detail-13.webp": "Rainbow fingerprint dot foil stretch fabric texture for dresses, tops and dancewear",
      "rainbow-fingerprint-dot-foil-ice-silk-fabric-detail-14.webp": "Wholesale rainbow fingerprint dot foil fabric detail for US apparel buyers",
    },
    detailImages: [
      "rainbow-fingerprint-dot-foil-ice-silk-fabric-detail-1.webp",
      "rainbow-fingerprint-dot-foil-ice-silk-fabric-detail-2.webp",
      "rainbow-fingerprint-dot-foil-ice-silk-fabric-detail-3.webp",
      "rainbow-fingerprint-dot-foil-ice-silk-fabric-detail-4.webp",
      "rainbow-fingerprint-dot-foil-ice-silk-fabric-detail-5.webp",
      "rainbow-fingerprint-dot-foil-ice-silk-fabric-detail-6.webp",
      "rainbow-fingerprint-dot-foil-ice-silk-fabric-detail-7.webp",
      "rainbow-fingerprint-dot-foil-ice-silk-fabric-detail-8.webp",
      "rainbow-fingerprint-dot-foil-ice-silk-fabric-detail-9.webp",
      "rainbow-fingerprint-dot-foil-ice-silk-fabric-detail-10.webp",
      "rainbow-fingerprint-dot-foil-ice-silk-fabric-detail-11.webp",
      "rainbow-fingerprint-dot-foil-ice-silk-fabric-detail-12.webp",
      "rainbow-fingerprint-dot-foil-ice-silk-fabric-detail-13.webp",
      "rainbow-fingerprint-dot-foil-ice-silk-fabric-detail-14.webp",
    ],
  },
  {
    slug: "holographic-mermaid-scale-milk-silk-stretch-fabric",
    metaTitle: "Holographic Mermaid Scale Stretch Fabric | Nixia Fabric",
    metaDesc:
      "Holographic mermaid scale foil on high-stretch milk-silk for skirts, stage costumes and dancewear. Made to order, 200m MOQ. Samples available.",
    title: "Holographic Mermaid Scale Milk Silk 4-Way Stretch Fabric",
    sku: "H2013120105",
    mainImageUrl: "/images/products/H2013120105/main/holographic-mermaid-scale-milk-silk-stretch-fabric-main-1.webp",
    mainImageWebp: "/images/products/H2013120105/main/holographic-mermaid-scale-milk-silk-stretch-fabric-main-1.webp",
    mainImageAlt:
      "Holographic mermaid scale milk silk 4-way stretch fabric for dance costumes and mermaid skirts",
    imageList: [
      {
        src: "/images/products/H2013120105/main/holographic-mermaid-scale-milk-silk-stretch-fabric-main-1.webp",
        webp: "/images/products/H2013120105/main/holographic-mermaid-scale-milk-silk-stretch-fabric-main-1.webp",
        alt: "Holographic mermaid scale milk silk 4-way stretch fabric main view for dance costumes",
      },
      {
        src: "/images/products/H2013120105/main/holographic-mermaid-scale-milk-silk-stretch-fabric-main-2.webp",
        webp: "/images/products/H2013120105/main/holographic-mermaid-scale-milk-silk-stretch-fabric-main-2.webp",
        alt: "Pink holographic mermaid scale stretch fabric with reflective foil surface for dancewear",
      },
      {
        src: "/images/products/H2013120105/main/holographic-mermaid-scale-milk-silk-stretch-fabric-main-3.webp",
        webp: "/images/products/H2013120105/main/holographic-mermaid-scale-milk-silk-stretch-fabric-main-3.webp",
        alt: "Holographic mermaid scale stretch fabric color stack with 11 wholesale color options",
      },
      {
        src: "/images/products/H2013120105/main/holographic-mermaid-scale-milk-silk-stretch-fabric-main-4.webp",
        webp: "/images/products/H2013120105/main/holographic-mermaid-scale-milk-silk-stretch-fabric-main-4.webp",
        alt: "Close-up of holographic mermaid scale foil surface on stretch milk silk fabric",
      },
      {
        src: "/images/products/H2013120105/main/holographic-mermaid-scale-milk-silk-stretch-fabric-main-5.webp",
        webp: "/images/products/H2013120105/main/holographic-mermaid-scale-milk-silk-stretch-fabric-main-5.webp",
        alt: "Gold holographic mermaid scale milk silk stretch fabric for mermaid skirts and costumes",
      },
    ],
    galleryMainPath: "/images/products/H2013120105/main/",
    galleryImages: ["holographic-mermaid-scale-milk-silk-stretch-fabric-main-1.webp", "holographic-mermaid-scale-milk-silk-stretch-fabric-main-2.webp", "holographic-mermaid-scale-milk-silk-stretch-fabric-main-3.webp", "holographic-mermaid-scale-milk-silk-stretch-fabric-main-4.webp", "holographic-mermaid-scale-milk-silk-stretch-fabric-main-5.webp"],
    detailImagePath: "/images/products/H2013120105/detail/",
    video: null,
    shortIntro:
      "Choose from 11 colors of holographic fish scale spandex fabric for mermaid skirts and dance costumes. The 180 GSM milk-silk base contains 92% polyester and 8% spandex. When cutting mermaid costume fabric, match the rows of scales at the side seams.",
    fullDescription:
      "Holographic mermaid-scale foil on a high-stretch milk-silk base for mermaid skirts, stage costumes and dancewear.",
    specs: {
      width: "59\"",
      weight: "180 GSM",
      baseMaterial: "92% Polyester 8% Spandex",
      thickness: "",
      moq: "200m",
      leadTime: "7-15 days",
    },
    specTable: [
      { label: "Product Type", value: "Holographic Mermaid Scale Milk Silk 4-Way Stretch Fabric" },
      { label: "Surface Effect", value: "Holographic mermaid-scale foil" },
      { label: "Base Fabric", value: "92% Polyester 8% Spandex" },
      { label: "Stretch", value: "High stretch / 4-way stretch" },
      { label: "Width", value: "59\"" },
      { label: "Weight", value: "180 GSM" },
      { label: "Color", value: "11 colors available; custom colors on request" },
      { label: "MOQ", value: "200m" },
      { label: "Density", value: "86T" },
      { label: "Yarn Count", value: "To be confirmed" },
      { label: "Finishing", value: "Hot-stamping foil" },
      { label: "Pattern / Construction", value: "Hot-stamping foil mermaid-scale pattern" },
      { label: "Typical Applications", value: "Mermaid skirts, stage costumes, dancewear, performance outfits" },
    ],
    b2bTable: [
      { label: "MOQ", value: "200m" },
      { label: "Supply type", value: "Factory wholesale supply with OEM/ODM support" },
      { label: "Sample", value: "Custom sample; customization fee applies; preparation in 3-5 calendar days. Buyer covers international shipping." },
      { label: "Bulk Lead time", value: "7-15 days production" },
      { label: "Available Colors", value: "11 colors available; custom colors on request" },
      { label: "OEM / ODM", value: "Custom colors and OEM/ODM support available" },
      { label: "Testing & Compliance", value: "To be confirmed according to buyer requirements" },
      { label: "Package type", value: "Roll packing with paper tube inside, plastic bag outside; can follow customer requirement" },
      { label: "Trade Terms", value: "To be confirmed in quotation" },
    ],
    applications: [
      "Mermaid Skirts",
      "Stage Costumes",
      "Dancewear",
      "Performance Outfits",
    ],
    inStock: false,
    stockStatus: "Made to Order",
    badge: "11 colors",
    colorCount: 11,
    tags: ["holographic", "mermaid-scale", "milk-silk", "4-way-stretch", "high-stretch", "stage-costume", "dancewear", "performance-outfit", "mermaid-skirts"],
    availableColors: "11 colors available; custom colors on request",
    sampleNote: "Custom sample; customization fee applies; preparation in 3-5 calendar days. Buyer covers international shipping.",
    customizationNote: "Custom colors and OEM/ODM support available",
    packaging: "Roll packing with paper tube inside, plastic bag outside; can follow customer requirement",
    tradeTerms: "To be confirmed in quotation",
    heroHighlights: [
      "Holographic Mermaid Scale Foil",
      "Milk-Silk Stretch Base",
      "High Stretch / 4-Way Stretch",
      "59\" Width",
      "180 GSM Weight",
      "MOQ 200m",
    ],
    whyChooseHeading: "Key Features",
    whyChoose: [
      {
        title: "Mermaid-Scale Foil",
        desc: "The source data identifies a holographic mermaid-scale foil effect for bright costume and dancewear projects.",
      },
      {
        title: "High-Stretch Milk-Silk Base",
        desc: "The product uses a milk-silk stretch base with high elasticity for fitted stage garments.",
      },
      {
        title: "4-Way Stretch Direction",
        desc: "The source title and H1 position this fabric as a 4-way stretch option for movement-focused apparel.",
      },
      {
        title: "Confirmed B2B Specs",
        desc: "Width, weight, density, color policy and base material follow the source row; MOQ follows the current ordering policy.",
      },
      {
        title: "11 Color Options",
        desc: "The product data lists 11 available colors, with custom colors available on request.",
      },
      {
        title: "Factory Wholesale Support",
        desc: "Factory wholesale supply and OEM/ODM support are available for buyers and apparel manufacturers.",
      },
    ],
    valueStory: {
      title: "Why Choose This Holographic Mermaid Scale Fabric?",
      body: "This fabric combines a holographic mermaid-scale foil surface with a high-stretch milk-silk base, giving buyers a strong visual option for mermaid skirts, stage costumes, dancewear and performance outfits. The current product specifications are: 59\" width, 180 GSM weight, 200m MOQ, 11 colors, 86T density and 92% Polyester 8% Spandex composition.",
    },
    applicationsHeading: "Recommended Applications",
    buyerApplications: [
      {
        title: "Mermaid Skirts",
        desc: "The fish-scale holographic surface is suited to mermaid skirt concepts and fantasy costume styling.",
      },
      {
        title: "Stage Costumes",
        desc: "The reflective scale pattern creates strong stage visibility under performance lighting.",
      },
      {
        title: "Dancewear",
        desc: "High stretch supports movement-focused dancewear after sample review for recovery and sewing performance.",
      },
      {
        title: "Performance Outfits",
        desc: "The milk-silk stretch base and foil finish can be sampled for fitted performance garments.",
      },
    ],
    stockDevelopment: [
      {
        title: "11 Color Options",
        desc: "The product data lists 11 colors, with selected color availability confirmed before quotation.",
      },
      {
        title: "Sample Review",
        desc: "Request a sample to review the mermaid-scale foil effect, stretch, hand-feel and sewing behavior.",
      },
      {
        title: "Custom Development",
        desc: "Custom colors and OEM/ODM requirements can be reviewed for qualified wholesale projects.",
      },
    ],
    sampleCta: {
      title: "Need a Holographic Mermaid Scale Stretch Fabric?",
      body: "Request a sample to review the mermaid-scale foil effect, milk-silk stretch base, hand-feel and sewing performance before production.",
      buttonLabel: "Request a Sample",
    },
    samplePrompt:
      "Request a sample to review the mermaid-scale foil effect, milk-silk stretch base, hand-feel and sewing performance before production.",
    faqList: [
      {
        question: "What is this holographic mermaid scale fabric used for?",
        answer:
          "The source data recommends mermaid skirts, stage costumes, dancewear and performance outfits.",
      },
      {
        question: "What is the MOQ?",
        answer:
          "The confirmed MOQ is 200m.",
      },
      {
        question: "How many colors are available?",
        answer:
          "The product data lists 11 colors available, with custom colors on request.",
      },
      {
        question: "What is the base material?",
        answer:
          "The product data lists the base material as 92% polyester and 8% spandex.",
      },
      {
        question: "Can I request a sample before bulk production?",
        answer:
          "Yes. A physical sample is recommended so you can confirm the mermaid-scale foil surface, 4-way stretch, hand-feel and sewing performance.",
      },
    ],
    skuImages: [],
    applicationImageAlts: {
      "holographic-mermaid-scale-milk-silk-stretch-fabric-application-1.webp": "Holographic mermaid scale stretch fabric application for stage costumes and dancewear design",
    },
    detailImageContext:
      "The close-ups give a clearer look at the mermaid-scale shine, the smooth stretch base and how the colors shift under light.",
    detailImageAlts: {
      "holographic-mermaid-scale-milk-silk-stretch-fabric-detail-1.webp": "Close-up detail of holographic mermaid scale foil pattern on milk silk stretch fabric",
      "holographic-mermaid-scale-milk-silk-stretch-fabric-detail-2.webp": "Holographic mermaid scale fabric surface showing reflective fish-scale texture",
      "holographic-mermaid-scale-milk-silk-stretch-fabric-detail-3.webp": "Milk silk 4-way stretch fabric with holographic mermaid scale foil finish",
      "holographic-mermaid-scale-milk-silk-stretch-fabric-detail-4.webp": "Mermaid scale foil fabric detail for stage costumes and performance outfits",
      "holographic-mermaid-scale-milk-silk-stretch-fabric-detail-5.webp": "Holographic mermaid scale stretch fabric color and shine detail for dancewear buyers",
      "holographic-mermaid-scale-milk-silk-stretch-fabric-detail-6.webp": "Reflective mermaid scale foil surface on polyester spandex milk silk base",
      "holographic-mermaid-scale-milk-silk-stretch-fabric-detail-7.webp": "Holographic mermaid scale fabric close-up for color and shine review",
      "holographic-mermaid-scale-milk-silk-stretch-fabric-detail-8.webp": "Wholesale holographic mermaid scale stretch fabric detail for US costume buyers",
      "holographic-mermaid-scale-milk-silk-stretch-fabric-detail-9.webp": "4-way stretch mermaid scale foil fabric texture for costume manufacturing",
    },
    detailImages: [
      "holographic-mermaid-scale-milk-silk-stretch-fabric-detail-1.webp",
      "holographic-mermaid-scale-milk-silk-stretch-fabric-detail-2.webp",
      "holographic-mermaid-scale-milk-silk-stretch-fabric-detail-3.webp",
      "holographic-mermaid-scale-milk-silk-stretch-fabric-detail-4.webp",
      "holographic-mermaid-scale-milk-silk-stretch-fabric-detail-5.webp",
      "holographic-mermaid-scale-milk-silk-stretch-fabric-detail-6.webp",
      "holographic-mermaid-scale-milk-silk-stretch-fabric-detail-7.webp",
      "holographic-mermaid-scale-milk-silk-stretch-fabric-detail-8.webp",
      "holographic-mermaid-scale-milk-silk-stretch-fabric-detail-9.webp",
    ],
  },
  {
    slug: "full-print-hot-stamping-spandex-milk-silk",
    metaTitle: "Full-Print Foil Spandex Fabric | Nixia Fabric",
    metaDesc:
      "Full-print foil spandex milk-silk with 4-way stretch for stage costumes and dancewear. Ready stock, samples and 50m Stock / 200m Custom MOQ.",
    title: "Full-Print Metallic Foil 4-Way Stretch Fabric for Stage Costumes",
    sku: "H2013060101",
    legacySkus: ["P0002"],
    mainImageUrl: "/images/products/H2013060101/main/full-print-hot-stamping-spandex-milk-silk-main-1.webp",
    mainImageWebp: "/images/products/H2013060101/main/full-print-hot-stamping-spandex-milk-silk-main-1.webp",
    mainImageAlt:
      "Full-print metallic foil spandex milk-silk 4-way stretch fabric for dancewear",
    imageList: [
      {
        src: "/images/products/H2013060101/main/full-print-hot-stamping-spandex-milk-silk-main-1.webp",
        webp: "/images/products/H2013060101/main/full-print-hot-stamping-spandex-milk-silk-main-1.webp",
        alt: "Full-print metallic foil spandex milk-silk fabric main view for dancewear",
      },
      {
        src: "/images/products/H2013060101/main/full-print-hot-stamping-spandex-milk-silk-main-2.webp",
        webp: "/images/products/H2013060101/main/full-print-hot-stamping-spandex-milk-silk-main-2.webp",
        alt: "All-over metallic foil print stretch fabric drape for performance costume production",
      },
      {
        src: "/images/products/H2013060101/main/full-print-hot-stamping-spandex-milk-silk-main-3.webp",
        webp: "/images/products/H2013060101/main/full-print-hot-stamping-spandex-milk-silk-main-3.webp",
        alt: "Full-print metallic foil spandex fabric surface for stage apparel",
      },
      {
        src: "/images/products/H2013060101/main/full-print-hot-stamping-spandex-milk-silk-main-4.webp",
        webp: "/images/products/H2013060101/main/full-print-hot-stamping-spandex-milk-silk-main-4.webp",
        alt: "Milk-silk spandex 4-way stretch fabric with all-over printed foil finish",
      },
      {
        src: "/images/products/H2013060101/main/full-print-hot-stamping-spandex-milk-silk-main-5.webp",
        webp: "/images/products/H2013060101/main/full-print-hot-stamping-spandex-milk-silk-main-5.webp",
        alt: "Full-print metallic foil stretch fabric close-up for dancewear manufacturers",
      },
    ],
    galleryMainPath: "/images/products/H2013060101/main/",
    galleryImages: ["full-print-hot-stamping-spandex-milk-silk-main-1.webp", "full-print-hot-stamping-spandex-milk-silk-main-2.webp", "full-print-hot-stamping-spandex-milk-silk-main-3.webp", "full-print-hot-stamping-spandex-milk-silk-main-4.webp", "full-print-hot-stamping-spandex-milk-silk-main-5.webp"],
    detailImagePath: "/images/products/H2013060101/detail/",
    video: null,
    shortIntro:
      "Full-print foil spandex milk-silk fabric with 4-way stretch, available in 22 stock colors for dancewear, stage costumes, performance costumes and festival apparel.",
    directAnswer:
      "Nixia Fabric supplies H2013060101, a full-print foil milk-silk fabric for dancewear in 22 stock colors. Its 160 GSM, 59-inch base (95% polyester, 5% spandex) has 4-way stretch. MOQ is 50m in stock or 200m custom. Free stock swatches take 1–3 working days.",
    fullDescription:
      "Nixia Fabric brings you our full-print hot-stamping spandex milk-silk fabric — a stretchy base fabric finished with an all-over hot-stamping foil print. The milk-silk ground gives a soft, smooth hand-feel, while the foil surface delivers a bright metallic shine that holds up through wear.\n\nThe 4-way stretch construction recovers well after stretching, making it a practical choice for fitted dancewear, stage costumes and performance outfits.",
    specs: {
      width: "59\"",
      weight: "160 GSM",
      baseMaterial: "95% Polyester, 5% Spandex",
      thickness: "0.35‑0.4mm",
      moq: "50m Stock / 200m Custom",
      leadTime: "7-15 days",
    },
    specTable: [
      { label: "Product Type", value: "Full-print hot-stamping foil fabric" },
      { label: "Composition", value: "95% Polyester, 5% Spandex" },
      { label: "Base Fabric", value: "95% Polyester, 5% Spandex" },
      { label: "Weight", value: "160 GSM" },
      { label: "Stretch", value: "4-Way Stretch" },
      { label: "Surface Finish", value: "All-over hot-stamping foil print" },
      { label: "Hand-feel", value: "Soft, smooth, elastic recovery" },
      { label: "MOQ", value: "50m Stock / 200m Custom" },
      { label: "Stock Status", value: "In-stock, ready to ship" },
      { label: "Sampling", value: "Free standard stock swatch; preparation in 1-3 working days. Buyer covers international shipping." },
      { label: "Customization", value: "Custom patterns, colors, width & backing on bulk orders" },
    ],
    b2bTable: [
      { label: "MOQ", value: "50m Stock / 200m Custom" },
      { label: "Supply type", value: "In-stock available" },
      { label: "Sample", value: "Free standard stock swatch; preparation in 1-3 working days. Buyer covers international shipping." },
      { label: "Bulk Lead time", value: "7-15 days production" },
      { label: "Port", value: "Ningbo / Shanghai" },
      { label: "OEM / ODM", value: "Custom color, width, new fabric development & private label available" },
      { label: "Testing & Compliance", value: "SGS / REACH testing can be arranged according to buyer requirements" },
      { label: "Package type", value: "Roll packing with paper tube inside, plastic bag outside; can follow customer requirement" },
      { label: "Trade Terms", value: "FOB, CIF available, provide commercial invoice & packing list" },
    ],
    whyChooseHeading: "What Makes This Full-Print Foil Fabric Different?",
    whyChoose: [
      {
        title: "All-Over Foil Print",
        desc: "The foil effect is printed across the fabric rather than limited to a small motif, giving garment panels a continuous metallic appearance.",
      },
      {
        title: "Soft Milk-Silk Ground",
        desc: "The milk-silk spandex base is described as soft and smooth, making it suitable for fitted dancewear, stage costumes and performance outfits.",
      },
      {
        title: "4-Way Stretch With Recovery",
        desc: "The documented 4-way stretch construction recovers after stretching for movement-focused apparel development.",
      },
      {
        title: "Bright Metallic Shine",
        desc: "The foil surface provides a bright metallic finish designed to remain visually strong through wear.",
      },
      {
        title: "22 Stock Colors",
        desc: "The product data lists 22 stock colors, with custom print patterns and foil colors available for bulk development.",
      },
    ],
    applications: [
      "Swimwear",
      "Swim caps",
      "Dancewear",
      "Stage costumes",
      "Costume leggings",
      "Party slip dresses",
      "Performance costumes",
      "Festival & carnival costumes",
    ],
    inStock: true,
    stockStatus: "In-Stock",
    badge: "22 Stock Colors",
    colorCount: 22,
    tags: ["printed", "hot-stamping", "spandex", "dancewear", "stage-costume", "performance-wear", "party-wear"],
    availableColors: "22 stock colors, support custom color",
    sampleNote: "Free standard stock swatch; preparation in 1-3 working days. Buyer covers international shipping.",
    customizationNote: "Custom print patterns & custom foil colors",
    packaging: "Roll packing, export carton",
    tradeTerms: "FOB, CIF upon quotation",
    faqList: [
      {
        question: "Is this fabric chlorine-resistant or UV-protective?",
        answer: "Chlorine resistance and UV protection have not been verified for this fabric. If your swimwear requires specific performance standards, share them with us so testing requirements can be reviewed before ordering.",
      },
      {
        question: "How does the foil finish perform after stretching and washing?",
        answer: "We do not currently have verified test results for the foil finish after repeated stretching and washing. Please test a physical sample using your intended garment construction and care process before approving bulk production.",
      },
      {
        question: "Can I approve a sample before custom bulk production?",
        answer: "Yes. For custom orders, we provide a sample for your approval before proceeding with bulk production. Bulk production starts only after you have confirmed the sample.",
      },
      {
        question: "How is the price quoted?",
        answer: "Pricing is quoted according to quantity, color, customization requirements, destination and shipping method.",
      },
    ],
    skuImages: [],
    detailImageAlts: {
      "full-print-hot-stamping-spandex-milk-silk-detail-1.webp": "Full-print metallic foil spandex milk-silk fabric detail showing reflective surface",
      "full-print-hot-stamping-spandex-milk-silk-detail-2.webp": "Close-up of all-over metallic foil print on 4-way stretch milk-silk fabric",
      "full-print-hot-stamping-spandex-milk-silk-detail-3.webp": "Soft stretch spandex fabric with full-print foil finish for dancewear",
      "full-print-hot-stamping-spandex-milk-silk-detail-4.webp": "Reflective foil print fabric texture for stage costume production",
      "full-print-hot-stamping-spandex-milk-silk-detail-5.webp": "Full-print metallic foil spandex fabric detail for performance apparel sourcing",
      "full-print-hot-stamping-spandex-milk-silk-detail-6.webp": "Wholesale milk-silk spandex foil fabric detail for US fabric buyers",
    },
    detailImages: ["full-print-hot-stamping-spandex-milk-silk-detail-1.webp", "full-print-hot-stamping-spandex-milk-silk-detail-2.webp", "full-print-hot-stamping-spandex-milk-silk-detail-3.webp", "full-print-hot-stamping-spandex-milk-silk-detail-4.webp", "full-print-hot-stamping-spandex-milk-silk-detail-5.webp", "full-print-hot-stamping-spandex-milk-silk-detail-6.webp"],
  },
  {
    slug: "double-layer-pleated-foil-knit-fabric",
    metaTitle: "Pleated Foil Knit Fabric | Nixia Fabric",
    metaDesc:
      "Double-layer pleated foil knit for performance skirts, stage costumes and dancewear. Made to order, 200m MOQ. Samples and custom colors available.",
    title: "Double-Layer Pleated Foil Knit Fabric for Performance Skirts",
    sku: "H2013060104",
    mainImageUrl: "/images/products/H2013060104/main/double-layer-pleated-foil-knit-fabric-main-1.webp",
    mainImageWebp: "/images/products/H2013060104/main/double-layer-pleated-foil-knit-fabric-main-1.webp",
    mainImageAlt:
      "Double-layer pleated foil knit fabric with vertical texture for performance skirts",
    imageList: [
      {
        src: "/images/products/H2013060104/main/double-layer-pleated-foil-knit-fabric-main-1.webp",
        webp: "/images/products/H2013060104/main/double-layer-pleated-foil-knit-fabric-main-1.webp",
        alt: "Double-layer pleated foil knit fabric main view for performance skirts",
      },
      {
        src: "/images/products/H2013060104/main/double-layer-pleated-foil-knit-fabric-main-2.webp",
        webp: "/images/products/H2013060104/main/double-layer-pleated-foil-knit-fabric-main-2.webp",
        alt: "Pleated foil knit fabric surface with vertical metallic texture",
      },
      {
        src: "/images/products/H2013060104/main/double-layer-pleated-foil-knit-fabric-main-3.webp",
        webp: "/images/products/H2013060104/main/double-layer-pleated-foil-knit-fabric-main-3.webp",
        alt: "Double-layer foil knit fabric showing pleated texture and structured shine",
      },
      {
        src: "/images/products/H2013060104/main/double-layer-pleated-foil-knit-fabric-main-4.webp",
        webp: "/images/products/H2013060104/main/double-layer-pleated-foil-knit-fabric-main-4.webp",
        alt: "Pleated foil knit fabric for stage costume and dress production",
      },
      {
        src: "/images/products/H2013060104/main/double-layer-pleated-foil-knit-fabric-main-5.webp",
        webp: "/images/products/H2013060104/main/double-layer-pleated-foil-knit-fabric-main-5.webp",
        alt: "Vertical pleated foil knit fabric detail for apparel manufacturers",
      },
    ],
    galleryMainPath: "/images/products/H2013060104/main/",
    galleryImages: ["double-layer-pleated-foil-knit-fabric-main-1.webp", "double-layer-pleated-foil-knit-fabric-main-2.webp", "double-layer-pleated-foil-knit-fabric-main-3.webp", "double-layer-pleated-foil-knit-fabric-main-4.webp", "double-layer-pleated-foil-knit-fabric-main-5.webp"],
    detailImagePath: "/images/products/H2013060104/detail/",
    video: null,
    shortIntro:
      "This 200 GSM double-layer pleated foil knit has a polyester-spandex base with slight stretch. For a performance skirt, hang a swatch from the waistband to see how the vertical pleats open at the hem.",
    fullDescription:
      "Double-layer pleated knit fabric with vertical texture and foil finish for performance skirts, stage costumes, dresses and dancewear.",
    specs: {
      width: "58\"",
      weight: "200 GSM",
      baseMaterial: "95% Polyester 5% Spandex",
      thickness: "",
      moq: "200m",
      leadTime: "7-15 days",
    },
    specTable: [
      { label: "Product Type", value: "Double-Layer Pleated Foil Knit Fabric" },
      { label: "Surface Effect", value: "Foil finish with vertical pleated texture" },
      { label: "Base Fabric", value: "95% Polyester 5% Spandex knit fabric" },
      { label: "Stretch", value: "Slight stretch" },
      { label: "Width", value: "58\"" },
      { label: "Weight", value: "200 GSM" },
      { label: "Color", value: "18 colors available; custom colors on request" },
      { label: "MOQ", value: "200m" },
      { label: "Density", value: "To be confirmed" },
      { label: "Yarn Count", value: "90S" },
      { label: "Finishing", value: "Hot-stamping foil" },
      { label: "Pattern / Construction", value: "Double-layer pleated knit fabric" },
      { label: "Typical Applications", value: "Performance skirts, stage costumes, dresses, formalwear, dancewear" },
    ],
    b2bTable: [
      { label: "MOQ", value: "200m" },
      { label: "Supply type", value: "18 colors available; stock status confirmed by quotation" },
      { label: "Sample", value: "Custom sample; customization fee applies; preparation in 3-5 calendar days. Buyer covers international shipping." },
      { label: "Bulk Lead time", value: "7-15 days production" },
      { label: "Port", value: "Ningbo / Shanghai" },
      { label: "OEM / ODM", value: "Custom colors and OEM/ODM development available" },
      { label: "Testing & Compliance", value: "To be confirmed according to buyer requirements" },
      { label: "Package type", value: "Roll packing; export packing available upon quotation" },
      { label: "Trade Terms", value: "FOB, CIF upon quotation" },
    ],
    applications: [
      "Performance Skirts",
      "Stage Costumes",
      "Dresses",
      "Formalwear",
      "Dancewear",
    ],
    inStock: false,
    stockStatus: "Made to Order",
    badge: "18 colors",
    colorCount: 18,
    tags: ["pleated-foil", "foil", "knit", "stage-costume", "performance-skirts", "dancewear", "formalwear"],
    availableColors: "18 colors available; custom colors on request",
    sampleNote: "Custom sample; customization fee applies; preparation in 3-5 calendar days. Buyer covers international shipping.",
    customizationNote: "Custom colors and OEM/ODM development available",
    packaging: "Roll packing; export packing available upon quotation",
    tradeTerms: "FOB, CIF upon quotation",
    heroHighlights: [
      "Double-Layer Pleated Knit",
      "Foil Finish",
      "Slight Stretch",
      "58\" Width",
      "200 GSM Weight",
      "MOQ 200m",
    ],
    whyChooseHeading: "Key Features",
    whyChoose: [
      {
        title: "Double-Layer Pleated Structure",
        desc: "Vertical pleated texture creates stronger dimension for skirts, dresses and costume panels.",
      },
      {
        title: "Foil Surface Effect",
        desc: "A reflective foil finish adds visual impact for stage costumes and formalwear details.",
      },
      {
        title: "Knit Fabric Base",
        desc: "The polyester-spandex knit base gives the fabric slight stretch for apparel applications.",
      },
      {
        title: "200 GSM Weight",
        desc: "A heavier 200 GSM construction supports structured performance skirts and dress panels.",
      },
      {
        title: "18 Color Options",
        desc: "18 available colors support stage, costume, formalwear and dancewear development.",
      },
      {
        title: "Custom Development Support",
        desc: "Custom colors can be discussed for qualified wholesale and apparel manufacturing projects.",
      },
    ],
    valueStory: {
      title: "Why Choose This Pleated Foil Knit Fabric?",
      body: "This double-layer pleated foil knit fabric gives performance apparel buyers a more dimensional surface than flat foil fabrics. The vertical texture, 200 GSM weight and slight stretch make it useful for performance skirts, stage costumes, dresses and dancewear.",
    },
    applicationsHeading: "Recommended Applications",
    buyerApplications: [
      {
        title: "Performance Skirts",
        desc: "Vertical pleats and foil shine create stronger movement and stage visibility.",
      },
      {
        title: "Stage Costumes",
        desc: "Reflective foil surface helps costume panels stand out under lighting.",
      },
      {
        title: "Dresses & Formalwear",
        desc: "Pleated texture and heavier weight support decorative dress and formalwear panels.",
      },
      {
        title: "Dancewear",
        desc: "Slight stretch supports movement-focused garment details and accents.",
      },
    ],
    stockDevelopment: [
      {
        title: "18 Color Options",
        desc: "18 colors are available, with selected colors confirmed before quotation.",
      },
      {
        title: "Custom Color Development",
        desc: "Custom colors can be discussed for project-based OEM/ODM requirements.",
      },
    ],
    sampleCta: {
      title: "Need a Pleated Foil Knit Fabric?",
      body: "Request a sample to review the pleated texture, foil surface and weight before production.",
      buttonLabel: "Request a Sample",
    },
    samplePrompt:
      "Request a sample to review the pleated texture, foil surface and weight before production.",
    faqList: [
      {
        question: "What is the MOQ for this fabric?",
        answer:
          "The confirmed MOQ is 200m.",
      },
      {
        question: "What is the fabric width and weight?",
        answer:
          "The fabric width is 58\" and the weight is 200 GSM.",
      },
      {
        question: "Does this fabric stretch?",
        answer:
          "The source data describes this fabric as slight stretch.",
      },
      {
        question: "What applications is this fabric suitable for?",
        answer:
          "Recommended applications include performance skirts, stage costumes, dresses, formalwear and dancewear.",
      },
      {
        question: "Can the color be customized?",
        answer:
          "18 colors are available, and custom colors can be discussed for qualified wholesale projects.",
      },
    ],
    skuImages: [],
    detailImageAlts: {
      "double-layer-pleated-foil-knit-fabric-detail-1.webp": "Double-layer pleated foil knit fabric detail showing vertical texture",
      "double-layer-pleated-foil-knit-fabric-detail-2.webp": "Close-up of pleated foil surface for performance skirt sourcing",
      "double-layer-pleated-foil-knit-fabric-detail-3.webp": "Reflective pleated knit fabric texture for stage costume production",
      "double-layer-pleated-foil-knit-fabric-detail-4.webp": "Double-layer foil knit fabric detail for dresses and dancewear",
      "double-layer-pleated-foil-knit-fabric-detail-5.webp": "Pleated foil fabric close-up showing dimensional vertical lines",
      "double-layer-pleated-foil-knit-fabric-detail-6.webp": "Polyester spandex knit fabric with foil pleated finish",
      "double-layer-pleated-foil-knit-fabric-detail-7.webp": "Pleated foil knit fabric detail for formalwear and costume panels",
      "double-layer-pleated-foil-knit-fabric-detail-8.webp": "Reflective vertical pleats on foil knit fabric for stagewear buyers",
      "double-layer-pleated-foil-knit-fabric-detail-9.webp": "Double-layer pleated foil fabric texture for apparel development",
      "double-layer-pleated-foil-knit-fabric-detail-10.webp": "Pleated foil knit fabric close-up for color and surface review",
      "double-layer-pleated-foil-knit-fabric-detail-11.webp": "Wholesale pleated foil knit fabric detail for fabric sourcing",
      "double-layer-pleated-foil-knit-fabric-detail-12.webp": "Structured pleated foil fabric detail for performance skirts",
    },
    detailImages: [
      "double-layer-pleated-foil-knit-fabric-detail-1.webp",
      "double-layer-pleated-foil-knit-fabric-detail-2.webp",
      "double-layer-pleated-foil-knit-fabric-detail-3.webp",
      "double-layer-pleated-foil-knit-fabric-detail-4.webp",
      "double-layer-pleated-foil-knit-fabric-detail-5.webp",
      "double-layer-pleated-foil-knit-fabric-detail-6.webp",
      "double-layer-pleated-foil-knit-fabric-detail-7.webp",
      "double-layer-pleated-foil-knit-fabric-detail-8.webp",
      "double-layer-pleated-foil-knit-fabric-detail-9.webp",
      "double-layer-pleated-foil-knit-fabric-detail-10.webp",
      "double-layer-pleated-foil-knit-fabric-detail-11.webp",
      "double-layer-pleated-foil-knit-fabric-detail-12.webp",
    ],
  },
  {
    slug: "shiny-foil-4-way-stretch-knit-fabric",
    metaTitle: "Shiny Foil 4-Way Stretch Knit Fabric | Nixia Fabric",
    metaDesc:
      "Wholesale shiny foil 4-way stretch knit for stage and party wear. 100% polyester, 57 in, 150 GSM, 30 colors. Request swatches for lining and fit checks.",
    title: "Shiny Foil 4-Way Stretch Knit Fabric for Performance & Party Wear",
    sku: "H2013060105",
    wholesaleEstimateUsdPerMeter: { low: 2.50, high: 4.50 },
    mainImageUrl: "/images/products/H2013060105/main/shiny-foil-4-way-stretch-knit-fabric-main-1.webp",
    mainImageWebp: "/images/products/H2013060105/main/shiny-foil-4-way-stretch-knit-fabric-main-1.webp",
    mainImageAlt:
      "Mint green shiny foil 4-way stretch knit fabric with a matching dress example",
    imageList: [
      {
        src: "/images/products/H2013060105/main/shiny-foil-4-way-stretch-knit-fabric-main-1.webp",
        webp: "/images/products/H2013060105/main/shiny-foil-4-way-stretch-knit-fabric-main-1.webp",
        alt: "Mint green shiny foil 4-way stretch knit fabric gathered beside a matching dress",
      },
      {
        src: "/images/products/H2013060105/main/shiny-foil-4-way-stretch-knit-fabric-main-2.webp",
        webp: "/images/products/H2013060105/main/shiny-foil-4-way-stretch-knit-fabric-main-2.webp",
        alt: "Pink shiny foil stretch knit with bright reflections on the folds",
      },
      {
        src: "/images/products/H2013060105/main/shiny-foil-4-way-stretch-knit-fabric-main-3.webp",
        webp: "/images/products/H2013060105/main/shiny-foil-4-way-stretch-knit-fabric-main-3.webp",
        alt: "Mint green shiny foil knit twisted into a spiral",
      },
      {
        src: "/images/products/H2013060105/main/shiny-foil-4-way-stretch-knit-fabric-main-4.webp",
        webp: "/images/products/H2013060105/main/shiny-foil-4-way-stretch-knit-fabric-main-4.webp",
        alt: "Folded burgundy shiny foil knit showing the face and reverse",
      },
      {
        src: "/images/products/H2013060105/main/shiny-foil-4-way-stretch-knit-fabric-main-5.webp",
        webp: "/images/products/H2013060105/main/shiny-foil-4-way-stretch-knit-fabric-main-5.webp",
        alt: "Pale gold shiny foil knit swatch with the white backing turned up",
      },
    ],
    galleryMainPath: "/images/products/H2013060105/main/",
    galleryImages: ["shiny-foil-4-way-stretch-knit-fabric-main-1.webp", "shiny-foil-4-way-stretch-knit-fabric-main-2.webp", "shiny-foil-4-way-stretch-knit-fabric-main-3.webp", "shiny-foil-4-way-stretch-knit-fabric-main-4.webp", "shiny-foil-4-way-stretch-knit-fabric-main-5.webp"],
    detailImagePath: "/images/products/H2013060105/detail/",
    video: null,
    shortIntro:
      "This shiny 4-way stretch knit fabric is 100% polyester and weighs 150 GSM. Choose from 30 colors for stage bodysuits, dancewear and party dresses. Check a sewn panel over your lining under backlighting.",
    fullDescription:
      "This 150 GSM polyester knit has a reflective foil face and 4-way stretch. Check a sewn panel at the intended fit to see how the lining and seams appear through the fabric under backlighting.",
    specs: {
      width: "57\"",
      weight: "150 GSM",
      baseMaterial: "100% Polyester",
      thickness: "",
      moq: "50m Stock / 200m Custom",
      leadTime: "7-15 days",
    },
    specTable: [
      { label: "Product Type", value: "Foil Stretch Knit Fabric" },
      { label: "Surface Effect", value: "Shiny Foil Finish" },
      { label: "Base Fabric", value: "100% Polyester" },
      { label: "Stretch", value: "4-Way Stretch" },
      { label: "Width", value: "57\"" },
      { label: "Weight", value: "150 GSM" },
      { label: "Color", value: "30 colors available; custom colors on request" },
      { label: "MOQ", value: "50m Stock / 200m Custom" },
      { label: "Yarn Count", value: "90S" },
      { label: "Finishing", value: "Hot-stamping foil" },
      { label: "Supply Type", value: "Ready Stock & Custom Development" },
      { label: "Typical Applications", value: "Stage costumes, dancewear, performance wear, concert outfits, party wear, festival costumes, performance bodysuits" },
    ],
    b2bTable: [
      { label: "MOQ", value: "50m Stock / 200m Custom" },
      { label: "Supply type", value: "Ready stock available; custom development available" },
      { label: "Sample", value: stockAndCustomSampleNote },
      { label: "Bulk Lead time", value: "7-15 days production" },
      { label: "Port", value: "Ningbo / Shanghai" },
      { label: "OEM / ODM", value: "Custom foil fabric development based on customer sample or requirements" },
      { label: "Testing & Compliance", value: "SGS / REACH testing can be arranged according to buyer requirements" },
      { label: "Package type", value: "Roll packing with paper tube inside, plastic bag outside; can follow customer requirement" },
      { label: "Trade Terms", value: "FOB, CIF available, provide commercial invoice & packing list" },
    ],
    applications: [
      "Stage Costumes",
      "Dancewear",
      "Performance Wear",
      "Concert Outfits",
      "Party Wear",
      "Festival Costumes",
      "Performance Bodysuits",
    ],
    inStock: true,
    stockStatus: "In-Stock",
    badge: "30 colors",
    colorCount: 30,
    tags: ["foil", "hot-stamping", "polyester", "knit", "stage-costume", "dancewear", "performance-wear", "party-wear"],
    availableColors: "30 colors available; custom colors on request",
    sampleNote: stockAndCustomSampleNote,
    customizationNote: "Send a color reference or fabric swatch for a custom foil review.",
    packaging: "Roll packing, export carton",
    tradeTerms: "FOB, CIF upon quotation",
    heroHighlights: [
      "100% Polyester",
      "4-Way Stretch",
      "57\" Width",
      "150 GSM Weight",
      "30 Colors",
      "In-Stock",
    ],
    whyChooseHeading: "Key Features",
    whyChoose: [
      {
        title: "Shiny Foil Surface",
        desc: "Creates a bright and reflective visual effect.",
      },
      {
        title: "4-Way Stretch",
        desc: "Flexible stretch suitable for movement-focused garments.",
      },
      {
        title: "Designed for Performance",
        desc: "Ideal for costumes and apparel designed to stand out under lighting.",
      },
      {
        title: "Suitable for Fitted Designs",
        desc: "Works well for bodysuits and other close-fitting costume styles.",
      },
      {
        title: "Strong Visual Impact",
        desc: "The foil finish adds a bold and eye-catching appearance to garments.",
      },
      {
        title: "Lining and Coverage",
        desc: "Stretch a swatch over the intended lining and check whether the seam allowance shows through under backlighting.",
      },
    ],
    valueStory: {
      title: "Why Choose This Foil Stretch Fabric?",
      body: "A close-fitting bodysuit and a loose party dress put different amounts of tension on the knit. Pin the same color over a fitted panel and let a second piece hang in folds. Compare the reflections before choosing a color for both styles.",
    },
    applicationsHeading: "Recommended Applications",
    buyerApplications: [
      {
        title: "Stage Costumes",
        desc: "Reflective foil surface helps costumes read clearly under stage lighting.",
      },
      {
        title: "Dancewear",
        desc: "4-way stretch supports fitted garments and movement-focused designs.",
      },
      {
        title: "Performance Wear",
        desc: "A strong shine effect for apparel that needs visual impact.",
      },
      {
        title: "Concert Outfits",
        desc: "Bold foil finish for statement looks under event lighting.",
      },
      {
        title: "Party Wear",
        desc: "Eye-catching surface effect for festive apparel collections.",
      },
      {
        title: "Festival Costumes",
        desc: "Bright reflective appearance for expressive costume production.",
      },
      {
        title: "Performance Bodysuits",
        desc: "Stretch knit base works well for close-fitting costume styles.",
      },
    ],
    stockDevelopment: [
      {
        title: "Check your chosen color",
        desc: "Select from 30 colors and send your preferred shade and meterage so we can check stock before quoting.",
      },
      {
        title: "Match a custom finish",
        desc: "Send a physical reference and indicate which side faces out. We review the base, foil effect and color before confirming the custom MOQ.",
      },
    ],
    sampleCta: {
      title: "Check the shine against your lining",
      body: "Request your preferred color of H2013060105. Sew it over the planned lining and check coverage as the garment stretches.",
      buttonLabel: "Request a Shiny Foil Swatch",
    },
    samplePrompt:
      "Request a sample to check the stretch, surface effect and appearance before production.",
    faqList: [
      {
        question: "Is this fabric suitable for stage costumes?",
        answer:
          "Yes. The shiny foil surface creates a strong visual effect under stage and event lighting, while the 4-way stretch makes it suitable for movement-focused garments.",
      },
      {
        question: "Does this polyester knit have 4-way stretch?",
        answer:
          "Yes. H2013060105 is a 100% polyester knit with 4-way stretch. Check recovery on a sewn sample at the tension your pattern requires.",
      },
      stockAndCustomSampleFaq,
      fabricTestingFaq,
      {
        question: "Do you offer custom development?",
        answer:
          "Send a color reference or a sample of the finish you want. The custom MOQ starts at 200m and depends on the base, foil effect, color and design.",
      },
    ],
    skuImages: [],
    applicationImageAlts: {
      "shiny-foil-4-way-stretch-knit-fabric-application-1.webp": "Shiny foil stretch knit dress examples in pale gold, pink and silver",
    },
    detailImageAlts: {
      "shiny-foil-4-way-stretch-knit-fabric-detail-1.webp": "Pink shiny foil stretch knit swatches with zigzag edges",
      "shiny-foil-4-way-stretch-knit-fabric-detail-2.webp": "Six shiny foil knit color examples in red, gold, rose, green, blue and silver",
      "shiny-foil-4-way-stretch-knit-fabric-detail-3.webp": "Folded shiny foil knit swatches in pink, gold, silver and green",
      "shiny-foil-4-way-stretch-knit-fabric-detail-4.webp": "Mint green shiny foil knit gathered into loose folds",
      "shiny-foil-4-way-stretch-knit-fabric-detail-5.webp": "Mint green shiny foil stretch knit twisted tightly at the center",
      "shiny-foil-4-way-stretch-knit-fabric-detail-6.webp": "Deep blue shiny foil knit with radial folds",
      "shiny-foil-4-way-stretch-knit-fabric-detail-7.webp": "Emerald green shiny foil stretch knit gathered in a spiral",
      "shiny-foil-4-way-stretch-knit-fabric-detail-8.webp": "Turquoise shiny foil knit showing bright and dark folds",
      "shiny-foil-4-way-stretch-knit-fabric-detail-9.webp": "Black shiny foil knit with silver highlights along the folds",
      "shiny-foil-4-way-stretch-knit-fabric-detail-10.webp": "Purple shiny foil stretch knit with narrow, bright reflections",
      "shiny-foil-4-way-stretch-knit-fabric-detail-11.webp": "Overlapping pink shiny foil knit swatches with cut edges",
      "shiny-foil-4-way-stretch-knit-fabric-detail-12.webp": "Pale gold shiny foil knit folded back to show the reverse",
      "shiny-foil-4-way-stretch-knit-fabric-detail-13.webp": "Mint shiny foil knit swatch with its green reverse exposed",
      "shiny-foil-4-way-stretch-knit-fabric-detail-14.webp": "Shiny foil knit color comparison in champagne, silver, copper and gold",
    },
    detailImages: [
      "shiny-foil-4-way-stretch-knit-fabric-detail-1.webp",
      "shiny-foil-4-way-stretch-knit-fabric-detail-2.webp",
      "shiny-foil-4-way-stretch-knit-fabric-detail-3.webp",
      "shiny-foil-4-way-stretch-knit-fabric-detail-4.webp",
      "shiny-foil-4-way-stretch-knit-fabric-detail-5.webp",
      "shiny-foil-4-way-stretch-knit-fabric-detail-6.webp",
      "shiny-foil-4-way-stretch-knit-fabric-detail-7.webp",
      "shiny-foil-4-way-stretch-knit-fabric-detail-8.webp",
      "shiny-foil-4-way-stretch-knit-fabric-detail-9.webp",
      "shiny-foil-4-way-stretch-knit-fabric-detail-10.webp",
      "shiny-foil-4-way-stretch-knit-fabric-detail-11.webp",
      "shiny-foil-4-way-stretch-knit-fabric-detail-12.webp",
      "shiny-foil-4-way-stretch-knit-fabric-detail-13.webp",
      "shiny-foil-4-way-stretch-knit-fabric-detail-14.webp",
    ],
  },
  {
    slug: "dense-dot-foil-suede-look-fabric",
    metaTitle: "Dense Dot Foil Suede-Look Fabric | Nixia Fabric",
    metaDesc:
      "Dense dot foil suede-look fabric for stage props, backdrops and event decoration. Ready stock, samples and 50m Stock / 200m Custom MOQ. Custom colors available.",
    title: "Dense Dot Foil Suede-Look Fabric for Stage Props & Backdrops",
    sku: "H2013060106",
    mainImageUrl: "/images/products/H2013060106/main/dense-dot-foil-suede-look-fabric-main-1.webp",
    mainImageWebp: "/images/products/H2013060106/main/dense-dot-foil-suede-look-fabric-main-1.webp",
    mainImageAlt:
      "Dense dot foil suede-look fabric for stage props and event backdrops",
    imageList: [
      {
        src: "/images/products/H2013060106/main/dense-dot-foil-suede-look-fabric-main-1.webp",
        webp: "/images/products/H2013060106/main/dense-dot-foil-suede-look-fabric-main-1.webp",
        alt: "Dense dot foil suede-look fabric main view for stage props and backdrops",
      },
      {
        src: "/images/products/H2013060106/main/dense-dot-foil-suede-look-fabric-main-2.webp",
        webp: "/images/products/H2013060106/main/dense-dot-foil-suede-look-fabric-main-2.webp",
        alt: "Dense dot foil suede-look fabric color and small-dot reflective surface detail",
      },
      {
        src: "/images/products/H2013060106/main/dense-dot-foil-suede-look-fabric-main-3.webp",
        webp: "/images/products/H2013060106/main/dense-dot-foil-suede-look-fabric-main-3.webp",
        alt: "Bright dense dot foil suede-look fabric for event decoration",
      },
      {
        src: "/images/products/H2013060106/main/dense-dot-foil-suede-look-fabric-main-4.webp",
        webp: "/images/products/H2013060106/main/dense-dot-foil-suede-look-fabric-main-4.webp",
        alt: "Dense dot foil suede-look fabric color assortment for display projects",
      },
      {
        src: "/images/products/H2013060106/main/dense-dot-foil-suede-look-fabric-main-5.webp",
        webp: "/images/products/H2013060106/main/dense-dot-foil-suede-look-fabric-main-5.webp",
        alt: "Dense dot foil suede-look fabric for stage costume and backdrop sourcing",
      },
    ],
    galleryMainPath: "/images/products/H2013060106/main/",
    galleryImages: ["dense-dot-foil-suede-look-fabric-main-1.webp", "dense-dot-foil-suede-look-fabric-main-2.webp", "dense-dot-foil-suede-look-fabric-main-3.webp", "dense-dot-foil-suede-look-fabric-main-4.webp", "dense-dot-foil-suede-look-fabric-main-5.webp"],
    detailImagePath: "/images/products/H2013060106/detail/",
    video: null,
    shortIntro:
      "Fine foil dots catch the light on this 130 GSM suede-look fabric with slight stretch. Choose from 16 colors for stage costumes, props and backdrops. Compare folded and flat swatches from the back of the venue.",
    fullDescription:
      "Soft suede-like base paired with a dense small-dot foil finish for an elevated visual effect. Wrinkle-resistant and more flexible than full-area hot stamping fabrics. Suitable for stage costumes, performance props, backdrops and event decoration.",
    specs: {
      width: "59\"",
      weight: "130 GSM",
      baseMaterial: "95% Polyester, 5% Spandex",
      thickness: "",
      moq: "50m Stock / 200m Custom",
      leadTime: "7-15 days",
    },
    specTable: [
      { label: "Product Type", value: "Dense Dot Foil Suede-Look Fabric" },
      { label: "Base Material", value: "95% Polyester, 5% Spandex" },
      { label: "Width", value: "59\"" },
      { label: "Weight", value: "130 GSM" },
      { label: "Surface Effect", value: "Dense small-dot foil with laser foil effect" },
      { label: "Stretch", value: "Slight stretch" },
      { label: "Color", value: "16 colors available; custom colors on request" },
      { label: "MOQ", value: "50m Stock / 200m Custom" },
      { label: "Density", value: "210T" },
      { label: "Yarn Count", value: "75D*75DD" },
      { label: "Finishing", value: "Foil" },
      { label: "Pattern / Construction", value: "Foil embossing" },
      { label: "Typical Applications", value: "Stage costumes, performance props, backdrops, event decoration" },
    ],
    b2bTable: [
      { label: "MOQ", value: "50m Stock / 200m Custom" },
      { label: "Supply type", value: "In-stock availability; custom development available" },
      { label: "Sample", value: "Free standard stock swatch; preparation in 1-3 working days. Buyer covers international shipping." },
      { label: "Bulk Lead time", value: "7-15 days production" },
      { label: "Port", value: "Ningbo / Shanghai" },
      { label: "OEM / ODM", value: "Custom color and fabric development based on customer requirements" },
      { label: "Testing & Compliance", value: "To be confirmed according to buyer requirements" },
      { label: "Package type", value: "Roll packing; export packing available upon quotation" },
      { label: "Trade Terms", value: "FOB, CIF upon quotation" },
    ],
    applications: [
      "Stage Costumes",
      "Performance Props",
      "Backdrops",
      "Event Decoration",
    ],
    inStock: true,
    stockStatus: "In-Stock",
    availability: "In-Stock",
    customProjectMoq: "MOQ 200m",
    badge: "16 colors",
    colorCount: 16,
    tags: ["foil", "suede-look", "embossed", "stage-costume", "performance-props", "backdrops", "event-decoration"],
    availableColors: "16 colors available; custom colors on request",
    sampleNote: "Free standard stock swatch; preparation in 1-3 working days. Buyer covers international shipping.",
    customizationNote: "Custom color and fabric development based on customer requirements",
    packaging: "Roll packing; export packing available upon quotation",
    tradeTerms: "FOB, CIF upon quotation",
    heroHighlights: [
      "Dense Dot Foil",
      "Suede-Look Base",
      "Laser Foil Effect",
      "59\" Width",
      "130 GSM Weight",
      "MOQ 50m Stock / 200m Custom",
    ],
    whyChooseHeading: "Key Features",
    whyChoose: [
      {
        title: "Dense Dot Foil",
        desc: "Small-dot foil finish designed to create a rich reflective surface effect.",
      },
      {
        title: "Suede-Look Base",
        desc: "Soft visual texture gives costumes, props and decorative panels a richer appearance.",
      },
      {
        title: "Foil Embossing",
        desc: "Embossed foil effect adds visible texture and shine to the fabric surface.",
      },
      {
        title: "Slight Stretch",
        desc: "Offers limited flexibility for selected costume and decorative applications.",
      },
      {
        title: "16 Color Options",
        desc: "Available colors support coordinated stage, event and display projects.",
      },
      {
        title: "Suitable for Visual Displays",
        desc: "The dense small-dot foil and laser foil effect creates strong visual impact under lighting.",
      },
    ],
    valueStory: {
      title: "Why Choose This Dense Dot Foil Fabric?",
      body: "This suede-look foil fabric combines a dense small-dot foil surface with embossed laser foil detail. It is designed for buyers who need a visually rich material for stage costumes, performance props, backdrops and event decoration.",
    },
    applicationsHeading: "Recommended Applications",
    buyerApplications: [
      {
        title: "Stage Costumes",
        desc: "Dense small-dot foil detail helps costumes stand out under stage lighting.",
      },
      {
        title: "Performance Props",
        desc: "The textured surface supports visual props and display elements for performances.",
      },
      {
        title: "Backdrops",
        desc: "Reflective foil detail adds depth to decorative stage and event backdrops.",
      },
      {
        title: "Event Decoration",
        desc: "Suitable for eye-catching decorative panels and themed event displays.",
      },
    ],
    stockDevelopment: [
      {
        title: "In-Stock Availability",
        desc: "This product is available in stock for faster sample review and order preparation.",
      },
      {
        title: "Custom Development Available",
        desc: "Custom color and fabric development can be discussed based on project requirements.",
      },
    ],
    sampleCta: {
      title: "Need a Textured Foil Fabric for Your Project?",
      body: "Request a sample to review the small-dot foil surface, foil embossing and slight stretch before production.",
      buttonLabel: "Request a Sample",
    },
    samplePrompt:
      "Request a sample to review the small-dot foil surface, foil embossing and slight stretch before production.",
    faqList: [
      {
        question: "Does the small-dot foil surface shed from the fabric?",
        answer:
          "This product is positioned as a dense dot foil suede-look fabric. Please request a sample to review the surface under your intended handling and application conditions.",
      },
      {
        question: "What is the stretch level?",
        answer:
          "The source data describes the fabric as having slight stretch.",
      },
      {
        question: "How many colors are available?",
        answer:
          "The source data lists 16 available colors, with custom colors available on request.",
      },
      {
        question: "What applications is this fabric suitable for?",
        answer:
          "Recommended applications include stage costumes, performance props, backdrops and event decoration.",
      },
    ],
    skuImages: [],
    detailImageAlts: {
      "dense-dot-foil-suede-look-fabric-detail-1.webp": "Dense dot foil suede-look fabric detail showing small-dot reflective surface",
      "dense-dot-foil-suede-look-fabric-detail-2.webp": "Close-up of suede-look base with dense foil dot finish",
      "dense-dot-foil-suede-look-fabric-detail-3.webp": "Dense dot foil fabric texture for stage prop and backdrop sourcing",
      "dense-dot-foil-suede-look-fabric-detail-4.webp": "Suede-look foil fabric detail for event decoration panels",
      "dense-dot-foil-suede-look-fabric-detail-5.webp": "Reflective small-dot foil surface for performance costume production",
      "dense-dot-foil-suede-look-fabric-detail-6.webp": "Dense dot foil suede-look fabric close-up for color review",
      "dense-dot-foil-suede-look-fabric-detail-7.webp": "Slight stretch suede-look fabric with embossed foil dot effect",
      "dense-dot-foil-suede-look-fabric-detail-8.webp": "Dense dot foil fabric detail for stage backdrop sourcing",
      "dense-dot-foil-suede-look-fabric-detail-9.webp": "Wholesale suede-look foil fabric texture for display projects",
      "dense-dot-foil-suede-look-fabric-detail-10.webp": "Small-dot laser foil surface on suede-look fabric base",
      "dense-dot-foil-suede-look-fabric-detail-11.webp": "Dense dot foil fabric close-up for props and event decoration",
      "dense-dot-foil-suede-look-fabric-detail-12.webp": "Wholesale dense dot foil suede-look fabric detail for event buyers",
    },
    detailImages: [
      "dense-dot-foil-suede-look-fabric-detail-1.webp",
      "dense-dot-foil-suede-look-fabric-detail-2.webp",
      "dense-dot-foil-suede-look-fabric-detail-3.webp",
      "dense-dot-foil-suede-look-fabric-detail-4.webp",
      "dense-dot-foil-suede-look-fabric-detail-5.webp",
      "dense-dot-foil-suede-look-fabric-detail-6.webp",
      "dense-dot-foil-suede-look-fabric-detail-7.webp",
      "dense-dot-foil-suede-look-fabric-detail-8.webp",
      "dense-dot-foil-suede-look-fabric-detail-9.webp",
      "dense-dot-foil-suede-look-fabric-detail-10.webp",
      "dense-dot-foil-suede-look-fabric-detail-11.webp",
      "dense-dot-foil-suede-look-fabric-detail-12.webp",
    ],
  },

  {
    slug: "iridescent-laser-hot-stamping-stretch-ice-silk",
    metaTitle: "Iridescent Laser Foil 4-Way Stretch Fabric | Nixia Fabric",
    metaDesc:
      "Wholesale iridescent laser foil 4-way stretch fabric for dancewear and stage costumes. 95% polyester, 5% spandex, 59 in, 160 GSM. Request a stock swatch.",
    title: "Iridescent Laser Foil 4-Way Stretch Fabric",
    sku: "H2013120107",
    mainImageUrl: "/images/products/H2013120107/main/iridescent-laser-hot-stamping-stretch-ice-silk-main-1.webp",
    mainImageWebp: "/images/products/H2013120107/main/iridescent-laser-hot-stamping-stretch-ice-silk-main-1.webp",
    mainImageAlt:
      "Pink iridescent laser foil 4-way stretch fabric draped in deep folds",
    imageList: [
      {
        src: "/images/products/H2013120107/main/iridescent-laser-hot-stamping-stretch-ice-silk-main-1.webp",
        webp: "/images/products/H2013120107/main/iridescent-laser-hot-stamping-stretch-ice-silk-main-1.webp",
        alt: "Pink iridescent laser foil 4-way stretch fabric draped in deep folds",
      },
      {
        src: "/images/products/H2013120107/main/iridescent-laser-hot-stamping-stretch-ice-silk-main-2.webp",
        webp: "/images/products/H2013120107/main/iridescent-laser-hot-stamping-stretch-ice-silk-main-2.webp",
        alt: "Pink iridescent laser foil stretch fabric twisted into a spiral",
      },
      {
        src: "/images/products/H2013120107/main/iridescent-laser-hot-stamping-stretch-ice-silk-main-3.webp",
        webp: "/images/products/H2013120107/main/iridescent-laser-hot-stamping-stretch-ice-silk-main-3.webp",
        alt: "Rainbow highlights across the folds of pink iridescent laser foil fabric",
      },
      {
        src: "/images/products/H2013120107/main/iridescent-laser-hot-stamping-stretch-ice-silk-main-4.webp",
        webp: "/images/products/H2013120107/main/iridescent-laser-hot-stamping-stretch-ice-silk-main-4.webp",
        alt: "Hands stretching the pink iridescent laser foil fabric across its folds",
      },
      {
        src: "/images/products/H2013120107/main/iridescent-laser-hot-stamping-stretch-ice-silk-main-5.webp",
        webp: "/images/products/H2013120107/main/iridescent-laser-hot-stamping-stretch-ice-silk-main-5.webp",
        alt: "Close-up of pale pink and lilac reflections on iridescent laser foil stretch fabric",
      },
    ],
    galleryMainPath: "/images/products/H2013120107/main/",
    galleryImages: ["iridescent-laser-hot-stamping-stretch-ice-silk-main-1.webp", "iridescent-laser-hot-stamping-stretch-ice-silk-main-2.webp", "iridescent-laser-hot-stamping-stretch-ice-silk-main-3.webp", "iridescent-laser-hot-stamping-stretch-ice-silk-main-4.webp", "iridescent-laser-hot-stamping-stretch-ice-silk-main-5.webp"],
    detailImagePath: "/images/products/H2013120107/detail/",
    video: {
      src: "/images/products/H2013120107/video/1.mp4",
      poster: "iridescent-laser-hot-stamping-stretch-ice-silk-main-1.webp",
    },
    shortIntro:
      "Iridescent laser foil shifts color as a fitted bodice turns under stage lights. The 160 GSM polyester-spandex base stretches in four directions.",
    directAnswer:
      "Nixia Fabric supplies H2013120107, an iridescent laser foil fabric for dancewear and stage costumes. Its 160 GSM, 59-inch base (95% polyester, 5% spandex) has 4-way stretch. MOQ is 50m in stock or 200m custom. Free stock swatches take 1–3 working days.",
    fullDescription:
      "On a fitted bodice, the highlight on this 160 GSM iridescent laser foil spandex moves as the dancer turns. The 4-way stretch base contains 95% polyester and 5% spandex. Try the standard color over a curved seam under show lights, then check how the panel recovers after stretching.",
    specs: {
      width: "59\"",
      weight: "160 GSM",
      baseMaterial: "95% Polyester 5% Spandex",
      thickness: "0.3‑0.35mm",
      moq: "50m Stock / 200m Custom",
      leadTime: "7-15 days",
    },
    specTable: [
      { label: "Product Type", value: "Iridescent Laser Foil 4-Way Stretch Fabric" },
      { label: "Composition", value: "95% Polyester 5% Spandex" },
      { label: "Surface Finish", value: "Iridescent laser foil" },
      { label: "Stretch", value: "4-Way Stretch" },
      { label: "Color", value: "1 standard color" },
      { label: "MOQ", value: "50m Stock / 200m Custom" },
      { label: "Stock Status", value: "In-Stock" },
      { label: "Sampling", value: stockAndCustomSampleNote },
      { label: "Customization", value: "Custom foil colors, width & backing on bulk orders" },
    ],
    b2bTable: [
      { label: "MOQ", value: "50m Stock / 200m Custom" },
      { label: "Supply type", value: "In-stock available" },
      { label: "Sample", value: stockAndCustomSampleNote },
      { label: "Bulk Lead time", value: "7-15 days production" },
      { label: "Port", value: "Ningbo / Shanghai" },
      { label: "OEM / ODM", value: "Custom foil colors, width and backing for bulk orders, subject to review" },
      { label: "Testing & Compliance", value: "SGS / REACH testing can be arranged according to buyer requirements" },
      { label: "Package type", value: "Roll packing with paper tube inside, plastic bag outside; can follow customer requirement" },
      { label: "Trade Terms", value: "FOB, CIF available, provide commercial invoice & packing list" },
    ],
    whyChooseHeading: "What Makes This Iridescent Laser Foil Fabric Different?",
    whyChoose: [
      {
        title: "Color-Shifting Laser Foil",
        desc: "Tilt the same swatch under a fixed light to see how its highlights change with the viewing angle.",
      },
      {
        title: "95% Polyester 5% Spandex Base",
        desc: "Use this blend as the reference when comparing the hand and drape of alternative bases.",
      },
      {
        title: "4-Way Stretch Construction",
        desc: "Check both the length and width of a sewn sample after repeated movement.",
      },
      {
        title: "Lightweight 160 GSM Build",
        desc: "The 160 GSM weight and 0.3–0.35 mm thickness give buyers a defined starting point for garment development and sampling.",
      },
      {
        title: "Custom Foil Development",
        desc: "For bulk orders, send your target foil color, width and backing requirements for review.",
      },
    ],
    applications: [
      "Stage costumes",
      "Performance wear",
      "Dancewear",
      "Party wear",
      "Show costumes",
    ],
    inStock: true,
    stockStatus: "In-Stock",
    badge: "1 standard color",
    colorCount: 1,
    tags: ["iridescent", "laser-foil", "4-way-stretch", "spandex", "stage-costume", "performance-wear", "dancewear", "party-wear", "show-costume"],
    availableColors: "1 standard color",
    sampleNote: stockAndCustomSampleNote,
    customizationNote: "Ask about custom foil colors, width and backing for bulk orders.",
    packaging: "Roll packing, export carton",
    tradeTerms: "FOB, CIF upon quotation",
    heroHighlights: [
      "1 Standard Color",
      "95% Polyester 5% Spandex",
      "4-Way Stretch",
      "59\" Width",
      "160 GSM Weight",
      "In-Stock",
    ],
    applicationsHeading: "Recommended Applications",
    buyerApplications: [
      {
        title: "Stage Costumes",
        desc: "Color-shifting foil creates a strong visual effect under stage lighting.",
      },
      {
        title: "Dancewear",
        desc: "4-way stretch supports fitted dancewear and movement-focused designs.",
      },
      {
        title: "Performance Wear",
        desc: "Reflective surface effect for performance garments that need visual impact.",
      },
      {
        title: "Party Wear",
        desc: "Iridescent foil adds a statement finish to event and party apparel.",
      },
      {
        title: "Show Costumes",
        desc: "A lightweight stretch base for show costumes and coordinated looks.",
      },
    ],
    stockDevelopment: [
      {
        title: "In-Stock Sampling",
        desc: "The standard color is in stock. Request a free stock swatch prepared in 1-3 working days before bulk approval.",
      },
      {
        title: "Custom Foil Development",
        desc: "Custom foil colors, width and backing can be discussed for bulk orders against your requirements.",
      },
    ],
    sampleCta: {
      title: "Check the color shift on a fitted panel",
      body: "Request the standard color of H2013120107. Include your garment type and a lighting reference if you need a custom foil match.",
      buttonLabel: "Request a Laser Foil Swatch",
    },
    faqList: [
      {
        question: "What is the MOQ for this fabric?",
        answer: "The MOQ is 50m for stock and 200m for custom orders. We confirm the custom minimum after reviewing your base, foil effect, color and design.",
      },
      stockAndCustomSampleFaq,
      {
        question: "What is the lead time?",
        answer: "Stock orders dispatch in 3-5 days after order and stock confirmation. Made-to-order production takes 7-15 days. Transit time is quoted separately.",
      },
      {
        question: "What is the composition and stretch?",
        answer:
          "The fabric is 95% polyester 5% spandex with 4-way stretch. We recommend approving a physical sample before bulk production to confirm hand feel, recovery and sewing performance.",
      },
      {
        question: "What applications is this fabric suitable for?",
        answer:
          "Recommended applications include stage costumes, performance wear, dancewear, party wear and show costumes.",
      },
      fabricTestingFaq,
    ],
    skuImages: [],
    applicationImageAlts: {
      "iridescent-laser-hot-stamping-stretch-ice-silk-application-1.webp": "Stage dress and shorts examples in pink iridescent laser foil stretch fabric",
    },
    detailImageAlts: {
      "iridescent-laser-hot-stamping-stretch-ice-silk-detail-1.webp": "Pink iridescent laser foil stretch fabric hanging over an edge",
      "iridescent-laser-hot-stamping-stretch-ice-silk-detail-2.webp": "Radial folds in pink iridescent laser foil stretch fabric",
      "iridescent-laser-hot-stamping-stretch-ice-silk-detail-3.webp": "Fine rainbow reflections on folded pink iridescent laser foil",
      "iridescent-laser-hot-stamping-stretch-ice-silk-detail-4.webp": "Close-up of iridescent laser foil stretch fabric pulled between two hands",
      "iridescent-laser-hot-stamping-stretch-ice-silk-detail-5.webp": "Lilac highlights on angular folds of pink iridescent laser foil fabric",
      "iridescent-laser-hot-stamping-stretch-ice-silk-detail-6.webp": "Rainbow bands along a crease in pink iridescent laser foil stretch fabric",
    },
    detailImages: ["iridescent-laser-hot-stamping-stretch-ice-silk-detail-1.webp", "iridescent-laser-hot-stamping-stretch-ice-silk-detail-2.webp", "iridescent-laser-hot-stamping-stretch-ice-silk-detail-3.webp", "iridescent-laser-hot-stamping-stretch-ice-silk-detail-4.webp", "iridescent-laser-hot-stamping-stretch-ice-silk-detail-5.webp", "iridescent-laser-hot-stamping-stretch-ice-silk-detail-6.webp"],
  },

  {
    slug: "iridescent-gradient-laser-ice-silk",
    metaTitle: "Gradient Iridescent Foil Stretch Fabric | Nixia Fabric",
    metaDesc:
      "Wholesale gradient iridescent foil stretch fabric for dancewear and stage skirts. 19 colors, 59 in, 160 GSM. Request a swatch and a full-width color reference.",
    title: "Iridescent Gradient Foil Stretch Fabric for Dancewear & Costumes",
    sku: "H2013120106",
    wholesaleEstimateUsdPerMeter: { low: 4.00, high: 8.00 },
    legacySkus: ["P0005"],
    mainImageUrl: "/images/products/H2013120106/main/iridescent-gradient-laser-ice-silk-main-1.webp",
    mainImageWebp: "/images/products/H2013120106/main/iridescent-gradient-laser-ice-silk-main-1.webp",
    mainImageAlt:
      "Iridescent gradient foil stretch fabric in a fan of bright color options",
    imageList: [
      {
        src: "/images/products/H2013120106/main/iridescent-gradient-laser-ice-silk-main-1.webp",
        webp: "/images/products/H2013120106/main/iridescent-gradient-laser-ice-silk-main-1.webp",
        alt: "Iridescent gradient foil stretch fabric in a fan of bright color options",
      },
      {
        src: "/images/products/H2013120106/main/iridescent-gradient-laser-ice-silk-main-2.webp",
        webp: "/images/products/H2013120106/main/iridescent-gradient-laser-ice-silk-main-2.webp",
        alt: "Overlapping corners of iridescent gradient foil stretch fabric swatches",
      },
      {
        src: "/images/products/H2013120106/main/iridescent-gradient-laser-ice-silk-main-3.webp",
        webp: "/images/products/H2013120106/main/iridescent-gradient-laser-ice-silk-main-3.webp",
        alt: "Stack of folded iridescent gradient foil stretch fabrics in several colors",
      },
      {
        src: "/images/products/H2013120106/main/iridescent-gradient-laser-ice-silk-main-4.webp",
        webp: "/images/products/H2013120106/main/iridescent-gradient-laser-ice-silk-main-4.webp",
        alt: "Iridescent gradient foil stretch fabrics gathered in a multicolor circle",
      },
      {
        src: "/images/products/H2013120106/main/iridescent-gradient-laser-ice-silk-main-5.webp",
        webp: "/images/products/H2013120106/main/iridescent-gradient-laser-ice-silk-main-5.webp",
        alt: "Orange iridescent gradient foil stretch fabric hanging in vertical folds",
      },
    ],
    galleryMainPath: "/images/products/H2013120106/main/",
    galleryImages: ["iridescent-gradient-laser-ice-silk-main-1.webp", "iridescent-gradient-laser-ice-silk-main-2.webp", "iridescent-gradient-laser-ice-silk-main-3.webp", "iridescent-gradient-laser-ice-silk-main-4.webp", "iridescent-gradient-laser-ice-silk-main-5.webp"],
    detailImagePath: "/images/products/H2013120106/detail/",
    video: { src: "/images/products/H2013120106/video/1.mp4", poster: "iridescent-gradient-laser-ice-silk-main-1.webp" },
    shortIntro:
      "The gradient runs across the 59-inch width. Compare 19 colors and plan where each shade falls on a dance skirt or costume panel.",
    directAnswer:
      "Nixia Fabric supplies H2013120106, a 160 GSM laser foil fabric for dancewear. The gradient runs across the 59-inch width of the 95% polyester, 5% spandex base. MOQ is 50m in stock or 200m custom. Free stock swatches take 1–3 working days.",
    fullDescription:
      "The colors on this 160 GSM gradient foil fabric run across the 59-inch width. The stretch base contains 95% polyester and 5% spandex. Choose from 19 colors and mark the waist and hem of each skirt panel on a full-width photo. Match the shade at adjoining seams and check the stretch direction before cutting.",
    specs: {
      width: "59\"",
      weight: "160 GSM",
      baseMaterial: "95% Polyester, 5% Spandex",
      thickness: "0.3‑0.35mm",
      moq: "50m Stock / 200m Custom",
      leadTime: "7-15 days",
    },
    specTable: [
      { label: "Product Type", value: "Gradient laser hot-stamping foil fabric" },
      { label: "Base Fabric", value: "95% Polyester, 5% Spandex" },
      { label: "Surface Finish", value: "Gradient multi-color iridescent laser foil" },
      { label: "Stretch", value: "Elastic with good recovery" },
      { label: "Color", value: "19 colors, color card on request" },
      { label: "MOQ", value: "50m Stock / 200m Custom" },
      { label: "Stock Status", value: "In-Stock" },
      { label: "Sampling", value: stockAndCustomSampleNote },
      { label: "Customization", value: "Custom gradient colors & direction on bulk orders" },
    ],
    b2bTable: [
      { label: "MOQ", value: "50m Stock / 200m Custom" },
      { label: "Supply type", value: "In-stock available" },
      { label: "Sample", value: stockAndCustomSampleNote },
      { label: "Bulk Lead time", value: "7-15 days production" },
      { label: "Port", value: "Ningbo / Shanghai" },
      { label: "OEM / ODM", value: "Custom gradient colors and direction for bulk orders, subject to review" },
      { label: "Testing & Compliance", value: "SGS / REACH testing can be arranged according to buyer requirements" },
      { label: "Package type", value: "Roll packing with paper tube inside, plastic bag outside; can follow customer requirement" },
      { label: "Trade Terms", value: "FOB, CIF available, provide commercial invoice & packing list" },
    ],
    whyChooseHeading: "What Makes This Gradient Foil Fabric Different?",
    whyChoose: [
      {
        title: "Gradient Across the Width",
        desc: "The color transition flows across the width of the fabric, giving designers a continuous gradient direction for garment panels.",
      },
      {
        title: "Multi-Color Iridescent Foil",
        desc: "The laser foil shifts through multiple colors under light, creating a changing surface effect rather than a flat metallic finish.",
      },
      {
        title: "Polyester-Spandex Base",
        desc: "Test a seam on the 160 GSM base using the stitch and lining planned for the garment.",
      },
      {
        title: "Elastic Recovery",
        desc: "Mark the stretch direction on the swatch and check how the panel returns to shape after movement.",
      },
      {
        title: "19 Colors and Custom Direction",
        desc: "The product offers 19 colors with a color card available on request, plus custom gradient colors and direction for bulk orders.",
      },
    ],
    applications: [
      "Stage costumes",
      "Dancewear",
      "Performance outfits",
      "Festival & carnival costumes",
    ],
    inStock: true,
    stockStatus: "In-Stock",
    badge: "19 colors",
    colorCount: 19,
    tags: ["gradient", "metallic", "hot-stamping", "spandex", "stage-costume", "dancewear", "performance-wear", "party-wear"],
    availableColors: "19 colors available, color card available on request",
    sampleNote: stockAndCustomSampleNote,
    customizationNote: "Send your color sequence and a sketch of the gradient direction for bulk review.",
    packaging: "Roll packing, export carton",
    tradeTerms: "FOB, CIF upon quotation",
    heroHighlights: [
      "In-Stock",
      "95% Polyester 5% Spandex",
      "Elastic with Good Recovery",
      "59\" Width",
      "160 GSM Weight",
      "19 Colors",
    ],
    applicationsHeading: "Recommended Applications",
    buyerApplications: [
      {
        title: "Dancewear",
        desc: "A flowing gradient direction for fitted dancewear and coordinated panels.",
      },
      {
        title: "Stage Costumes",
        desc: "Multi-color iridescent foil creates movement under stage and event lighting.",
      },
      {
        title: "Performance Outfits",
        desc: "Stretch construction supports performance garments that need a distinctive surface.",
      },
      {
        title: "Festival & Carnival Costumes",
        desc: "Gradient color flow gives expressive costume collections a clear visual identity.",
      },
    ],
    stockDevelopment: [
      {
        title: "In-Stock Color Review",
        desc: "Nineteen colors are available for review. Request a standard stock swatch before approving the bulk color direction.",
      },
      {
        title: "Custom Gradient Direction",
        desc: "Custom gradient colors and direction can be discussed for bulk development projects.",
      },
    ],
    sampleCta: {
      title: "Plan the gradient across your pattern",
      body: "A small swatch may show just one color band. Ask for an H2013120106 swatch and an edge-to-edge photo with a ruler to check color placement.",
      buttonLabel: "Request a Gradient Swatch",
    },
    faqList: [
      {
        question: "What is the MOQ for this fabric?",
        answer:
          "The MOQ is 50m for in-stock products and 200m for custom development. Custom gradient projects are reviewed according to the fabric base, foil effect, color and design requirements.",
      },
      stockAndCustomSampleFaq,
      {
        question: "Can the gradient direction or colors be customized?",
        answer:
          "For bulk orders, send your color sequence and a sketch showing the waist, hem and seams. We review the gradient direction and confirm the sample for approval before production.",
      },
      fabricTestingFaq,
    ],
    skuImages: [],
    applicationImageAlts: {
      "iridescent-gradient-laser-ice-silk-application-1.webp": "Green iridescent gradient foil stretch fabric beside two party outfit examples",
      "iridescent-gradient-laser-ice-silk-application-2.webp": "Green iridescent gradient foil stretch fabric shown as a bodysuit and a fabric panel",
    },
    detailImageAlts: {
      "iridescent-gradient-laser-ice-silk-detail-1.webp": "Iridescent gradient foil stretch fabric in pink, yellow, blue and green colorways",
      "iridescent-gradient-laser-ice-silk-detail-2.webp": "Blue, green, purple and mint iridescent gradient foil stretch fabric swatches",
    },
    detailImages: ["iridescent-gradient-laser-ice-silk-detail-1.webp", "iridescent-gradient-laser-ice-silk-detail-2.webp"],
  },
  {
    slug: "rainbow-dot-laser-foil-knit-fabric",
    metaTitle: "Rainbow Dot Laser Foil Knit Fabric | Nixia Fabric",
    metaDesc:
      "Rainbow dot laser foil knit for stage costumes and dancewear. Ready stock, 28 colors and 50m Stock / 200m Custom MOQ. Samples and custom colors available.",
    title: "Rainbow Dot Laser Foil Knit Fabric for Stage Costumes",
    sku: "H2013090104",
    mainImageUrl: "/images/products/H2013090104/main/rainbow-dot-laser-foil-knit-fabric-main-1.webp",
    mainImageWebp: "/images/products/H2013090104/main/rainbow-dot-laser-foil-knit-fabric-main-1.webp",
    mainImageAlt:
      "Rainbow dot laser foil knit fabric for stage costumes and dancewear",
    imageList: [
      {
        src: "/images/products/H2013090104/main/rainbow-dot-laser-foil-knit-fabric-main-1.webp",
        webp: "/images/products/H2013090104/main/rainbow-dot-laser-foil-knit-fabric-main-1.webp",
        alt: "Rainbow dot laser foil knit fabric main view for stage costumes",
      },
      {
        src: "/images/products/H2013090104/main/rainbow-dot-laser-foil-knit-fabric-main-2.webp",
        webp: "/images/products/H2013090104/main/rainbow-dot-laser-foil-knit-fabric-main-2.webp",
        alt: "Rainbow dot laser foil knit fabric color options for costume production",
      },
      {
        src: "/images/products/H2013090104/main/rainbow-dot-laser-foil-knit-fabric-main-3.webp",
        webp: "/images/products/H2013090104/main/rainbow-dot-laser-foil-knit-fabric-main-3.webp",
        alt: "Yellow rainbow dot laser foil knit fabric drape and shine for stagewear",
      },
      {
        src: "/images/products/H2013090104/main/rainbow-dot-laser-foil-knit-fabric-main-4.webp",
        webp: "/images/products/H2013090104/main/rainbow-dot-laser-foil-knit-fabric-main-4.webp",
        alt: "Pink rainbow dot laser foil knit fabric for stage costumes and dancewear",
      },
      {
        src: "/images/products/H2013090104/main/rainbow-dot-laser-foil-knit-fabric-main-5.webp",
        webp: "/images/products/H2013090104/main/rainbow-dot-laser-foil-knit-fabric-main-5.webp",
        alt: "Green and yellow rainbow dot laser foil knit fabric surface detail",
      },
    ],
    galleryMainPath: "/images/products/H2013090104/main/",
    galleryImages: ["rainbow-dot-laser-foil-knit-fabric-main-1.webp", "rainbow-dot-laser-foil-knit-fabric-main-2.webp", "rainbow-dot-laser-foil-knit-fabric-main-3.webp", "rainbow-dot-laser-foil-knit-fabric-main-4.webp", "rainbow-dot-laser-foil-knit-fabric-main-5.webp"],
    detailImagePath: "/images/products/H2013090104/detail/",
    video: null,
    shortIntro:
      "This 90 GSM rainbow dot laser foil knit uses 100% polyester and has slight stretch. Compare the 28 colors for dancewear and stage costumes. Gather one edge of a swatch to see how many dots show between folds.",
    fullDescription:
      "Rainbow dot laser foil knit fabric for stage costumes, performance outfits and colorful decorative garment panels.",
    specs: {
      width: "59\"",
      weight: "90 GSM",
      baseMaterial: "100% Polyester",
      thickness: "",
      moq: "50m Stock / 200m Custom",
      leadTime: "7-15 days",
    },
    specTable: [
      { label: "Product Type", value: "Rainbow Dot Laser Foil Knit Fabric" },
      { label: "Surface Effect", value: "Dot laser foil" },
      { label: "Base Fabric", value: "100% Polyester knit fabric" },
      { label: "Stretch", value: "Slight stretch" },
      { label: "Width", value: "59\"" },
      { label: "Weight", value: "90 GSM" },
      { label: "Color", value: "28 colors available; custom colors on request" },
      { label: "MOQ", value: "50m Stock / 200m Custom" },
      { label: "Density", value: "To be confirmed" },
      { label: "Yarn Count", value: "90S" },
      { label: "Finishing", value: "Hot-stamping foil" },
      { label: "Pattern / Construction", value: "Knit fabric with dot laser foil" },
      { label: "Typical Applications", value: "Stage costumes, performance wear, dancewear, costume panels" },
    ],
    b2bTable: [
      { label: "MOQ", value: "50m Stock / 200m Custom" },
      { label: "Supply type", value: "28 colors available; custom colors on request" },
      { label: "Sample", value: "Free standard stock swatch; preparation in 1-3 working days. Buyer covers international shipping." },
      { label: "Bulk Lead time", value: "7-15 days production" },
      { label: "Port", value: "Ningbo / Shanghai" },
      { label: "OEM / ODM", value: "Custom colors and OEM/ODM development available" },
      { label: "Testing & Compliance", value: "To be confirmed according to buyer requirements" },
      { label: "Package type", value: "Roll packing; export packing available upon quotation" },
      { label: "Trade Terms", value: "FOB, CIF upon quotation" },
    ],
    applications: [
      "Stage Costumes",
      "Performance Wear",
      "Dancewear",
      "Costume Panels",
    ],
    inStock: true,
    stockStatus: "In-Stock Color Options",
    badge: "28 colors",
    colorCount: 28,
    tags: ["dot-foil", "laser-foil", "knit", "stage-costume", "performance-wear", "dancewear", "costume-panels"],
    availableColors: "28 colors available; custom colors on request",
    sampleNote: "Free standard stock swatch; preparation in 1-3 working days. Buyer covers international shipping.",
    customizationNote: "Custom colors and OEM/ODM development available",
    packaging: "Roll packing; export packing available upon quotation",
    tradeTerms: "FOB, CIF upon quotation",
    heroHighlights: [
      "Rainbow Dot Laser Foil",
      "Knit Construction",
      "Slight Stretch",
      "59\" Width",
      "90 GSM Weight",
      "MOQ 50m Stock / 200m Custom",
    ],
    whyChooseHeading: "Key Features",
    whyChoose: [
      {
        title: "Rainbow Dot Laser Foil",
        desc: "Creates a colorful reflective dot effect for stage costumes and decorative garment panels.",
      },
      {
        title: "Knit Construction",
        desc: "The 100% polyester knit base supports lightweight costume and performance apparel uses.",
      },
      {
        title: "Slight Stretch",
        desc: "A slightly elastic hand feel helps with costume panels and movement-focused garment details.",
      },
      {
        title: "28 Color Options",
        desc: "28 available colors support coordinated stage, costume and performance wear projects.",
      },
      {
        title: "Performance Visual Impact",
        desc: "The dot foil surface catches light strongly for stagewear, dancewear and event costume designs.",
      },
      {
        title: "OEM/ODM Support",
        desc: "Custom colors can be discussed for qualified wholesale and apparel manufacturing projects.",
      },
    ],
    valueStory: {
      title: "Why Choose This Rainbow Dot Laser Foil Knit Fabric?",
      body: "This rainbow dot laser foil knit fabric gives costume and performance wear buyers a bright reflective dot surface on a lightweight polyester knit base, making it useful for stage costumes, dancewear and colorful decorative garment panels.",
    },
    applicationsHeading: "Recommended Applications",
    buyerApplications: [
      {
        title: "Stage Costumes",
        desc: "Reflective rainbow dots create strong visibility under stage lighting.",
      },
      {
        title: "Performance Wear",
        desc: "A lightweight knit base supports decorative panels and visual garment accents.",
      },
      {
        title: "Dancewear",
        desc: "Slight stretch helps with movement-focused costume details.",
      },
      {
        title: "Costume Panels",
        desc: "Colorful foil dots work well for decorative panel cutting and sewing.",
      },
    ],
    stockDevelopment: [
      {
        title: "28 Color Options",
        desc: "28 colors are available, with selected colors confirmed before quotation.",
      },
      {
        title: "Custom Color Development",
        desc: "Custom colors can be discussed for project-based OEM/ODM requirements.",
      },
    ],
    sampleCta: {
      title: "Need a Rainbow Dot Laser Foil Fabric?",
      body: "Request a sample to review the dot foil shine, knit base and color options before production.",
      buttonLabel: "Request a Sample",
    },
    samplePrompt:
      "Request a sample to review the dot foil shine, knit base and color options before production.",
    faqList: [
      {
        question: "What is the MOQ for this fabric?",
        answer:
          "The confirmed MOQ is 50m Stock / 200m Custom.",
      },
      {
        question: "What is the base material?",
        answer:
          "The source data lists this fabric as 100% polyester knit fabric with a hot-stamping foil finish.",
      },
      {
        question: "How many colors are available?",
        answer:
          "28 colors are available, with custom colors available on request.",
      },
      {
        question: "What applications is this fabric suitable for?",
        answer:
          "Recommended applications include stage costumes, performance wear, dancewear and decorative costume panels.",
      },
    ],
    skuImages: [],
    detailImageAlts: {
      "rainbow-dot-laser-foil-knit-fabric-detail-1.webp": "Rainbow dot laser foil knit fabric detail showing reflective dot surface",
      "rainbow-dot-laser-foil-knit-fabric-detail-2.webp": "Close-up of rainbow dot laser foil texture on lightweight knit fabric",
      "rainbow-dot-laser-foil-knit-fabric-detail-3.webp": "Rainbow dot laser foil fabric detail for stage costume sourcing",
      "rainbow-dot-laser-foil-knit-fabric-detail-4.webp": "Polyester knit fabric with colorful dot laser foil finish",
      "rainbow-dot-laser-foil-knit-fabric-detail-5.webp": "Reflective rainbow dot laser foil surface for dancewear panels",
      "rainbow-dot-laser-foil-knit-fabric-detail-6.webp": "Rainbow dot laser foil knit fabric texture for performance wear",
      "rainbow-dot-laser-foil-knit-fabric-detail-7.webp": "Lightweight rainbow dot foil fabric close-up for costume production",
      "rainbow-dot-laser-foil-knit-fabric-detail-8.webp": "Rainbow laser foil dot knit fabric detail for apparel buyers",
      "rainbow-dot-laser-foil-knit-fabric-detail-9.webp": "Colorful laser dot foil fabric surface for decorative panels",
      "rainbow-dot-laser-foil-knit-fabric-detail-10.webp": "Wholesale rainbow dot laser foil knit fabric detail for US buyers",
      "rainbow-dot-laser-foil-knit-fabric-detail-11.webp": "Rainbow dot laser foil surface for stagewear sourcing",
      "rainbow-dot-laser-foil-knit-fabric-detail-12.webp": "Close-up of slight stretch knit fabric with rainbow dot foil effect",
      "rainbow-dot-laser-foil-knit-fabric-detail-13.webp": "Rainbow dot laser foil fabric texture for color and surface review",
      "rainbow-dot-laser-foil-knit-fabric-detail-14.webp": "Reflective laser foil dots on polyester knit fabric base",
      "rainbow-dot-laser-foil-knit-fabric-detail-15.webp": "Rainbow dot laser foil fabric detail for costume panel cutting",
      "rainbow-dot-laser-foil-knit-fabric-detail-16.webp": "Rainbow dot foil knit fabric close-up for dance costume production",
      "rainbow-dot-laser-foil-knit-fabric-detail-17.webp": "Color-shifting rainbow dot laser foil surface detail",
      "rainbow-dot-laser-foil-knit-fabric-detail-18.webp": "Lightweight rainbow dot laser foil knit fabric for performance apparel",
      "rainbow-dot-laser-foil-knit-fabric-detail-19.webp": "Wholesale rainbow dot laser foil fabric texture for fabric sourcing",
      "rainbow-dot-laser-foil-knit-fabric-detail-20.webp": "Rainbow dot laser foil knit fabric detail for stage costume manufacturers",
      "rainbow-dot-laser-foil-knit-fabric-detail-21.webp": "Reflective rainbow dot foil fabric close-up for decorative garment panels",
      "rainbow-dot-laser-foil-knit-fabric-detail-22.webp": "Rainbow dot laser foil knit fabric detail for color and surface review",
      "rainbow-dot-laser-foil-knit-fabric-detail-23.webp": "Wholesale rainbow dot laser foil knit fabric close-up for US buyers",
    },
    detailImages: [
      "rainbow-dot-laser-foil-knit-fabric-detail-1.webp",
      "rainbow-dot-laser-foil-knit-fabric-detail-2.webp",
      "rainbow-dot-laser-foil-knit-fabric-detail-3.webp",
      "rainbow-dot-laser-foil-knit-fabric-detail-4.webp",
      "rainbow-dot-laser-foil-knit-fabric-detail-5.webp",
      "rainbow-dot-laser-foil-knit-fabric-detail-6.webp",
      "rainbow-dot-laser-foil-knit-fabric-detail-7.webp",
      "rainbow-dot-laser-foil-knit-fabric-detail-8.webp",
      "rainbow-dot-laser-foil-knit-fabric-detail-9.webp",
      "rainbow-dot-laser-foil-knit-fabric-detail-10.webp",
      "rainbow-dot-laser-foil-knit-fabric-detail-11.webp",
      "rainbow-dot-laser-foil-knit-fabric-detail-12.webp",
      "rainbow-dot-laser-foil-knit-fabric-detail-13.webp",
      "rainbow-dot-laser-foil-knit-fabric-detail-14.webp",
      "rainbow-dot-laser-foil-knit-fabric-detail-15.webp",
      "rainbow-dot-laser-foil-knit-fabric-detail-16.webp",
      "rainbow-dot-laser-foil-knit-fabric-detail-17.webp",
      "rainbow-dot-laser-foil-knit-fabric-detail-18.webp",
      "rainbow-dot-laser-foil-knit-fabric-detail-19.webp",
      "rainbow-dot-laser-foil-knit-fabric-detail-20.webp",
      "rainbow-dot-laser-foil-knit-fabric-detail-21.webp",
      "rainbow-dot-laser-foil-knit-fabric-detail-22.webp",
      "rainbow-dot-laser-foil-knit-fabric-detail-23.webp",
    ],
  },
  {
    slug: "blue-purple-gradient-laser-foil-spandex-fabric",
    metaTitle: "Blue-Purple Gradient Foil Spandex | Nixia Fabric",
    metaDesc:
      "Blue-purple gradient laser foil on 4-way stretch spandex for stage costumes and dancewear. Made to order, 200m MOQ. Samples and custom colors available.",
    title: "Blue-Purple Gradient Laser Foil 4-Way Stretch Fabric",
    sku: "H2013120102",
    mainImageUrl: "/images/products/H2013120102/main/blue-purple-gradient-laser-foil-spandex-fabric-main-1.webp",
    mainImageWebp: "/images/products/H2013120102/main/blue-purple-gradient-laser-foil-spandex-fabric-main-1.webp",
    mainImageAlt:
      "Blue-purple gradient laser foil 4-way stretch spandex fabric for stage costumes",
    imageList: [
      {
        src: "/images/products/H2013120102/main/blue-purple-gradient-laser-foil-spandex-fabric-main-1.webp",
        webp: "/images/products/H2013120102/main/blue-purple-gradient-laser-foil-spandex-fabric-main-1.webp",
        alt: "Blue-purple gradient laser foil 4-way stretch fabric main view for stage costumes",
      },
      {
        src: "/images/products/H2013120102/main/blue-purple-gradient-laser-foil-spandex-fabric-main-2.webp",
        webp: "/images/products/H2013120102/main/blue-purple-gradient-laser-foil-spandex-fabric-main-2.webp",
        alt: "Blue-purple gradient laser foil stretch fabric surface detail for dancewear",
      },
      {
        src: "/images/products/H2013120102/main/blue-purple-gradient-laser-foil-spandex-fabric-main-3.webp",
        webp: "/images/products/H2013120102/main/blue-purple-gradient-laser-foil-spandex-fabric-main-3.webp",
        alt: "Blue-purple gradient laser foil spandex fabric drape and shine for performance apparel",
      },
      {
        src: "/images/products/H2013120102/main/blue-purple-gradient-laser-foil-spandex-fabric-main-4.webp",
        webp: "/images/products/H2013120102/main/blue-purple-gradient-laser-foil-spandex-fabric-main-4.webp",
        alt: "Blue-purple gradient foil stretch fabric for stage costumes and stagewear",
      },
      {
        src: "/images/products/H2013120102/main/blue-purple-gradient-laser-foil-spandex-fabric-main-5.webp",
        webp: "/images/products/H2013120102/main/blue-purple-gradient-laser-foil-spandex-fabric-main-5.webp",
        alt: "Blue-purple gradient laser foil spandex fabric for party and festival costumes",
      },
    ],
    galleryMainPath: "/images/products/H2013120102/main/",
    galleryImages: ["blue-purple-gradient-laser-foil-spandex-fabric-main-1.webp", "blue-purple-gradient-laser-foil-spandex-fabric-main-2.webp", "blue-purple-gradient-laser-foil-spandex-fabric-main-3.webp", "blue-purple-gradient-laser-foil-spandex-fabric-main-4.webp", "blue-purple-gradient-laser-foil-spandex-fabric-main-5.webp"],
    detailImagePath: "/images/products/H2013120102/detail/",
    video: null,
    shortIntro:
      "Blue-purple gradient laser foil gives this 180 GSM polyester-spandex fabric a band of shifting color. For a dance skirt, mark the blue and purple areas on both panels before cutting the 4-way stretch fabric.",
    fullDescription:
      "Blue-purple gradient laser foil on a 4-way stretch spandex base for stage costumes, dancewear and performance apparel.",
    specs: {
      width: "59\"",
      weight: "180 GSM",
      baseMaterial: "98% Polyester 2% Spandex",
      thickness: "",
      moq: "200m",
      leadTime: "7-15 days",
    },
    specTable: [
      { label: "Product Type", value: "Blue-Purple Gradient Laser Foil 4-Way Stretch Fabric" },
      { label: "Surface Effect", value: "Blue-purple gradient laser foil" },
      { label: "Base Fabric", value: "98% Polyester 2% Spandex" },
      { label: "Stretch", value: "4-Way Stretch" },
      { label: "Width", value: "59\"" },
      { label: "Weight", value: "180 GSM" },
      { label: "Color", value: "1 standard color; custom color development available" },
      { label: "MOQ", value: "200m" },
      { label: "Density", value: "110T" },
      { label: "Yarn Count", value: "120D*120D" },
      { label: "Finishing", value: "Hot-stamping foil" },
      { label: "Pattern / Construction", value: "Hot-stamping foil" },
      { label: "Typical Applications", value: "Stage costumes, performance wear, dancewear, party wear, festival costumes" },
    ],
    b2bTable: [
      { label: "MOQ", value: "200m" },
      { label: "Supply type", value: "Foil fabric supply with custom development support" },
      { label: "Sample", value: "Custom sample; customization fee applies; preparation in 3-5 calendar days. Buyer covers international shipping." },
      { label: "Bulk Lead time", value: "7-15 days production" },
      { label: "Port", value: "Ningbo / Shanghai" },
      { label: "OEM / ODM", value: "Custom color development available" },
      { label: "Testing & Compliance", value: "To be confirmed according to buyer requirements" },
      { label: "Package type", value: "Roll packing; export packing available upon quotation" },
      { label: "Trade Terms", value: "FOB, CIF upon quotation" },
    ],
    applications: [
      "Stage Costumes",
      "Performance Wear",
      "Dancewear",
      "Party Wear",
      "Festival Costumes",
    ],
    inStock: false,
    stockStatus: "Made to Order",
    badge: "1 color",
    colorCount: 1,
    tags: ["gradient", "laser-foil", "spandex", "4-way-stretch", "stage-costume", "performance-wear", "dancewear", "party-wear"],
    availableColors: "1 standard color; custom color development available",
    sampleNote: "Custom sample; customization fee applies; preparation in 3-5 calendar days. Buyer covers international shipping.",
    customizationNote: "Custom color development available",
    packaging: "Roll packing; export packing available upon quotation",
    tradeTerms: "FOB, CIF upon quotation",
    heroHighlights: [
      "Blue-Purple Gradient",
      "Laser Foil Finish",
      "4-Way Stretch",
      "59\" Width",
      "180 GSM Weight",
      "MOQ 200m",
    ],
    whyChooseHeading: "Key Features",
    whyChoose: [
      {
        title: "Blue-Purple Gradient",
        desc: "Creates a flowing color-shift effect for high-impact costume and apparel designs.",
      },
      {
        title: "Laser Foil Surface",
        desc: "Adds a reflective metallic finish that stands out under stage and event lighting.",
      },
      {
        title: "4-Way Stretch",
        desc: "Supports fitted garments and movement-focused performance apparel.",
      },
      {
        title: "Spandex Blend Base",
        desc: "A 98% polyester and 2% spandex base balances shine, stretch and garment usability.",
      },
      {
        title: "Costume-Ready Visual Effect",
        desc: "Suitable for stage costumes, performance wear, dancewear and party apparel.",
      },
      {
        title: "Custom Color Development",
        desc: "Custom color development is available for qualified project requirements.",
      },
    ],
    valueStory: {
      title: "Why Choose This Blue-Purple Gradient Foil Fabric?",
      body: "This blue-purple laser foil spandex fabric combines a 4-way stretch base with a gradient metallic surface, helping costume and performance apparel buyers create garments with stronger color movement and visual impact.",
    },
    applicationsHeading: "Recommended Applications",
    buyerApplications: [
      {
        title: "Stage Costumes",
        desc: "A bold blue-purple foil surface for expressive costume production.",
      },
      {
        title: "Performance Wear",
        desc: "4-way stretch supports fitted apparel categories where stretch and shine matter.",
      },
      {
        title: "Stagewear",
        desc: "Laser foil reflection helps garments stand out under lighting.",
      },
      {
        title: "Dancewear",
        desc: "Stretch construction supports movement-focused performance designs.",
      },
      {
        title: "Party & Festival Costumes",
        desc: "Gradient metallic effect works well for party and festival costume collections.",
      },
    ],
    stockDevelopment: [
      {
        title: "Foil Fabric Supply",
        desc: "Supply support is available for buyers and apparel manufacturers.",
      },
      {
        title: "Custom Color Development",
        desc: "Custom color development can be discussed for project-based requirements.",
      },
    ],
    sampleCta: {
      title: "Need a Blue-Purple Gradient Foil Fabric?",
      body: "Request a sample to review the color shift, stretch and surface effect before production.",
      buttonLabel: "Request a Sample",
    },
    samplePrompt:
      "Request a sample to review the color shift, stretch and surface effect before production.",
    faqList: [
      {
        question: "What is the MOQ for this fabric?",
        answer:
          "The confirmed MOQ is 200m.",
      },
      {
        question: "Does this fabric have 4-way stretch?",
        answer:
          "Yes. The source data confirms this is a 4-way stretch fabric.",
      },
      {
        question: "How many standard colors are available?",
        answer:
          "The source data lists 1 standard color, with custom color development available.",
      },
      {
        question: "What applications is this fabric suitable for?",
        answer:
          "Recommended applications include stage costumes, performance wear, dancewear, party wear and festival costumes.",
      },
    ],
    skuImages: [],
    detailImageAlts: {
      "blue-purple-gradient-laser-foil-spandex-fabric-detail-1.webp": "Blue-purple gradient laser foil spandex fabric detail showing color-shift surface",
      "blue-purple-gradient-laser-foil-spandex-fabric-detail-2.webp": "Close-up of blue-purple gradient laser foil on 4-way stretch fabric",
      "blue-purple-gradient-laser-foil-spandex-fabric-detail-3.webp": "Blue-purple gradient foil spandex fabric texture for stage costume sourcing",
      "blue-purple-gradient-laser-foil-spandex-fabric-detail-4.webp": "Blue-purple gradient stretch foil fabric detail for dancewear production",
      "blue-purple-gradient-laser-foil-spandex-fabric-detail-5.webp": "Reflective blue-purple gradient laser foil surface on spandex fabric base",
      "blue-purple-gradient-laser-foil-spandex-fabric-detail-6.webp": "4-way stretch spandex fabric with blue-purple gradient foil finish",
      "blue-purple-gradient-laser-foil-spandex-fabric-detail-7.webp": "Blue-purple gradient foil fabric detail for performance apparel buyers",
      "blue-purple-gradient-laser-foil-spandex-fabric-detail-8.webp": "Wholesale blue-purple gradient laser foil spandex fabric close-up",
      "blue-purple-gradient-laser-foil-spandex-fabric-detail-9.webp": "Blue-purple gradient foil stretch fabric texture for party and festival costumes",
    },
    detailImages: [
      "blue-purple-gradient-laser-foil-spandex-fabric-detail-1.webp",
      "blue-purple-gradient-laser-foil-spandex-fabric-detail-2.webp",
      "blue-purple-gradient-laser-foil-spandex-fabric-detail-3.webp",
      "blue-purple-gradient-laser-foil-spandex-fabric-detail-4.webp",
      "blue-purple-gradient-laser-foil-spandex-fabric-detail-5.webp",
      "blue-purple-gradient-laser-foil-spandex-fabric-detail-6.webp",
      "blue-purple-gradient-laser-foil-spandex-fabric-detail-7.webp",
      "blue-purple-gradient-laser-foil-spandex-fabric-detail-8.webp",
      "blue-purple-gradient-laser-foil-spandex-fabric-detail-9.webp",
    ],
  },
  {
    slug: "holographic-snakeskin-stretch-fabric",
    metaTitle: "Holographic Snakeskin Stretch Fabric | Nixia Fabric",
    metaDesc:
      "Sample holographic snakeskin foil for dancewear and leggings. This 160 GSM polyester and spandex fabric has slight stretch. Made to order from 200m.",
    title: "Laser Foil Snakeskin Stretch Fabric",
    sku: "H2013090101",
    mainImageUrl: "/images/products/H2013090101/main/holographic-snakeskin-stretch-fabric-main-1.webp",
    mainImageWebp: "/images/products/H2013090101/main/holographic-snakeskin-stretch-fabric-main-1.webp",
    mainImageAlt:
      "Holographic laser foil snakeskin stretch fabric for swimwear and leggings",
    imageList: [
      {
        src: "/images/products/H2013090101/main/holographic-snakeskin-stretch-fabric-main-1.webp",
        webp: "/images/products/H2013090101/main/holographic-snakeskin-stretch-fabric-main-1.webp",
        alt: "Holographic laser foil snakeskin stretch fabric main view for swimwear and dancewear",
      },
      {
        src: "/images/products/H2013090101/main/holographic-snakeskin-stretch-fabric-main-2.webp",
        webp: "/images/products/H2013090101/main/holographic-snakeskin-stretch-fabric-main-2.webp",
        alt: "Laser foil snakeskin stretch fabric drape with reflective holographic surface",
      },
      {
        src: "/images/products/H2013090101/main/holographic-snakeskin-stretch-fabric-main-3.webp",
        webp: "/images/products/H2013090101/main/holographic-snakeskin-stretch-fabric-main-3.webp",
        alt: "Holographic snakeskin texture on stretch polyester spandex fabric for fitted apparel",
      },
      {
        src: "/images/products/H2013090101/main/holographic-snakeskin-stretch-fabric-main-4.webp",
        webp: "/images/products/H2013090101/main/holographic-snakeskin-stretch-fabric-main-4.webp",
        alt: "Color-shifting laser foil snakeskin fabric surface for stage costumes and leggings",
      },
      {
        src: "/images/products/H2013090101/main/holographic-snakeskin-stretch-fabric-main-5.webp",
        webp: "/images/products/H2013090101/main/holographic-snakeskin-stretch-fabric-main-5.webp",
        alt: "Snakeskin foil stretch fabric detail for mermaid-inspired costume production",
      },
    ],
    galleryMainPath: "/images/products/H2013090101/main/",
    galleryImages: ["holographic-snakeskin-stretch-fabric-main-1.webp", "holographic-snakeskin-stretch-fabric-main-2.webp", "holographic-snakeskin-stretch-fabric-main-3.webp", "holographic-snakeskin-stretch-fabric-main-4.webp", "holographic-snakeskin-stretch-fabric-main-5.webp"],
    detailImagePath: "/images/products/H2013090101/detail/",
    video: null,
    shortIntro:
      "This 160 GSM holographic snakeskin stretch fabric has a 92% polyester and 8% spandex base with slight stretch. Choose from 70 colors for dancewear, leggings and mermaid costumes. Test a sewn insert for pulling at the seam.",
    fullDescription:
      "This laser foil snakeskin stretch fabric combines a glossy holographic surface with a flexible 92% polyester and 8% spandex base. The raised snakeskin look creates strong visual movement under light, while the slight stretch supports fitted apparel and costume applications.\n\nIt is developed for swimwear, leggings, dancewear, stage costumes and mermaid-inspired performance designs. Request a physical sample to review the surface effect, color and sewing performance before bulk production.",
    specs: {
      width: "58\"",
      weight: "160 GSM",
      baseMaterial: "92% Polyester 8% Spandex",
      thickness: "",
      moq: "200m",
      leadTime: "7-15 days",
    },
    specTable: [
      { label: "Product Type", value: "Laser Foil Snakeskin Stretch Fabric" },
      { label: "Surface Effect", value: "Holographic laser foil snakeskin texture" },
      { label: "Base Fabric", value: "92% Polyester 8% Spandex" },
      { label: "Stretch", value: "Slight stretch" },
      { label: "Width", value: "58\"" },
      { label: "Weight", value: "160 GSM" },
      { label: "Color", value: "70 colors available; custom colors on request" },
      { label: "MOQ", value: "200m" },
      { label: "Yarn Count", value: "90S" },
      { label: "Finishing", value: "To be confirmed" },
      { label: "Typical Applications", value: "Swimwear, leggings, dancewear, stage costumes, mermaid costumes" },
    ],
    b2bTable: [
      { label: "MOQ", value: "200m" },
      { label: "Supply type", value: "Factory wholesale supply with OEM/ODM support" },
      { label: "Sample", value: "Availability, preparation time and shipping to be confirmed by project" },
      { label: "Bulk Lead time", value: "7-15 days production" },
      { label: "Available Colors", value: "70 colors available; custom colors on request" },
      { label: "OEM / ODM", value: "OEM/ODM support; custom color details to be confirmed" },
      { label: "Testing & Compliance", value: "To be confirmed according to buyer requirements" },
      { label: "Package type", value: "Roll packing with paper tube inside, plastic bag outside; can follow customer requirement" },
      { label: "Trade Terms", value: "To be confirmed in quotation" },
    ],
    applications: [
      "Swimwear",
      "Leggings",
      "Dancewear",
      "Stage Costumes",
      "Mermaid Costumes",
    ],
    inStock: false,
    stockStatus: "Made to Order",
    badge: "70 colors",
    colorCount: 70,
    tags: ["holographic", "snakeskin", "laser-foil", "stretch", "swimwear", "leggings", "dancewear", "mermaid-costume"],
    availableColors: "70 colors available; custom colors on request",
    sampleNote: "Custom sample; customization fee applies; preparation in 3-5 calendar days. Buyer covers international shipping.",
    customizationNote: "OEM/ODM support; custom color details to be confirmed",
    packaging: "Roll packing with paper tube inside, plastic bag outside; can follow customer requirement",
    tradeTerms: "To be confirmed in quotation",
    heroHighlights: [
      "Holographic Snakeskin Texture",
      "Slight Stretch",
      "58\" Width",
      "160 GSM",
      "70 Colors",
      "MOQ 200m",
    ],
    whyChooseHeading: "Key Features",
    whyChoose: [
      {
        title: "Holographic Snakeskin Surface",
        desc: "A glossy snakeskin texture creates a distinctive color-shifting effect under stage, studio and retail lighting.",
      },
      {
        title: "Flexible Stretch Base",
        desc: "The slight-stretch polyester-spandex construction supports fitted garments and costume panels.",
      },
      {
        title: "Wide Color Selection",
        desc: "The source data lists 70 colors, with custom color discussions available for qualified projects.",
      },
      {
        title: "Costume-Ready Visual Impact",
        desc: "The reflective surface works well when a garment needs a strong scale-like or mermaid-inspired appearance.",
      },
      {
        title: "Wholesale Development Support",
        desc: "Factory supply and OEM/ODM support can be discussed for swimwear, performancewear and costume programs.",
      },
    ],
    valueStory: {
      title: "Why Choose This Holographic Snakeskin Fabric?",
      body: "This snakeskin stretch fabric gives buyers a distinctive surface direction for swimwear, leggings and performance costumes while keeping the confirmed width, weight, stretch and color information clear for sampling and bulk planning.",
    },
    applicationsHeading: "Recommended Applications",
    buyerApplications: [
      {
        title: "Swimwear",
        desc: "Holographic snakeskin texture adds a reflective, fashion-forward surface to fitted swimwear designs.",
      },
      {
        title: "Leggings & Fitted Apparel",
        desc: "The slight-stretch base supports close-fitting apparel and statement fashion pieces.",
      },
      {
        title: "Dancewear",
        desc: "The reflective finish helps dancewear remain visible under performance lighting.",
      },
      {
        title: "Stage Costumes",
        desc: "A scale-like holographic texture creates strong visual impact for stage and event costume programs.",
      },
      {
        title: "Mermaid Costumes",
        desc: "The snakeskin appearance is suitable for mermaid-inspired costumes, show pieces and themed performance wear.",
      },
    ],
    stockDevelopment: [
      {
        title: "Factory Wholesale Supply",
        desc: "Supply support is available for buyers and apparel manufacturers based on confirmed project requirements.",
      },
      {
        title: "Sample Review",
        desc: "Request a physical sample to review the snakeskin effect, color, stretch and sewing performance before bulk production.",
      },
      {
        title: "Custom Color Discussion",
        desc: "Custom color requirements can be reviewed for qualified OEM/ODM projects.",
      },
    ],
    sampleCta: {
      title: "Need a Holographic Snakeskin Stretch Fabric?",
      body: "Request a sample to review the surface effect, color and stretch before production.",
      buttonLabel: "Request a Sample",
    },
    samplePrompt:
      "Request a sample to review the surface effect, color and stretch before production. Sample availability and preparation time are confirmed by project.",
    faqList: [
      {
        question: "What is this holographic snakeskin fabric used for?",
        answer:
          "It is designed for swimwear, leggings, dancewear, stage costumes and mermaid-inspired costumes.",
      },
      {
        question: "Does the fabric stretch?",
        answer:
          "The source data identifies it as a slight-stretch fabric with a 92% polyester and 8% spandex base. Approve a physical sample for your exact garment pattern.",
      },
      {
        question: "How many colors are available?",
        answer:
          "The source data lists 70 available colors. Custom color requirements can be discussed by project.",
      },
      {
        question: "What is the MOQ?",
        answer:
          "The confirmed MOQ is 200m.",
      },
      {
        question: "Can I request a sample before a bulk order?",
        answer:
          "Yes. This is a made-to-order product. A custom sample requires a customization fee and is prepared in 3-5 calendar days. The buyer covers international shipping. We recommend checking the surface effect, color and sewing performance before bulk approval.",
      },
      {
        question: "Can the fabric be developed for a custom program?",
        answer:
          "OEM/ODM support and custom color discussions are available for qualified buyer projects.",
      },
    ],
    skuImages: [],
    detailImageAlts: {
      "holographic-snakeskin-stretch-fabric-detail-1.webp": "Close-up of holographic laser foil snakeskin texture on stretch fabric",
      "holographic-snakeskin-stretch-fabric-detail-2.webp": "Reflective snakeskin foil fabric surface for swimwear and leggings",
      "holographic-snakeskin-stretch-fabric-detail-3.webp": "Holographic snakeskin stretch fabric detail for dancewear and stage costumes",
      "holographic-snakeskin-stretch-fabric-detail-4.webp": "Color-shifting laser foil snakeskin fabric close-up for surface and color detail",
      "holographic-snakeskin-stretch-fabric-detail-5.webp": "Polyester spandex snakeskin foil fabric texture for fitted apparel",
      "holographic-snakeskin-stretch-fabric-detail-6.webp": "Holographic scale-like snakeskin surface for mermaid costume fabric",
      "holographic-snakeskin-stretch-fabric-detail-7.webp": "Wholesale holographic snakeskin stretch fabric detail for US buyers",
      "holographic-snakeskin-stretch-fabric-detail-8.webp": "Laser foil snakeskin stretch fabric surface for costume manufacturing",
    },
    detailImages: [
      "holographic-snakeskin-stretch-fabric-detail-1.webp",
      "holographic-snakeskin-stretch-fabric-detail-2.webp",
      "holographic-snakeskin-stretch-fabric-detail-3.webp",
      "holographic-snakeskin-stretch-fabric-detail-4.webp",
      "holographic-snakeskin-stretch-fabric-detail-5.webp",
      "holographic-snakeskin-stretch-fabric-detail-6.webp",
      "holographic-snakeskin-stretch-fabric-detail-7.webp",
      "holographic-snakeskin-stretch-fabric-detail-8.webp",
    ],
  },
  {
    slug: "gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric",
    metaTitle: "Gold Rainbow Metallic Foil Stretch Fabric | Nixia Fabric",
    metaDesc:
      "Compare gold rainbow gradient foil on 200 GSM 4-way stretch nylon spandex for dancewear. Request a stock swatch and check color placement before cutting.",
    title: "Gold Rainbow Gradient Metallic Foil 4-Way Stretch Fabric",
    sku: "H2015030102",
    mainImageUrl: "/images/products/H2015030102/main/gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-main-1.webp",
    mainImageWebp: "/images/products/H2015030102/main/gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-main-1.webp",
    mainImageAlt:
      "Gold rainbow gradient metallic foil 4-way stretch nylon spandex fabric for swimwear and dancewear",
    imageList: [
      {
        src: "/images/products/H2015030102/main/gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-main-1.webp",
        webp: "/images/products/H2015030102/main/gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-main-1.webp",
        alt: "Gold rainbow gradient metallic foil 4-way stretch fabric main view with color options",
      },
      {
        src: "/images/products/H2015030102/main/gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-main-2.webp",
        webp: "/images/products/H2015030102/main/gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-main-2.webp",
        alt: "Rainbow metallic foil nylon spandex fabric color range for swimwear and performance apparel",
      },
      {
        src: "/images/products/H2015030102/main/gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-main-3.webp",
        webp: "/images/products/H2015030102/main/gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-main-3.webp",
        alt: "4-way stretch waterproof metallic foil nylon spandex fabric feature detail",
      },
      {
        src: "/images/products/H2015030102/main/gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-main-4.webp",
        webp: "/images/products/H2015030102/main/gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-main-4.webp",
        alt: "Ready stock metallic foil stretch fabric supply for wholesale buyers",
      },
    ],
    galleryMainPath: "/images/products/H2015030102/main/",
    galleryImages: [
      "gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-main-1.webp",
      "gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-main-2.webp",
      "gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-main-3.webp",
      "gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-main-4.webp",
    ],
    detailImagePath: "/images/products/H2015030102/detail/",
    video: null,
    shortIntro:
      "Gold blends into rainbow tones on this 200 GSM metallic foil nylon spandex fabric with 4-way stretch. For mirrored dancewear panels, mark the gold band on both pattern pieces. Confirm your choice from 41 stock colors.",
    fullDescription:
      "Gold rainbow gradient metallic foil 4-way stretch fabric uses an 80% nylon and 20% spandex base with a reflective foil surface. The source data lists 41 stock colors or customized colors for swimwear, lingerie, dancewear, dresses, skirts and performance apparel programs.",
    specs: {
      width: "59\"",
      weight: "200 GSM",
      baseMaterial: "80% Nylon 20% Spandex",
      thickness: "",
      moq: "50m Stock / 200m Custom",
      leadTime: "7-15 days",
    },
    specTable: [
      { label: "Product Type", value: "Gold Rainbow Gradient Metallic Foil 4-Way Stretch Fabric" },
      { label: "Surface Effect", value: "Gold rainbow gradient metallic foil" },
      { label: "Base Fabric", value: "80% Nylon 20% Spandex" },
      { label: "Stretch", value: "4-Way Stretch" },
      { label: "Width", value: "59\"" },
      { label: "Weight", value: "200 GSM" },
      { label: "Color", value: "41 stock colors or customized colors" },
      { label: "MOQ", value: "50m Stock / 200m Custom" },
      { label: "Yarn Count", value: "40D*40D" },
      { label: "Finishing", value: "Foil" },
      { label: "Pattern / Construction", value: "Foil" },
      { label: "Typical Applications", value: "Swimwear, underwear, lingerie, dancewear, dresses, T-shirts, skirts, performance dress" },
    ],
    b2bTable: [
      { label: "MOQ", value: "50m Stock / 200m Custom" },
      { label: "Supply type", value: "41 stock colors or customized colors" },
      { label: "Sample", value: "Free standard stock swatch; preparation in 1-3 working days. Buyer covers international shipping." },
      { label: "Bulk Lead time", value: "7-15 days production" },
      { label: "Available Colors", value: "41 stock colors or customized colors" },
      { label: "OEM / ODM", value: "Custom colors available by project" },
      { label: "Testing & Compliance", value: "To be confirmed according to buyer requirements" },
      { label: "Package type", value: "Roll packing with paper tube inside, plastic bag outside; can follow customer requirement" },
      { label: "Trade Terms", value: "To be confirmed in quotation" },
    ],
    applications: [
      "Swimwear",
      "Lingerie",
      "Dancewear",
      "Dresses",
      "T-Shirts",
      "Skirts",
      "Performance Dress",
    ],
    inStock: true,
    stockStatus: "In-Stock",
    badge: "41 colors",
    colorCount: 41,
    tags: ["metallic-foil", "holographic", "nylon-spandex", "4-way-stretch", "swimwear", "dancewear", "lingerie", "dress"],
    availableColors: "41 stock colors or customized colors",
    sampleNote: "Free standard stock swatch; preparation in 1-3 working days. Buyer covers international shipping.",
    customizationNote: "Custom colors available by project",
    packaging: "Roll packing with paper tube inside, plastic bag outside; can follow customer requirement",
    tradeTerms: "To be confirmed in quotation",
    heroHighlights: [
      "Gold Rainbow Metallic Foil",
      "4-Way Stretch",
      "80% Nylon 20% Spandex",
      "59\" Width",
      "200 GSM",
      "41 Stock Colors",
    ],
    whyChooseHeading: "Key Features",
    whyChoose: [
      {
        title: "Metallic Rainbow Foil Surface",
        desc: "A bright gold rainbow gradient foil effect creates a high-impact surface for swimwear, dancewear and performance apparel.",
      },
      {
        title: "4-Way Stretch",
        desc: "The confirmed 4-way stretch construction supports fitted garments that need flexibility and recovery.",
      },
      {
        title: "Nylon-Spandex Base",
        desc: "The 80% nylon and 20% spandex base gives buyers a clear composition for swimwear and apparel development.",
      },
      {
        title: "Quick-Dry and Breathable Features",
        desc: "The source data lists quick-dry, moisture-absorbent and breathable features for apparel programs.",
      },
      {
        title: "41 Stock Colors",
        desc: "The product offers 41 stock colors, with customized colors available for qualified projects.",
      },
    ],
    valueStory: {
      title: "Why Choose This Metallic Foil Stretch Fabric?",
      body: "This nylon spandex metallic foil fabric combines 4-way stretch, a reflective rainbow foil surface and a wide stock color range, making it useful for swimwear, lingerie, dancewear, dresses and performance apparel programs.",
    },
    applicationsHeading: "Recommended Applications",
    buyerApplications: [
      {
        title: "Swimwear & Bikini Fabric",
        desc: "The nylon-spandex base and 4-way stretch support fitted swimwear and bikini designs.",
      },
      {
        title: "Lingerie & Underwear",
        desc: "Stretch and shine make the fabric suitable for statement lingerie and underwear panels.",
      },
      {
        title: "Dancewear",
        desc: "The reflective foil surface helps dancewear stand out under stage or studio lighting.",
      },
      {
        title: "Dresses & Skirts",
        desc: "Metallic rainbow colors work well for fashion dresses, skirts and decorative apparel pieces.",
      },
      {
        title: "Performance Dress",
        desc: "The bright foil finish gives performance garments a bold visual effect for show and event styling.",
      },
    ],
    stockDevelopment: [
      {
        title: "41 Stock Colors",
        desc: "Stock color options support faster sample review and color matching before bulk quotation.",
      },
      {
        title: "Custom Color Support",
        desc: "Customized colors can be discussed for qualified OEM/ODM projects.",
      },
    ],
    sampleCta: {
      title: "Need Metallic Foil Nylon Spandex Fabric?",
      body: "Request a sample to review the metallic foil surface, color, stretch and hand feel before production.",
      buttonLabel: "Request a Sample",
    },
    samplePrompt:
      "Request a sample to review the metallic foil surface, color, stretch and hand feel before production.",
    faqList: [
      {
        question: "What is this metallic foil stretch fabric used for?",
        answer:
          "Recommended applications include swimwear, underwear, lingerie, dancewear, dresses, T-shirts, skirts and performance dress programs.",
      },
      {
        question: "What is the composition?",
        answer:
          "The source data lists the base material as 80% nylon and 20% spandex.",
      },
      {
        question: "How many colors are available?",
        answer:
          "The source data lists 41 stock colors, with customized colors available by project.",
      },
      {
        question: "What is the MOQ?",
        answer:
          "The confirmed MOQ is 50m Stock / 200m Custom.",
      },
      {
        question: "Is the fabric suitable for fitted garments?",
        answer:
          "Yes. The product is listed as a 4-way-stretch fabric, making it suitable for fitted swimwear, dancewear and apparel designs.",
      },
    ],
    skuImages: [
      { src: "/images/products/H2015030102/detail/gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-color-01-shiny-black.webp", alt: "H2015030102 shiny black metallic foil nylon spandex fabric color swatch" },
      { src: "/images/products/H2015030102/detail/gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-color-02-shiny-white.webp", alt: "H2015030102 shiny white metallic foil nylon spandex fabric color swatch" },
      { src: "/images/products/H2015030102/detail/gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-color-03-shiny-neon-green.webp", alt: "H2015030102 shiny neon green metallic foil nylon spandex fabric color swatch" },
      { src: "/images/products/H2015030102/detail/gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-color-04-old-gold.webp", alt: "H2015030102 old gold metallic foil nylon spandex fabric color swatch" },
      { src: "/images/products/H2015030102/detail/gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-color-05-green-flash.webp", alt: "H2015030102 green flash metallic foil nylon spandex fabric color swatch" },
      { src: "/images/products/H2015030102/detail/gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-color-06-hawaiian-ocean.webp", alt: "H2015030102 Hawaiian ocean metallic foil nylon spandex fabric color swatch" },
      { src: "/images/products/H2015030102/detail/gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-color-07-red.webp", alt: "H2015030102 red metallic foil nylon spandex fabric color swatch" },
      { src: "/images/products/H2015030102/detail/gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-color-08-magenta.webp", alt: "H2015030102 magenta metallic foil nylon spandex fabric color swatch" },
      { src: "/images/products/H2015030102/detail/gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-color-09-very-berry.webp", alt: "H2015030102 very berry metallic foil nylon spandex fabric color swatch" },
      { src: "/images/products/H2015030102/detail/gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-color-10-deep-lavender.webp", alt: "H2015030102 deep lavender metallic foil nylon spandex fabric color swatch" },
      { src: "/images/products/H2015030102/detail/gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-color-11-klein-blue.webp", alt: "H2015030102 Klein blue metallic foil nylon spandex fabric color swatch" },
      { src: "/images/products/H2015030102/detail/gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-color-12-aqua.webp", alt: "H2015030102 aqua metallic foil nylon spandex fabric color swatch" },
      { src: "/images/products/H2015030102/detail/gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-color-13-golden.webp", alt: "H2015030102 golden metallic foil nylon spandex fabric color swatch" },
      { src: "/images/products/H2015030102/detail/gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-color-14-blue-jewel.webp", alt: "H2015030102 blue jewel metallic foil nylon spandex fabric color swatch" },
      { src: "/images/products/H2015030102/detail/gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-color-15-neon-vermillion-orange.webp", alt: "H2015030102 neon vermillion orange metallic foil nylon spandex fabric color swatch" },
      { src: "/images/products/H2015030102/detail/gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-color-16-neon-blazing-orange.webp", alt: "H2015030102 neon blazing orange metallic foil nylon spandex fabric color swatch" },
      { src: "/images/products/H2015030102/detail/gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-color-17-lemon.webp", alt: "H2015030102 lemon metallic foil nylon spandex fabric color swatch" },
    ],
    detailImages: [],
  },
  {
    slug: "iridescent-mystic-metallic-foil-nylon-spandex-fabric",
    metaTitle: "Iridescent Mystic Metallic Foil Fabric | Nixia Fabric",
    metaDesc:
      "Compare the color shift of mystic metallic foil on 200 GSM nylon spandex for dancewear. Request a sample for your design. Made to order from 200m.",
    title: "Iridescent Mystic Metallic Foil Nylon Spandex Fabric",
    sku: "H2015030101",
    mainImageUrl: "/images/products/H2015030101/main/iridescent-mystic-metallic-foil-nylon-spandex-fabric-main-1.webp",
    mainImageWebp: "/images/products/H2015030101/main/iridescent-mystic-metallic-foil-nylon-spandex-fabric-main-1.webp",
    mainImageAlt:
      "Iridescent mystic metallic foil nylon spandex fabric for swimwear and dancewear",
    imageList: [
      {
        src: "/images/products/H2015030101/main/iridescent-mystic-metallic-foil-nylon-spandex-fabric-main-1.webp",
        webp: "/images/products/H2015030101/main/iridescent-mystic-metallic-foil-nylon-spandex-fabric-main-1.webp",
        alt: "Iridescent mystic metallic foil nylon spandex fabric main view for swimwear",
      },
      {
        src: "/images/products/H2015030101/main/iridescent-mystic-metallic-foil-nylon-spandex-fabric-main-2.webp",
        webp: "/images/products/H2015030101/main/iridescent-mystic-metallic-foil-nylon-spandex-fabric-main-2.webp",
        alt: "4-way stretch iridescent metallic foil fabric feature detail",
      },
      {
        src: "/images/products/H2015030101/main/iridescent-mystic-metallic-foil-nylon-spandex-fabric-main-3.webp",
        webp: "/images/products/H2015030101/main/iridescent-mystic-metallic-foil-nylon-spandex-fabric-main-3.webp",
        alt: "80 percent nylon 20 percent spandex metallic foil fabric specification card",
      },
      {
        src: "/images/products/H2015030101/main/iridescent-mystic-metallic-foil-nylon-spandex-fabric-main-4.webp",
        webp: "/images/products/H2015030101/main/iridescent-mystic-metallic-foil-nylon-spandex-fabric-main-4.webp",
        alt: "Iridescent mystic metallic foil nylon spandex fabric close-up surface",
      },
      {
        src: "/images/products/H2015030101/main/iridescent-mystic-metallic-foil-nylon-spandex-fabric-main-5.webp",
        webp: "/images/products/H2015030101/main/iridescent-mystic-metallic-foil-nylon-spandex-fabric-main-5.webp",
        alt: "Factory warehouse and showroom supply for metallic foil stretch fabric buyers",
      },
    ],
    galleryMainPath: "/images/products/H2015030101/main/",
    galleryImages: [
      "iridescent-mystic-metallic-foil-nylon-spandex-fabric-main-1.webp",
      "iridescent-mystic-metallic-foil-nylon-spandex-fabric-main-2.webp",
      "iridescent-mystic-metallic-foil-nylon-spandex-fabric-main-3.webp",
      "iridescent-mystic-metallic-foil-nylon-spandex-fabric-main-4.webp",
      "iridescent-mystic-metallic-foil-nylon-spandex-fabric-main-5.webp",
    ],
    detailImagePath: "/images/products/H2015030101/detail/",
    video: null,
    shortIntro:
      "Pin this 200 GSM mystic metallic foil fabric beside your dress trim and turn both under one light to check the iridescent effect. The 4-way stretch base contains 80% nylon and 20% spandex. Choose from 18 colors or request a custom shade for dancewear.",
    fullDescription:
      "Iridescent mystic metallic foil nylon spandex fabric uses an 80% nylon and 20% spandex base with a reflective foil surface. The source data lists 18 colors or customization for swimwear, lingerie, dancewear, dresses, skirts, T-shirts and bikini swimwear programs.",
    specs: {
      width: "59\"",
      weight: "200 GSM",
      baseMaterial: "80% Nylon 20% Spandex",
      thickness: "",
      moq: "200m",
      leadTime: "7-15 days",
    },
    specTable: [
      { label: "Product Type", value: "Iridescent Mystic Metallic Foil Nylon Spandex Fabric" },
      { label: "Surface Effect", value: "Iridescent mystic metallic foil" },
      { label: "Base Fabric", value: "80% Nylon 20% Spandex" },
      { label: "Stretch", value: "4-Way Stretch" },
      { label: "Width", value: "59\"" },
      { label: "Weight", value: "200 GSM" },
      { label: "Color", value: "18 colors or customization" },
      { label: "MOQ", value: "200m" },
      { label: "Yarn Count", value: "40D*40D" },
      { label: "Finishing", value: "Foil" },
      { label: "Pattern / Construction", value: "Foil" },
      { label: "Typical Applications", value: "Swimwear, underwear, lingerie, dancewear, dresses, T-shirts, skirts, bikini swimwear" },
    ],
    b2bTable: [
      { label: "MOQ", value: "200m" },
      { label: "Supply type", value: "18 colors or customization" },
      { label: "Sample", value: "Custom sample; customization fee applies; preparation in 3-5 calendar days. Buyer covers international shipping." },
      { label: "Bulk Lead time", value: "7-15 days production" },
      { label: "Available Colors", value: "18 colors or customization" },
      { label: "OEM / ODM", value: "Custom colors available by project" },
      { label: "Testing & Compliance", value: "To be confirmed according to buyer requirements" },
      { label: "Package type", value: "Roll packing with paper tube inside, plastic bag outside; can follow customer requirement" },
      { label: "Trade Terms", value: "To be confirmed in quotation" },
    ],
    applications: [
      "Swimwear",
      "Lingerie",
      "Dancewear",
      "Dresses",
      "T-Shirts",
      "Skirts",
      "Bikini Swimwear",
    ],
    inStock: false,
    stockStatus: "Made to Order",
    badge: "18 colors",
    colorCount: 18,
    tags: ["metallic-foil", "iridescent", "nylon-spandex", "4-way-stretch", "swimwear", "dancewear", "lingerie", "dress"],
    availableColors: "18 colors or customization",
    sampleNote: "Custom sample; customization fee applies; preparation in 3-5 calendar days. Buyer covers international shipping.",
    customizationNote: "Custom colors available by project",
    packaging: "Roll packing with paper tube inside, plastic bag outside; can follow customer requirement",
    tradeTerms: "To be confirmed in quotation",
    heroHighlights: [
      "Iridescent Mystic Metallic Foil",
      "4-Way Stretch",
      "80% Nylon 20% Spandex",
      "59\" Width",
      "200 GSM",
      "18 Colors or Customization",
    ],
    whyChooseHeading: "Key Features",
    whyChoose: [
      {
        title: "Iridescent Metallic Foil Surface",
        desc: "A mystic reflective foil effect gives swimwear, dancewear and performance apparel a high-impact iridescent look.",
      },
      {
        title: "4-Way Stretch",
        desc: "The confirmed 4-way-stretch construction supports fitted garments that need flexibility and recovery.",
      },
      {
        title: "Nylon-Spandex Base",
        desc: "The 80% nylon and 20% spandex base gives buyers a clear composition for swimwear and apparel development.",
      },
      {
        title: "Quick-Dry and Breathable Features",
        desc: "The source data lists quick-dry, moisture-absorbent and breathable features for apparel programs.",
      },
      {
        title: "18 Colors or Customization",
        desc: "The product offers 18 colors, with custom colors available for qualified projects.",
      },
    ],
    valueStory: {
      title: "Why Choose This Iridescent Metallic Foil Stretch Fabric?",
      body: "This nylon spandex metallic foil fabric combines 4-way stretch, a mystic iridescent surface and an apparel-focused specification set, making it useful for swimwear, lingerie, dancewear, dresses and bikini swimwear programs.",
    },
    applicationsHeading: "Recommended Applications",
    buyerApplications: [
      {
        title: "Swimwear & Bikini Fabric",
        desc: "The nylon-spandex base and 4-way stretch support fitted swimwear and bikini designs.",
      },
      {
        title: "Lingerie & Underwear",
        desc: "Stretch and shine make the fabric suitable for statement lingerie and underwear panels.",
      },
      {
        title: "Dancewear",
        desc: "The reflective foil surface helps dancewear stand out under stage or studio lighting.",
      },
      {
        title: "Dresses & Skirts",
        desc: "Iridescent mystic colors work well for fashion dresses, skirts and decorative apparel pieces.",
      },
      {
        title: "T-Shirts & Apparel Panels",
        desc: "The metallic foil surface can be used for fashion apparel panels that need a bright decorative finish.",
      },
    ],
    stockDevelopment: [
      {
        title: "18 Colors or Customization",
        desc: "Color options support sample review and project matching before bulk quotation.",
      },
      {
        title: "Custom Color Support",
        desc: "Customized colors can be discussed for qualified OEM/ODM projects.",
      },
    ],
    sampleCta: {
      title: "Need Iridescent Metallic Foil Nylon Spandex Fabric?",
      body: "Request a sample to review the metallic foil surface, color, stretch and hand feel before production.",
      buttonLabel: "Request a Sample",
    },
    samplePrompt:
      "Request a sample to review the metallic foil surface, color, stretch and hand feel before production.",
    faqList: [
      {
        question: "What is this iridescent metallic foil fabric used for?",
        answer:
          "Recommended applications include swimwear, underwear, lingerie, dancewear, dresses, T-shirts, skirts and bikini swimwear programs.",
      },
      {
        question: "What is the composition?",
        answer:
          "The source data lists the base material as 80% nylon and 20% spandex.",
      },
      {
        question: "How many colors are available?",
        answer:
          "The source data lists 18 colors or customization.",
      },
      {
        question: "What is the MOQ?",
        answer:
          "The confirmed MOQ is 200m.",
      },
      {
        question: "Is the fabric suitable for fitted garments?",
        answer:
          "Yes. The product is listed as a 4-way-stretch fabric, making it suitable for fitted swimwear, dancewear and apparel designs.",
      },
    ],
    skuImages: [
      { src: "/images/products/H2015030101/detail/iridescent-mystic-metallic-foil-nylon-spandex-fabric-color-01.webp", alt: "H2015030101 iridescent mystic metallic foil nylon spandex fabric color swatch 01" },
      { src: "/images/products/H2015030101/detail/iridescent-mystic-metallic-foil-nylon-spandex-fabric-color-02.webp", alt: "H2015030101 iridescent mystic metallic foil nylon spandex fabric color swatch 02" },
      { src: "/images/products/H2015030101/detail/iridescent-mystic-metallic-foil-nylon-spandex-fabric-color-03.webp", alt: "H2015030101 iridescent mystic metallic foil nylon spandex fabric color swatch 03" },
      { src: "/images/products/H2015030101/detail/iridescent-mystic-metallic-foil-nylon-spandex-fabric-color-04.webp", alt: "H2015030101 iridescent mystic metallic foil nylon spandex fabric color swatch 04" },
      { src: "/images/products/H2015030101/detail/iridescent-mystic-metallic-foil-nylon-spandex-fabric-color-05.webp", alt: "H2015030101 iridescent mystic metallic foil nylon spandex fabric color swatch 05" },
      { src: "/images/products/H2015030101/detail/iridescent-mystic-metallic-foil-nylon-spandex-fabric-color-06.webp", alt: "H2015030101 iridescent mystic metallic foil nylon spandex fabric color swatch 06" },
      { src: "/images/products/H2015030101/detail/iridescent-mystic-metallic-foil-nylon-spandex-fabric-color-07.webp", alt: "H2015030101 iridescent mystic metallic foil nylon spandex fabric color swatch 07" },
      { src: "/images/products/H2015030101/detail/iridescent-mystic-metallic-foil-nylon-spandex-fabric-color-08.webp", alt: "H2015030101 iridescent mystic metallic foil nylon spandex fabric color swatch 08" },
      { src: "/images/products/H2015030101/detail/iridescent-mystic-metallic-foil-nylon-spandex-fabric-color-09.webp", alt: "H2015030101 iridescent mystic metallic foil nylon spandex fabric color swatch 09" },
      { src: "/images/products/H2015030101/detail/iridescent-mystic-metallic-foil-nylon-spandex-fabric-color-10.webp", alt: "H2015030101 iridescent mystic metallic foil nylon spandex fabric color swatch 10" },
      { src: "/images/products/H2015030101/detail/iridescent-mystic-metallic-foil-nylon-spandex-fabric-color-11.webp", alt: "H2015030101 iridescent mystic metallic foil nylon spandex fabric color swatch 11" },
      { src: "/images/products/H2015030101/detail/iridescent-mystic-metallic-foil-nylon-spandex-fabric-color-12.webp", alt: "H2015030101 iridescent mystic metallic foil nylon spandex fabric color swatch 12" },
      { src: "/images/products/H2015030101/detail/iridescent-mystic-metallic-foil-nylon-spandex-fabric-color-13.webp", alt: "H2015030101 iridescent mystic metallic foil nylon spandex fabric color swatch 13" },
      { src: "/images/products/H2015030101/detail/iridescent-mystic-metallic-foil-nylon-spandex-fabric-color-14.webp", alt: "H2015030101 iridescent mystic metallic foil nylon spandex fabric color swatch 14" },
      { src: "/images/products/H2015030101/detail/iridescent-mystic-metallic-foil-nylon-spandex-fabric-color-15.webp", alt: "H2015030101 iridescent mystic metallic foil nylon spandex fabric color swatch 15" },
      { src: "/images/products/H2015030101/detail/iridescent-mystic-metallic-foil-nylon-spandex-fabric-color-16.webp", alt: "H2015030101 iridescent mystic metallic foil nylon spandex fabric color swatch 16" },
      { src: "/images/products/H2015030101/detail/iridescent-mystic-metallic-foil-nylon-spandex-fabric-color-17.webp", alt: "H2015030101 iridescent mystic metallic foil nylon spandex fabric color swatch 17" },
      { src: "/images/products/H2015030101/detail/iridescent-mystic-metallic-foil-nylon-spandex-fabric-color-18.webp", alt: "H2015030101 iridescent mystic metallic foil nylon spandex fabric color swatch 18" },
    ],
    detailImages: [],
  },

  {
    slug: "shattered-glass-metallic-foil-dot-4-way-stretch-nylon-spandex-fabric",
    metaTitle: "Shattered Glass Foil Dot Stretch Fabric | Nixia Fabric",
    metaDesc:
      "Source shattered glass foil dot fabric for dancewear. Check the 200 GSM nylon spandex base and compare 22 colors. Made to order from 200m.",
    title: "Shattered Glass Metallic Foil Dot 4-Way Stretch Nylon Spandex Fabric",
    sku: "H2015030103",
    mainImageUrl: "/images/products/H2015030103/main/shattered-glass-metallic-foil-dot-4-way-stretch-nylon-spandex-fabric-main-1.webp",
    mainImageWebp: "/images/products/H2015030103/main/shattered-glass-metallic-foil-dot-4-way-stretch-nylon-spandex-fabric-main-1.webp",
    mainImageAlt: "Shattered glass metallic foil dot 4-way stretch nylon spandex fabric for swimwear and dancewear",
    imageList: [
      {
        src: "/images/products/H2015030103/main/shattered-glass-metallic-foil-dot-4-way-stretch-nylon-spandex-fabric-main-1.webp",
        webp: "/images/products/H2015030103/main/shattered-glass-metallic-foil-dot-4-way-stretch-nylon-spandex-fabric-main-1.webp",
        alt: "Shattered glass metallic foil dot fabric main view with color range",
      },
      {
        src: "/images/products/H2015030103/main/shattered-glass-metallic-foil-dot-4-way-stretch-nylon-spandex-fabric-main-2.webp",
        webp: "/images/products/H2015030103/main/shattered-glass-metallic-foil-dot-4-way-stretch-nylon-spandex-fabric-main-2.webp",
        alt: "Shattered glass metallic foil dot nylon spandex fabric close-up",
      },
      {
        src: "/images/products/H2015030103/main/shattered-glass-metallic-foil-dot-4-way-stretch-nylon-spandex-fabric-main-3.webp",
        webp: "/images/products/H2015030103/main/shattered-glass-metallic-foil-dot-4-way-stretch-nylon-spandex-fabric-main-3.webp",
        alt: "4-way stretch and high color fastness metallic foil dot fabric feature card",
      },
      {
        src: "/images/products/H2015030103/main/shattered-glass-metallic-foil-dot-4-way-stretch-nylon-spandex-fabric-main-4.webp",
        webp: "/images/products/H2015030103/main/shattered-glass-metallic-foil-dot-4-way-stretch-nylon-spandex-fabric-main-4.webp",
        alt: "Shattered glass metallic foil dot stretch fabric surface detail",
      },
    ],
    galleryMainPath: "/images/products/H2015030103/main/",
    galleryImages: [
      "shattered-glass-metallic-foil-dot-4-way-stretch-nylon-spandex-fabric-main-1.webp",
      "shattered-glass-metallic-foil-dot-4-way-stretch-nylon-spandex-fabric-main-2.webp",
      "shattered-glass-metallic-foil-dot-4-way-stretch-nylon-spandex-fabric-main-3.webp",
      "shattered-glass-metallic-foil-dot-4-way-stretch-nylon-spandex-fabric-main-4.webp",
    ],
    detailImagePath: "/images/products/H2015030103/detail/",
    video: null,
    shortIntro:
      "Shattered glass foil dots scatter light across this 200 GSM nylon spandex fabric with 4-way stretch. For a fitted dance sleeve, check the spacing between dots with the elbow bent. Choose from 22 colors or discuss a custom shade.",
    fullDescription:
      "Shattered glass metallic foil dot 4-way stretch fabric uses an 80% nylon and 20% spandex base with a reflective foil surface. This made-to-order fabric offers 22 available colors or customized colors for swimwear, lingerie, dancewear, dresses, skirts, T-shirts and performance dress programs.",
    specs: {
      width: "59\"",
      weight: "200 GSM",
      baseMaterial: "80% Nylon 20% Spandex",
      thickness: "",
      moq: "200m",
      leadTime: "7-15 days",
    },
    specTable: [
      { label: "Product Type", value: "Shattered Glass Metallic Foil Dot 4-Way Stretch Nylon Spandex Fabric" },
      { label: "Surface Effect", value: "Shattered glass metallic foil dot" },
      { label: "Base Fabric", value: "80% Nylon 20% Spandex" },
      { label: "Stretch", value: "4-Way Stretch" },
      { label: "Width", value: "59\"" },
      { label: "Weight", value: "200 GSM" },
      { label: "Color", value: "22 available colors or customized colors" },
      { label: "MOQ", value: "200m" },
      { label: "Yarn Count", value: "40D*40D" },
      { label: "Finishing", value: "Foil" },
      { label: "Pattern / Construction", value: "Foil" },
      { label: "Typical Applications", value: "Swimwear, underwear, lingerie, dancewear, dresses, T-shirts, skirts, performance dress" },
    ],
    b2bTable: [
      { label: "MOQ", value: "200m" },
      { label: "Supply type", value: "Made to order; 22 available colors or customized colors" },
      { label: "Sample", value: "Custom sample; customization fee applies; preparation in 3-5 calendar days. Buyer covers international shipping." },
      { label: "Bulk Lead time", value: "7-15 days production" },
      { label: "Available Colors", value: "22 available colors or customized colors" },
      { label: "OEM / ODM", value: "Custom colors available by project" },
      { label: "Testing & Compliance", value: "To be confirmed according to buyer requirements" },
      { label: "Package type", value: "Roll packing with paper tube inside, plastic bag outside; can follow customer requirement" },
      { label: "Trade Terms", value: "To be confirmed in quotation" },
    ],
    applications: ["Swimwear", "Lingerie", "Dancewear", "Dresses", "T-Shirts", "Skirts", "Performance Dress"],
    inStock: false,
    stockStatus: "Made to Order",
    badge: "22 colors",
    colorCount: 22,
    tags: ["metallic-foil", "shattered-glass", "nylon-spandex", "4-way-stretch", "swimwear", "dancewear", "lingerie", "dress"],
    availableColors: "22 available colors or customized colors",
    sampleNote: "Custom sample; customization fee applies; preparation in 3-5 calendar days. Buyer covers international shipping.",
    customizationNote: "Custom colors available by project",
    packaging: "Roll packing with paper tube inside, plastic bag outside; can follow customer requirement",
    tradeTerms: "To be confirmed in quotation",
    heroHighlights: ["Shattered Glass Foil Dot", "4-Way Stretch", "80% Nylon 20% Spandex", "59\" Width", "200 GSM", "22 Available Colors"],
    whyChooseHeading: "Key Features",
    whyChoose: [
      { title: "Shattered Glass Foil Dot Surface", desc: "A reflective shattered-glass dot effect creates a distinctive surface for swimwear, dancewear and performance apparel." },
      { title: "4-Way Stretch", desc: "The confirmed 4-way-stretch construction supports fitted garments that need flexibility and recovery." },
      { title: "Nylon-Spandex Base", desc: "The 80% nylon and 20% spandex base gives buyers a clear composition for swimwear and apparel development." },
      { title: "Quick-Dry and Breathable Features", desc: "The source data lists quick-dry, moisture-absorbent and breathable features for apparel programs." },
      { title: "22 Available Colors", desc: "The product offers 22 available colors, with customized colors available for qualified projects." },
    ],
    valueStory: {
      title: "Why Choose This Shattered Glass Foil Stretch Fabric?",
      body: "This nylon spandex foil dot fabric combines 4-way stretch, a reflective shattered-glass surface and a broad made-to-order color range for swimwear, lingerie, dancewear, dresses and performance apparel programs.",
    },
    applicationsHeading: "Recommended Applications",
    buyerApplications: [
      { title: "Swimwear & Bikini Fabric", desc: "The nylon-spandex base and 4-way stretch support fitted swimwear and bikini designs." },
      { title: "Lingerie & Underwear", desc: "Stretch and shine make the fabric suitable for statement lingerie and underwear panels." },
      { title: "Dancewear", desc: "The reflective foil dot surface helps dancewear stand out under stage or studio lighting." },
      { title: "Dresses & Skirts", desc: "The shattered glass effect adds a decorative finish to fashion dresses, skirts and apparel pieces." },
      { title: "Performance Dress", desc: "The bright foil finish gives performance garments a bold visual effect for show and event styling." },
    ],
    stockDevelopment: [
      { title: "22 Available Colors", desc: "Choose from 22 available colors for made-to-order production; confirm the color by sample before bulk quotation." },
      { title: "Custom Color Support", desc: "Customized colors can be discussed for qualified OEM/ODM projects." },
    ],
    sampleCta: { title: "Need Shattered Glass Metallic Foil Fabric?", body: "Request a sample to review the foil dot surface, color, stretch and hand feel before production.", buttonLabel: "Request a Sample" },
    samplePrompt: "Request a sample to review the foil dot surface, color, stretch and hand feel before production.",
    faqList: [
      { question: "What is this shattered glass foil fabric used for?", answer: "Recommended applications include swimwear, underwear, lingerie, dancewear, dresses, T-shirts, skirts and performance dress programs." },
      { question: "What is the composition?", answer: "The source data lists the base material as 80% nylon and 20% spandex." },
      { question: "How many colors are available?", answer: "This made-to-order fabric offers 22 available colors, with customized colors available by project." },
      { question: "What is the MOQ?", answer: "The confirmed MOQ is 200m." },
      { question: "Is the fabric suitable for fitted garments?", answer: "Yes. The product is listed as a 4-way-stretch fabric, making it suitable for fitted swimwear, dancewear and apparel designs." },
    ],
    skuImages: [],
    detailImageAlts: {
      "shattered-glass-metallic-foil-dot-4-way-stretch-nylon-spandex-fabric-detail-1.webp":
        "H2015030103 shattered glass metallic foil dot fabric detail",
    },
    detailImages: [
      "shattered-glass-metallic-foil-dot-4-way-stretch-nylon-spandex-fabric-detail-1.webp",
    ],
  },

  {
    slug: "holographic-foil-stretch-mesh-fabric",
    metaTitle: "Holographic Foil Stretch Mesh Fabric | Nixia Fabric",
    metaDesc: "Wholesale 200 GSM holographic foil stretch mesh for dancewear and activewear. Compare black, blue and purple samples. Made to order with a 200m MOQ.",
    title: "Holographic Foil 4-Way Stretch Nylon Spandex Mesh Fabric",
    sku: "H2015030105",
    wholesaleEstimateUsdPerMeter: { low: 3.50, high: 6.50 },
    mainImageUrl: "/images/products/H2015030105/main/holographic-foil-stretch-mesh-fabric-main-1.webp",
    mainImageWebp: "/images/products/H2015030105/main/holographic-foil-stretch-mesh-fabric-main-1.webp",
    mainImageAlt: "Blue holographic foil stretch mesh with black, blue and purple swatches",
    imageList: [
      {
        src: "/images/products/H2015030105/main/holographic-foil-stretch-mesh-fabric-main-1.webp",
        webp: "/images/products/H2015030105/main/holographic-foil-stretch-mesh-fabric-main-1.webp",
        alt: "Blue holographic foil stretch mesh with black, blue and purple swatches",
      },
      {
        src: "/images/products/H2015030105/main/holographic-foil-stretch-mesh-fabric-main-2.webp",
        webp: "/images/products/H2015030105/main/holographic-foil-stretch-mesh-fabric-main-2.webp",
        alt: "Blue foil fabric draped beside an activewear design reference",
      },
    ],
    galleryMainPath: "/images/products/H2015030105/main/",
    galleryImages: ["holographic-foil-stretch-mesh-fabric-main-1.webp", "holographic-foil-stretch-mesh-fabric-main-2.webp"],
    detailImagePath: "/images/products/H2015030105/detail/",
    video: null,
    shortIntro: "Fine points of light follow the folds of this 200 GSM nylon spandex mesh. Choose black, blue or purple for fitted dancewear panels and activewear.",
    fullDescription: "This 200 GSM 4-way stretch mesh fabric combines 67% nylon and 33% spandex with a fine holographic foil finish. The mesh is 55–56 inches wide. For a fitted dancewear panel, stretch a swatch over the intended lining to check how much of the backing shows through.\n\nFor a two-tone costume, pin the blue and purple holographic fabric swatches side by side. Compare them with the black mesh under stage lights to see which shade gives the clearest contrast with your trim.",
    specs: {
      width: "55–56 in",
      weight: "200 GSM",
      baseMaterial: "67% Nylon / 33% Spandex",
      thickness: "Medium",
      moq: "200m",
      leadTime: "7-15 days",
    },
    specTable: [
      { label: "Product Type", value: "Holographic Foil 4-Way Stretch Nylon Spandex Mesh Fabric" },
      { label: "Surface Effect", value: "Holographic foil" },
      { label: "Base Fabric", value: "67% Nylon / 33% Spandex" },
      { label: "Stretch", value: "4-Way Stretch" },
      { label: "Width", value: "55–56 in" },
      { label: "Weight", value: "200 GSM" },
      { label: "Color", value: "Black, Blue, Purple" },
      { label: "MOQ", value: "200m" },
      { label: "Yarn Count", value: "75D/30D" },
      { label: "Finishing", value: "Plain dyed, holographic foil" },
      { label: "Pattern / Construction", value: "Knitted mesh" },
      { label: "Typical Applications", value: "Dancewear, Activewear, Stage Costumes, Dresses" },
    ],
    b2bTable: [
      { label: "MOQ", value: "200m" },
      { label: "Supply type", value: "Made to Order" },
      { label: "Sample", value: "Custom samples take 3–5 calendar days to prepare. A customization fee applies and the buyer covers international shipping." },
      { label: "Bulk Lead time", value: "7–15 days after approval of production details" },
      { label: "Available Colors", value: "Black, Blue, Purple" },
      { label: "OEM / ODM", value: "Send a target shade or reference swatch for review" },
      { label: "Testing & Compliance", value: "Specify required tests when requesting a quote" },
      { label: "Package type", value: "Confirm roll length and packing with your quote" },
      { label: "Trade Terms", value: "Confirmed in quotation" },
    ],
    applications: ["Dancewear", "Activewear", "Stage Costumes", "Dresses"],
    inStock: false,
    stockStatus: "Made to Order",
    badge: "3 colors",
    colorCount: 3,
    tags: ["holographic", "metallic-foil", "nylon-spandex", "4-way-stretch", "mesh", "dancewear", "activewear"],
    availableColors: "Black, Blue, Purple",
    sampleNote: "Custom samples take 3–5 calendar days to prepare. A customization fee applies and the buyer covers international shipping.",
    customizationNote: "Send your target color and panel dimensions for review.",
    packaging: "Confirm roll length and packing with your quote",
    tradeTerms: "Confirmed in quotation",
    heroHighlights: ["Holographic Foil", "4-Way Stretch", "67% Nylon / 33% Spandex", "55–56 in Width", "200 GSM", "3 Colors"],
    whyChooseHeading: "Fabric Features",
    whyChoose: [
      { title: "Fine foil finish", desc: "The blue fabric shows small reflective points along the folds. Check a curved panel under the light you plan to use." },
      { title: "Four-way stretch", desc: "The knit stretches across the width and along the length. Test both directions with the intended seam and lining." },
      { title: "Knitted mesh", desc: "A 75D/30D yarn construction gives you a starting point for comparing samples of the same weight." },
    ],
    valueStory: {
      title: "How does the lining affect the look?",
      body: "Place the same swatch over a matching lining and a contrasting one. Stretch both over a curved form and compare the color at the seams and across the center. This simple test helps you choose a lining before cutting a full garment.",
    },
    applicationsHeading: "Recommended Applications",
    buyerApplications: [
      { title: "Dancewear", desc: "Try the mesh over a lined leotard panel. Check the foil at full reach and again when the dancer lowers their arms." },
      { title: "Activewear", desc: "For a sports top, sew a sample with the intended lining and elastic. Compare how the layers stretch at the band." },
      { title: "Stage costumes and dresses", desc: "Drape a sample into the folds planned for the skirt. View it under stage lights from the audience position." },
    ],
    stockDevelopment: [
      { title: "Three color references", desc: "Use black, blue or purple as a starting point. Approve the physical shade before production." },
      { title: "Made to order", desc: "Include the color, required meters and delivery destination in your quotation request." },
    ],
    sampleCta: {
      title: "Compare foil mesh swatches",
      body: "Request a swatch in black, blue or purple to check the foil and coverage over your lining.",
      buttonLabel: "Request a Sample",
    },
    samplePrompt: "Request a swatch in black, blue or purple to check the foil and coverage over your lining.",
    faqList: [
      { question: "Will the mesh need a lining?", answer: "Coverage depends on the shade and how tightly the garment stretches. Hold a sample over the intended lining under direct light before deciding." },
      { question: "What is the fabric composition?", answer: "The knitted mesh is 67% nylon and 33% spandex." },
      { question: "Which colors can I sample?", answer: "Specify black, blue or purple and include a reference if you need a precise shade match." },
      { question: "What is the MOQ for this mesh?", answer: "The made-to-order minimum is 200 meters. Include your color breakdown when requesting a quote." },
    ],
    skuImages: [],
    detailImageAlts: {
      "holographic-foil-stretch-mesh-fabric-detail-1.webp": "Holographic foil mesh color references in black, blue and purple",
    },
    detailImages: ["holographic-foil-stretch-mesh-fabric-detail-1.webp"],
  },

  {
    slug: "black-foil-mesh-lining-fabric",
    metaTitle: "Black Foil Mesh Lining Fabric | 83 GSM | Nixia Fabric",
    metaDesc: "Explore 83 GSM black foil mesh for garment linings and jacket panels. This single-layer polyester warp knit has slight stretch. Request a swatch or quote.",
    title: "Glossy Black Foil Mesh Lining Fabric",
    sku: "H2015030106",
    mainImageUrl: "/images/products/H2015030106/main/black-foil-mesh-lining-fabric-main-1.webp",
    mainImageWebp: "/images/products/H2015030106/main/black-foil-mesh-lining-fabric-main-1.webp",
    mainImageAlt: "Glossy black foil mesh in folds with an enlarged view of the open knit",
    imageList: [
      {
        src: "/images/products/H2015030106/main/black-foil-mesh-lining-fabric-main-1.webp",
        webp: "/images/products/H2015030106/main/black-foil-mesh-lining-fabric-main-1.webp",
        alt: "Glossy black foil mesh in folds with an enlarged view of the open knit",
      },
      {
        src: "/images/products/H2015030106/main/black-foil-mesh-lining-fabric-main-2.webp",
        webp: "/images/products/H2015030106/main/black-foil-mesh-lining-fabric-main-2.webp",
        alt: "Matte black mesh folded over the glossy foil face",
      },
      {
        src: "/images/products/H2015030106/main/black-foil-mesh-lining-fabric-main-3.webp",
        webp: "/images/products/H2015030106/main/black-foil-mesh-lining-fabric-main-3.webp",
        alt: "Light catching the foil along vertical folds in black mesh",
      },
    ],
    galleryMainPath: "/images/products/H2015030106/main/",
    galleryImages: ["black-foil-mesh-lining-fabric-main-1.webp", "black-foil-mesh-lining-fabric-main-2.webp", "black-foil-mesh-lining-fabric-main-3.webp"],
    detailImagePath: "/images/products/H2015030106/detail/",
    video: null,
    shortIntro: "Rows of open mesh catch the light along each fold. This glossy black lining weighs 83 GSM and has a little give for shaped garment panels.",
    fullDescription: "This glossy black foil fabric is an 83 GSM warp-knit mesh made from 100% polyester. It has slight stretch. For a jacket lining, overlap the mesh at a seam and hold it against the outer fabric to see where the double layer changes the shine.",
    specs: {
      width: "59 in",
      weight: "83 GSM",
      baseMaterial: "100% Polyester",
      thickness: "",
      moq: "200m",
      leadTime: "7-15 days",
    },
    specTable: [
      { label: "Product Type", value: "Glossy Black Foil Mesh Lining Fabric" },
      { label: "Surface Effect", value: "Glossy black foil" },
      { label: "Base Fabric", value: "100% Polyester" },
      { label: "Stretch", value: "Slight stretch" },
      { label: "Width", value: "59 in" },
      { label: "Weight", value: "83 GSM" },
      { label: "Color", value: "Glossy Black" },
      { label: "MOQ", value: "200m" },
      { label: "Finishing", value: "Hot-stamped foil" },
      { label: "Pattern / Construction", value: "Single-layer warp knit mesh" },
      { label: "Typical Applications", value: "Garment Linings, Jacket Panels, Headwear" },
    ],
    b2bTable: [
      { label: "MOQ", value: "200m" },
      { label: "Supply type", value: "Made to Order" },
      { label: "Sample", value: "Custom samples take 3–5 calendar days to prepare. A customization fee applies and the buyer covers international shipping." },
      { label: "Bulk Lead time", value: "7–15 days after approval of production details" },
      { label: "Available Colors", value: "Glossy Black" },
      { label: "OEM / ODM", value: "Send your target mesh size and finish for review" },
      { label: "Testing & Compliance", value: "Specify any required tests when requesting a quote" },
      { label: "Package type", value: "Confirm roll length and packing with your quote" },
      { label: "Trade Terms", value: "Confirmed in quotation" },
    ],
    applications: ["Garment Linings", "Jacket Panels", "Headwear"],
    inStock: false,
    stockStatus: "Made to Order",
    badge: "83 GSM",
    colorCount: 1,
    tags: ["foil", "metallic", "black mesh", "polyester", "warp knit", "lining", "hot stamping"],
    availableColors: "Glossy Black",
    sampleNote: "Custom samples take 3–5 calendar days to prepare. A customization fee applies and the buyer covers international shipping.",
    customizationNote: "Send a reference swatch and the intended panel dimensions for review.",
    packaging: "Confirm roll length and packing with your quote",
    tradeTerms: "Confirmed in quotation",
    heroHighlights: ["Glossy Black Foil", "83 GSM", "59 in Width", "100% Polyester", "Open Mesh", "Slight Stretch"],
    whyChooseHeading: "Fabric Features",
    whyChoose: [
      { title: "Open warp knit", desc: "The single layer has rows of elongated openings. A contrasting backing makes the pattern easier to see." },
      { title: "Glossy foil face", desc: "Hot stamping gives the raised strands a metallic shine. The reverse has a more muted finish." },
      { title: "Slight stretch", desc: "The knit has a little give. Pin a swatch to a curved seam to check how it sits against the outer fabric." },
    ],
    valueStory: {
      title: "Which side should face out?",
      body: "For a visible panel, turn the glossy face toward the light. For a jacket lining, sew a short test seam with the shell and check how the reverse feels against the layer underneath.",
    },
    applicationsHeading: "Recommended Applications",
    buyerApplications: [
      { title: "Garment linings", desc: "Place the mesh behind the shell to check whether the foil shows through lighter cloth." },
      { title: "Jacket panels", desc: "Try a strip inside a vent or along a front opening so the finish shows when the jacket moves." },
      { title: "Headwear", desc: "Test a small insert against the crown fabric. Compare the mesh over a dark backing and a light one." },
    ],
    stockDevelopment: [
      { title: "Glossy black", desc: "Review the finish on a physical swatch under the lighting you expect in use." },
      { title: "Made to order", desc: "Include your order quantity and delivery destination in your inquiry." },
    ],
    sampleCta: {
      title: "Try the mesh with your shell fabric",
      body: "Request the 83 GSM black mesh swatch to compare the foil face and reverse against your shell fabric.",
      buttonLabel: "Request a Sample",
    },
    samplePrompt: "Request the 83 GSM black mesh swatch to compare the foil face and reverse against your shell fabric.",
    faqList: [
      { question: "What is the composition and weight?", answer: "This single-layer warp knit is 100% polyester and weighs 83 grams per square meter." },
      { question: "Does this mesh contain graphene?", answer: "The graphene-like description refers to the glossy black appearance. The listed fiber is polyester. No graphene content or heating performance is claimed." },
      { question: "How much does the mesh stretch?", answer: "The mesh has slight stretch. For fitted panels that need four-way stretch, compare a nylon spandex mesh swatch before cutting." },
      { question: "How wide is the mesh?", answer: "The mesh is approximately 59 inches wide. Allow for the edges when planning your cutting layout." },
      { question: "What is the MOQ for the black mesh?", answer: "The minimum order is 200 meters for made-to-order production." },
    ],
    skuImages: [],
    detailImageAlts: {
      "black-foil-mesh-lining-fabric-detail-1.webp": "Close view of elongated mesh openings edged with glossy black foil",
    },
    detailImages: ["black-foil-mesh-lining-fabric-detail-1.webp"],
  },

  {
    slug: "gold-silver-metallic-foil-denim-fabric",
    metaTitle: "Gold and Silver Foil Denim Fabric | Nixia Fabric",
    metaDesc: "Compare gold and silver metallic foil denim for jackets, jeans and skirts. The non-stretch fabric is about 59 inches wide. Request a swatch of either finish.",
    title: "Gold and Silver Metallic Foil Denim Fabric",
    sku: "H2015030107",
    mainImageUrl: "/images/products/H2015030107/main/gold-silver-metallic-foil-denim-fabric-main-1.webp",
    mainImageWebp: "/images/products/H2015030107/main/gold-silver-metallic-foil-denim-fabric-main-1.webp",
    mainImageAlt: "Gold and silver foil denim with close views of both folded edges",
    imageList: [
      {
        src: "/images/products/H2015030107/main/gold-silver-metallic-foil-denim-fabric-main-1.webp",
        webp: "/images/products/H2015030107/main/gold-silver-metallic-foil-denim-fabric-main-1.webp",
        alt: "Gold and silver foil denim with close views of both folded edges",
      },
      {
        src: "/images/products/H2015030107/main/gold-silver-metallic-foil-denim-fabric-main-2.webp",
        webp: "/images/products/H2015030107/main/gold-silver-metallic-foil-denim-fabric-main-2.webp",
        alt: "Gold and silver denim side by side in loose folds",
      },
      {
        src: "/images/products/H2015030107/main/gold-silver-metallic-foil-denim-fabric-main-3.webp",
        webp: "/images/products/H2015030107/main/gold-silver-metallic-foil-denim-fabric-main-3.webp",
        alt: "Folded gold foil denim showing the texture along the edge",
      },
    ],
    galleryMainPath: "/images/products/H2015030107/main/",
    galleryImages: ["gold-silver-metallic-foil-denim-fabric-main-1.webp", "gold-silver-metallic-foil-denim-fabric-main-2.webp", "gold-silver-metallic-foil-denim-fabric-main-3.webp"],
    detailImagePath: "/images/products/H2015030107/detail/",
    video: null,
    shortIntro: "Choose gold or silver for a continuous metallic finish on firm, non-stretch denim. The weave is visible through the foil when the fabric catches the light.",
    fullDescription: "Choose gold or silver metallic foil denim for a non-stretch jacket, skirt or pair of jeans. Each finish follows the grain of the denim. Fold a swatch to the depth of a pocket flap and compare the reflection along the edge with the flat front panel.",
    specs: {
      width: "59 in",
      weight: "To be confirmed",
      baseMaterial: "Denim",
      thickness: "Heavy",
      moq: "200m",
      leadTime: "7-15 days",
    },
    specTable: [
      { label: "Product Type", value: "Gold and Silver Metallic Foil Denim Fabric" },
      { label: "Surface Effect", value: "Allover metallic foil" },
      { label: "Base Fabric", value: "Denim" },
      { label: "Stretch", value: "Non-stretch" },
      { label: "Width", value: "59 in" },
      { label: "Weight", value: "To be confirmed" },
      { label: "Color", value: "Gold, Silver" },
      { label: "MOQ", value: "200m" },
      { label: "Yarn Count", value: "10 × 10" },
      { label: "Finishing", value: "Metallic foil stamping" },
      { label: "Pattern / Construction", value: "Denim" },
      { label: "Typical Applications", value: "Jackets, Jeans, Denim Skirts" },
    ],
    b2bTable: [
      { label: "MOQ", value: "200m" },
      { label: "Supply type", value: "Made to Order" },
      { label: "Sample", value: "Custom samples take 3–5 calendar days to prepare. A customization fee applies and the buyer covers international shipping." },
      { label: "Bulk Lead time", value: "7–15 days after approval of production details" },
      { label: "Available Colors", value: "Gold, Silver" },
      { label: "OEM / ODM", value: "Send a reference cutting or target foil color for review" },
      { label: "Testing & Compliance", value: "Specify any required tests when requesting a quote" },
      { label: "Package type", value: "Confirm roll length and packing with your quote" },
      { label: "Trade Terms", value: "Confirmed in quotation" },
    ],
    applications: ["Jackets", "Jeans", "Denim Skirts"],
    inStock: false,
    stockStatus: "Made to Order",
    badge: "2 colors",
    colorCount: 2,
    tags: ["denim", "metallic", "foil", "gold", "silver", "non-stretch"],
    availableColors: "Gold, Silver",
    sampleNote: "Custom samples take 3–5 calendar days to prepare. A customization fee applies and the buyer covers international shipping.",
    customizationNote: "Send a reference cutting and the target finish for review.",
    packaging: "Confirm roll length and packing with your quote",
    tradeTerms: "Confirmed in quotation",
    heroHighlights: ["Gold or Silver", "Allover Foil", "Non-Stretch Denim", "59 in Width", "10 × 10 Yarn"],
    whyChooseHeading: "Fabric Features",
    whyChoose: [
      { title: "Two finishes", desc: "Compare the warm gold and cool silver swatches next to your garment hardware." },
      { title: "Continuous coverage", desc: "Broad panels show the metallic face clearly. Folds create narrower lines of reflected light." },
      { title: "Non-stretch denim", desc: "Allow movement through the cut of the garment, especially at the knee and elbow." },
    ],
    valueStory: {
      title: "How will a metallic finish look on a coat?",
      body: "Drape a swatch over a rounded shoulder and leave the rest hanging straight. The difference between the curved and flat sections shows where a lapel or sleeve will catch the most light.",
    },
    applicationsHeading: "Recommended Applications",
    buyerApplications: [
      { title: "Jackets", desc: "Compare a large back panel with a narrow lapel before choosing where to use the metallic face." },
      { title: "Jeans", desc: "Check sitting ease with a non-stretch toile before cutting the denim." },
      { title: "Denim Skirts", desc: "Try a straight panel and a flared panel to compare the highlights along the hem." },
    ],
    stockDevelopment: [
      { title: "Color selection", desc: "Request gold and silver cuttings together to compare the shade, weight and stiffness before cutting." },
      { title: "Made to order", desc: "Include the selected shade, required meters and delivery destination with your inquiry." },
    ],
    sampleCta: {
      title: "Compare gold and silver",
      body: "Request gold and silver cuttings together to compare the shade, weight and stiffness before cutting.",
      buttonLabel: "Request a Sample",
    },
    samplePrompt: "Request gold and silver cuttings together to compare the shade, weight and stiffness before cutting.",
    faqList: [
      { question: "Are gold and silver printed on the same cloth?", answer: "They are separate color options. The comparison photos show the two finishes together." },
      { question: "Does this denim stretch?", answer: "The gold and silver denim options are non-stretch. Use a pattern cut for rigid denim." },
      { question: "What are the fiber content and weight?", answer: "The base is denim. Ask for the fiber breakdown and fabric weight for your chosen finish before approving the order." },
      { question: "What is the MOQ for this denim?", answer: "The minimum order is 200 meters for made-to-order production. Please include the meters you need in each shade." },
    ],
    skuImages: [],
    detailImageAlts: {
      "gold-silver-metallic-foil-denim-fabric-detail-1.webp": "Close comparison of gold and silver metallic finishes on denim",
    },
    detailImages: ["gold-silver-metallic-foil-denim-fabric-detail-1.webp"],
  },

  {
    slug: "distressed-foil-washed-cotton-denim",
    metaTitle: "Distressed Foil Denim | 10 oz Cotton Twill | Nixia Fabric",
    metaDesc: "Explore 10 oz washed denim with a broken metallic foil pattern. Compare seven colorways on 100% cotton twill for jackets, hats and garment panels.",
    title: "Distressed Foil Washed Cotton Twill Denim",
    sku: "H2015030108",
    mainImageUrl: "/images/products/H2015030108/main/distressed-foil-washed-cotton-denim-main-1.webp",
    mainImageWebp: "/images/products/H2015030108/main/distressed-foil-washed-cotton-denim-main-1.webp",
    mainImageAlt: "Gold, bronze and turquoise foil patches on washed cotton denim",
    imageList: [
      {
        src: "/images/products/H2015030108/main/distressed-foil-washed-cotton-denim-main-1.webp",
        webp: "/images/products/H2015030108/main/distressed-foil-washed-cotton-denim-main-1.webp",
        alt: "Gold, bronze and turquoise foil patches on washed cotton denim",
      },
      {
        src: "/images/products/H2015030108/main/distressed-foil-washed-cotton-denim-main-2.webp",
        webp: "/images/products/H2015030108/main/distressed-foil-washed-cotton-denim-main-2.webp",
        alt: "Scattered metallic print on folds of blue cotton twill",
      },
      {
        src: "/images/products/H2015030108/main/distressed-foil-washed-cotton-denim-main-3.webp",
        webp: "/images/products/H2015030108/main/distressed-foil-washed-cotton-denim-main-3.webp",
        alt: "Blue twill reverse folded over gold foil denim",
      },
    ],
    galleryMainPath: "/images/products/H2015030108/main/",
    galleryImages: ["distressed-foil-washed-cotton-denim-main-1.webp", "distressed-foil-washed-cotton-denim-main-2.webp", "distressed-foil-washed-cotton-denim-main-3.webp"],
    detailImagePath: "/images/products/H2015030108/detail/",
    video: null,
    shortIntro: "This 10 oz washed cotton twill combines patches of metallic foil with exposed denim. Choose from seven colorways for jackets, caps and contrast panels.",
    fullDescription: "This distressed foil denim pairs a broken metallic pattern with 10 oz washed cotton twill. The base is 100% cotton and comes in seven colorways. Lay a pocket pattern over a larger jacket panel to see how much exposed denim and foil each piece will show.",
    specs: {
      width: "59 in",
      weight: "10 oz",
      baseMaterial: "100% Cotton",
      thickness: "",
      moq: "200m",
      leadTime: "7-15 days",
    },
    specTable: [
      { label: "Product Type", value: "Distressed Foil Washed Cotton Twill Denim" },
      { label: "Surface Effect", value: "Distressed metallic foil print" },
      { label: "Base Fabric", value: "100% Cotton" },
      { label: "Stretch", value: "To be confirmed" },
      { label: "Width", value: "59 in" },
      { label: "Weight", value: "10 oz" },
      { label: "Color", value: "7 colorways" },
      { label: "MOQ", value: "200m" },
      { label: "Yarn Count", value: "10 × 10" },
      { label: "Density", value: "80 × 60" },
      { label: "Finishing", value: "Washed, metallic foil print" },
      { label: "Pattern / Construction", value: "Twill denim" },
      { label: "Typical Applications", value: "Jackets, Headwear, Garment Panels" },
    ],
    b2bTable: [
      { label: "MOQ", value: "200m" },
      { label: "Supply type", value: "Made to Order" },
      { label: "Sample", value: "Custom samples take 3–5 calendar days to prepare. A customization fee applies and the buyer covers international shipping." },
      { label: "Bulk Lead time", value: "7–15 days after approval of production details" },
      { label: "Available Colors", value: "7 colorways" },
      { label: "OEM / ODM", value: "Send a reference cutting or target foil color for review" },
      { label: "Testing & Compliance", value: "Specify any required tests when requesting a quote" },
      { label: "Package type", value: "Confirm roll length and packing with your quote" },
      { label: "Trade Terms", value: "Confirmed in quotation" },
    ],
    applications: ["Jackets", "Headwear", "Garment Panels"],
    inStock: false,
    stockStatus: "Made to Order",
    badge: "7 colors",
    colorCount: 7,
    tags: ["denim", "metallic", "foil", "cotton", "washed twill", "distressed"],
    availableColors: "7 colorways",
    sampleNote: "Custom samples take 3–5 calendar days to prepare. A customization fee applies and the buyer covers international shipping.",
    customizationNote: "Send a reference cutting and the target finish for review.",
    packaging: "Confirm roll length and packing with your quote",
    tradeTerms: "Confirmed in quotation",
    heroHighlights: ["10 oz Denim", "100% Cotton", "Washed Twill", "7 Colorways", "59 in Width"],
    whyChooseHeading: "Fabric Features",
    whyChoose: [
      { title: "Broken foil pattern", desc: "The printed patches vary in size and coverage, giving each small cut a different balance of foil and denim." },
      { title: "Cotton twill", desc: "The diagonal weave shows through the gaps in the print. Turn a swatch over to see the plain reverse." },
      { title: "Seven colorways", desc: "The photos show selected finishes. Request the color card to compare all seven." },
    ],
    valueStory: {
      title: "How much of the print will fit on a cap?",
      body: "Cut a paper window the size of one crown panel. Slide it over a large fabric sample and compare several positions. A small panel may show a dense metallic patch or mostly blue twill.",
    },
    applicationsHeading: "Recommended Applications",
    buyerApplications: [
      { title: "Jackets", desc: "Try the print across a back yoke and compare it with the full back panel." },
      { title: "Headwear", desc: "Check several crown pieces together before cutting a set of caps." },
      { title: "Garment Panels", desc: "Use a cuff or pocket template to pick the balance of foil and exposed twill." },
    ],
    stockDevelopment: [
      { title: "Color selection", desc: "Ask for a seven-color card and a larger cutting of your preferred finish to check the print at garment scale." },
      { title: "Made to order", desc: "Include the selected shade, required meters and delivery destination with your inquiry." },
    ],
    sampleCta: {
      title: "Review the foil coverage",
      body: "Ask for a seven-color card and a larger cutting of your preferred finish to check the print at garment scale.",
      buttonLabel: "Request a Sample",
    },
    samplePrompt: "Ask for a seven-color card and a larger cutting of your preferred finish to check the print at garment scale.",
    faqList: [
      { question: "What is the denim weight?", answer: "This washed cotton twill is listed at 10 oz." },
      { question: "How many colorways can I compare?", answer: "There are seven colorways. Request the full card if you need to match a specific metallic shade." },
      { question: "Is the cotton twill stretchy?", answer: "Stretch has not been specified. Check a cutting in both directions before choosing a fitted pattern." },
      { question: "What is the MOQ for this denim?", answer: "The minimum order is 200 meters for made-to-order production. Please include the meters you need in each shade." },
    ],
    skuImages: [],
    detailImageAlts: {
      "distressed-foil-washed-cotton-denim-detail-1.webp": "Reverse of the twill beside two distressed foil finishes",
    },
    detailImages: ["distressed-foil-washed-cotton-denim-detail-1.webp"],
  },

  {
    slug: "iridescent-star-foil-washed-denim",
    metaTitle: "Iridescent Star Foil Denim Fabric | 280 GSM | Nixia Fabric",
    metaDesc: "Explore 280 GSM washed denim with iridescent foil stars for jackets and shirts. Choose light blue, medium blue, dark blue or black in a non-stretch blend.",
    title: "Iridescent Star Foil Washed Denim Fabric",
    sku: "H2015030109",
    mainImageUrl: "/images/products/H2015030109/main/iridescent-star-foil-washed-denim-main-1.webp",
    mainImageWebp: "/images/products/H2015030109/main/iridescent-star-foil-washed-denim-main-1.webp",
    mainImageAlt: "Folded star foil denim with four swatches in light blue, medium blue, dark blue and black",
    imageList: [
      {
        src: "/images/products/H2015030109/main/iridescent-star-foil-washed-denim-main-1.webp",
        webp: "/images/products/H2015030109/main/iridescent-star-foil-washed-denim-main-1.webp",
        alt: "Folded star foil denim with four swatches in light blue, medium blue, dark blue and black",
      },
      {
        src: "/images/products/H2015030109/main/iridescent-star-foil-washed-denim-main-2.webp",
        webp: "/images/products/H2015030109/main/iridescent-star-foil-washed-denim-main-2.webp",
        alt: "Iridescent stars across three blue denim shades",
      },
      {
        src: "/images/products/H2015030109/main/iridescent-star-foil-washed-denim-main-3.webp",
        webp: "/images/products/H2015030109/main/iridescent-star-foil-washed-denim-main-3.webp",
        alt: "Light and dark washed denim showing solid and outlined foil stars",
      },
    ],
    galleryMainPath: "/images/products/H2015030109/main/",
    galleryImages: ["iridescent-star-foil-washed-denim-main-1.webp", "iridescent-star-foil-washed-denim-main-2.webp", "iridescent-star-foil-washed-denim-main-3.webp"],
    detailImagePath: "/images/products/H2015030109/detail/",
    video: null,
    shortIntro: "Small foil stars shift from pink to green and gold as the light moves. Choose a light, medium or dark blue wash, or a black base for stronger contrast.",
    fullDescription: "Filled and outlined stars shift color across this 280 GSM iridescent star foil denim. The non-stretch base contains 70% cotton and 30% polyester. For a jacket, allow ease at the shoulder and check where the stars fall along the sleeve seam.",
    specs: {
      width: "59 in",
      weight: "280 GSM",
      baseMaterial: "70% Cotton / 30% Polyester",
      thickness: "Medium",
      moq: "200m",
      leadTime: "7-15 days",
    },
    specTable: [
      { label: "Product Type", value: "Iridescent Star Foil Washed Denim Fabric" },
      { label: "Surface Effect", value: "Iridescent foil stars" },
      { label: "Base Fabric", value: "70% Cotton / 30% Polyester" },
      { label: "Stretch", value: "Non-stretch" },
      { label: "Width", value: "59 in" },
      { label: "Weight", value: "280 GSM" },
      { label: "Color", value: "Light Blue, Medium Blue, Dark Blue, Black" },
      { label: "MOQ", value: "200m" },
      { label: "Yarn Count", value: "10 × 10" },
      { label: "Density", value: "80 × 50" },
      { label: "Finishing", value: "Washed, iridescent foil print" },
      { label: "Pattern / Construction", value: "Star print on denim" },
      { label: "Typical Applications", value: "Jackets, Shirts, Denim Skirts" },
    ],
    b2bTable: [
      { label: "MOQ", value: "200m" },
      { label: "Supply type", value: "Made to Order" },
      { label: "Sample", value: "Custom samples take 3–5 calendar days to prepare. A customization fee applies and the buyer covers international shipping." },
      { label: "Bulk Lead time", value: "7–15 days after approval of production details" },
      { label: "Available Colors", value: "Light Blue, Medium Blue, Dark Blue, Black" },
      { label: "OEM / ODM", value: "Send a reference cutting or target foil color for review" },
      { label: "Testing & Compliance", value: "Specify any required tests when requesting a quote" },
      { label: "Package type", value: "Confirm roll length and packing with your quote" },
      { label: "Trade Terms", value: "Confirmed in quotation" },
    ],
    applications: ["Jackets", "Shirts", "Denim Skirts"],
    inStock: false,
    stockStatus: "Made to Order",
    badge: "4 colors",
    colorCount: 4,
    tags: ["denim", "metallic", "foil", "iridescent", "star print", "cotton blend", "non-stretch"],
    availableColors: "Light Blue, Medium Blue, Dark Blue, Black",
    sampleNote: "Custom samples take 3–5 calendar days to prepare. A customization fee applies and the buyer covers international shipping.",
    customizationNote: "Send a reference cutting and the target finish for review.",
    packaging: "Confirm roll length and packing with your quote",
    tradeTerms: "Confirmed in quotation",
    heroHighlights: ["Iridescent Stars", "280 GSM", "4 Colors", "Non-Stretch", "59 in Width"],
    whyChooseHeading: "Fabric Features",
    whyChoose: [
      { title: "Two star shapes", desc: "Solid stars and fine outlines share the same print, with small points of foil between them." },
      { title: "Four denim shades", desc: "The print blends into the lighter wash and stands out against dark blue and black." },
      { title: "280 GSM blend", desc: "The non-stretch fabric combines 70% cotton and 30% polyester." },
    ],
    valueStory: {
      title: "Which base gives the stars more contrast?",
      body: "Place light blue and black cuttings side by side. Look at both from arm’s length, then turn them slightly. The dark ground makes the smaller outlines easier to pick out, while the light wash gives a subtler effect.",
    },
    applicationsHeading: "Recommended Applications",
    buyerApplications: [
      { title: "Jackets", desc: "Compare the stars across a shoulder yoke and the larger back panel." },
      { title: "Shirts", desc: "Check the placement of the larger stars along a placket or cuff." },
      { title: "Denim Skirts", desc: "Check the star spacing around pockets and allow enough ease at the hips." },
    ],
    stockDevelopment: [
      { title: "Color selection", desc: "Compare the same star print on light blue, medium blue, dark blue and black denim." },
      { title: "Made to order", desc: "Include the selected shade, required meters and delivery destination with your inquiry." },
    ],
    sampleCta: {
      title: "Compare four denim shades",
      body: "Compare the same star print on light blue, medium blue, dark blue and black denim.",
      buttonLabel: "Request a Sample",
    },
    samplePrompt: "Compare the same star print on light blue, medium blue, dark blue and black denim.",
    faqList: [
      { question: "What is the fabric composition?", answer: "The denim is 70% cotton and 30% polyester. It weighs 280 GSM." },
      { question: "Does the star denim stretch?", answer: "No. Choose a pattern for non-stretch denim and allow room for movement." },
      { question: "Which colors are available?", answer: "Light blue, medium blue, dark blue and black are available for comparison. The star foil changes color with the angle of the light." },
      { question: "What is the MOQ for this denim?", answer: "The minimum order is 200 meters for made-to-order production. Please include the meters you need in each shade." },
    ],
    skuImages: [],
    detailImageAlts: {
      "iridescent-star-foil-washed-denim-detail-1.webp": "Four shades of star foil denim shown at close range",
    },
    detailImages: ["iridescent-star-foil-washed-denim-detail-1.webp"],
  },

  {
    "slug": "clear-holographic-foil-dot-nylon-spandex",
    "metaTitle": "Holographic Foil Dot Nylon Spandex | 220 GSM | Nixia Fabric",
    "metaDesc": "Explore 220 GSM nylon spandex with clear holographic foil dots and four-way stretch for leotards, dancewear and skating dresses. Request a color swatch.",
    "title": "Clear Holographic Foil Dot Nylon Spandex Fabric",
    "sku": "H2015030110",
    "mainImageUrl": "/images/products/H2015030110/main/clear-holographic-foil-dot-nylon-spandex-main-1.webp",
    "mainImageWebp": "/images/products/H2015030110/main/clear-holographic-foil-dot-nylon-spandex-main-1.webp",
    "mainImageAlt": "Pink nylon spandex with fine holographic foil dots and a strip of color samples",
    "imageList": [
      {
        "src": "/images/products/H2015030110/main/clear-holographic-foil-dot-nylon-spandex-main-1.webp",
        "webp": "/images/products/H2015030110/main/clear-holographic-foil-dot-nylon-spandex-main-1.webp",
        "alt": "Pink nylon spandex with fine holographic foil dots and a strip of color samples"
      },
      {
        "src": "/images/products/H2015030110/main/clear-holographic-foil-dot-nylon-spandex-main-2.webp",
        "webp": "/images/products/H2015030110/main/clear-holographic-foil-dot-nylon-spandex-main-2.webp",
        "alt": "Close view of the clear foil dots on folded fuchsia fabric"
      },
      {
        "src": "/images/products/H2015030110/main/clear-holographic-foil-dot-nylon-spandex-main-3.webp",
        "webp": "/images/products/H2015030110/main/clear-holographic-foil-dot-nylon-spandex-main-3.webp",
        "alt": "Ten base colors for holographic dot fabric, from white and gold to navy and black"
      },
      {
        "src": "/images/products/H2015030110/main/clear-holographic-foil-dot-nylon-spandex-main-4.webp",
        "webp": "/images/products/H2015030110/main/clear-holographic-foil-dot-nylon-spandex-main-4.webp",
        "alt": "Pink foil dot knit stretched across its width by hand"
      }
    ],
    "galleryMainPath": "/images/products/H2015030110/main/",
    "galleryImages": [
      "clear-holographic-foil-dot-nylon-spandex-main-1.webp",
      "clear-holographic-foil-dot-nylon-spandex-main-2.webp",
      "clear-holographic-foil-dot-nylon-spandex-main-3.webp",
      "clear-holographic-foil-dot-nylon-spandex-main-4.webp"
    ],
    "detailImagePath": "/images/products/H2015030110/detail/",
    "video": null,
    "shortIntro": "Fine holographic dots catch the light as the fabric moves. The 220 GSM four-way stretch knit suits fitted leotards and skating dresses.",
    "fullDescription": "Small, evenly spaced foil dots leave the base color visible between reflections. The 80% nylon and 20% spandex interlock stretches along both the length and width. For a two-tone costume, pair a dotted bodice with a plain sleeve and compare the colors under stage lighting.",
    "specs": {
      "width": "58–60 inches",
      "weight": "220 GSM",
      "baseMaterial": "80% Nylon, 20% Spandex",
      "thickness": "Medium",
      "moq": "50m Stock / 200m Custom",
      "leadTime": "3–5 days for confirmed stock"
    },
    "specTable": [
      {
        "label": "Surface Effect",
        "value": "Clear holographic foil dots"
      },
      {
        "label": "Base Fabric",
        "value": "80% Nylon, 20% Spandex"
      },
      {
        "label": "Construction",
        "value": "Interlock knit"
      },
      {
        "label": "Yarn Count",
        "value": "40D"
      },
      {
        "label": "Stretch",
        "value": "4-way stretch"
      },
      {
        "label": "Width",
        "value": "58–60 inches (147–152 cm)"
      },
      {
        "label": "Weight",
        "value": "220 GSM"
      },
      {
        "label": "Color",
        "value": "10+ stock colors, subject to availability. Custom base colors on request."
      },
      {
        "label": "MOQ",
        "value": "50m Stock / 200m Custom"
      },
      {
        "label": "Typical Applications",
        "value": "Gymnastics Leotards, Dancewear, Figure Skating Dresses"
      }
    ],
    "b2bTable": [
      {
        "label": "MOQ",
        "value": "50m Stock / 200m Custom"
      },
      {
        "label": "Supply type",
        "value": "Stock and custom colors"
      },
      {
        "label": "Sample",
        "value": "Standard stock swatches are free. Allow 1–3 working days for preparation. The buyer pays international shipping."
      },
      {
        "label": "Bulk Lead time",
        "value": "Stock dispatch in 3–5 days after confirmation. Custom production takes 7–15 days."
      },
      {
        "label": "Available Colors",
        "value": "10+ stock colors, subject to availability. Custom base colors on request."
      },
      {
        "label": "OEM / ODM",
        "value": "Send a color reference for matching."
      }
    ],
    "applications": [
      "Gymnastics Leotards",
      "Dancewear",
      "Figure Skating Dresses"
    ],
    "inStock": true,
    "stockStatus": "In-Stock",
    "badge": "10+ colors",
    "tags": [
      "holographic",
      "foil-dot",
      "nylon-spandex",
      "4-way-stretch",
      "dancewear",
      "gymnastics"
    ],
    "availableColors": "10+ stock colors, subject to availability. Custom base colors on request.",
    "sampleNote": "Standard stock swatches are free. Allow 1–3 working days for preparation. The buyer pays international shipping.",
    "customizationNote": "Send a swatch or color reference for a custom base color. Custom orders start at 200 meters.",
    "packaging": "Confirm roll length and packing with your quote.",
    "tradeTerms": "Confirmed in quotation",
    "heroHighlights": [
      "Clear Foil Dots",
      "4-Way Stretch",
      "220 GSM",
      "58–60 in Width",
      "10+ Colors"
    ],
    "whyChooseHeading": "Fabric Features",
    "whyChoose": [
      {
        "title": "Fine dot pattern",
        "desc": "Regular rows of small dots create separate points of light across the knit."
      },
      {
        "title": "Four-way stretch",
        "desc": "The interlock stretches across the body and along the torso."
      },
      {
        "title": "Color selection",
        "desc": "Compare a bright base with a dark one to see how the contrast changes."
      }
    ],
    "valueStory": {
      "title": "How will the dots look in motion?",
      "body": "Drape a swatch over a curved surface and turn it under a fixed light. Step back to the audience distance to see how the individual dots blend into a shimmer."
    },
    "applicationsHeading": "Recommended Applications",
    "buyerApplications": [
      {
        "title": "Gymnastics Leotards",
        "desc": "Check coverage with the torso panel stretched to the intended fit."
      },
      {
        "title": "Dancewear",
        "desc": "Use the dotted fabric on a bodice or side panel alongside a solid knit."
      },
      {
        "title": "Figure Skating Dresses",
        "desc": "Compare the reflections on a fitted sleeve and a softly draped skirt."
      }
    ],
    "stockDevelopment": [
      {
        "title": "Stock shades",
        "desc": "Tell us the shade and meterage so we can check the current lot."
      },
      {
        "title": "Custom colors",
        "desc": "Send a reference swatch and your target quantity for color matching."
      }
    ],
    "sampleCta": {
      "title": "Compare foil dot colors",
      "body": "Tell us which shades you want to compare and where to send the swatches.",
      "buttonLabel": "Request a Sample"
    },
    "samplePrompt": "Request two base colors to compare under stage lighting.",
    "faqList": [
      {
        "question": "Is the fabric itself transparent?",
        "answer": "Clear describes the foil dots. The base is a colored interlock knit. Check opacity on a stretched swatch with your intended lining."
      },
      {
        "question": "How does this differ from shattered glass foil?",
        "answer": "This 220 GSM knit has regularly spaced dots. Our 200 GSM shattered glass style has a more angular reflective pattern."
      }
    ],
    "skuImages": [],
    "detailImageAlts": {},
    "detailImages": []
  },
  {
    slug: "iridescent-snakeskin-foil-spandex",
    metaTitle: "Iridescent Snakeskin Foil Stretch Fabric | Nixia Fabric",
    metaDesc: "165 GSM, 160 cm wide. Iridescent scales with dark outlines for swimwear and fitted dresses. Request a swatch and a quote for orders from 200 meters.",
    title: "Iridescent Snakeskin Foil Stretch Fabric",
    sku: "H2015030111",
    mainImageUrl: "/images/products/H2015030111/main/1.webp",
    mainImageWebp: "/images/products/H2015030111/main/1.webp",
    mainImageAlt: "Silver iridescent scales gathered into soft folds",
    imageList: [{"src": "/images/products/H2015030111/main/1.webp", "webp": "/images/products/H2015030111/main/1.webp", "alt": "Silver iridescent scales gathered into soft folds"}, {"src": "/images/products/H2015030111/main/2.webp", "webp": "/images/products/H2015030111/main/2.webp", "alt": "Close view of blue and pink reflections across the scale pattern"}, {"src": "/images/products/H2015030111/main/3.webp", "webp": "/images/products/H2015030111/main/3.webp", "alt": "Silver face folded over a dark reverse"}, {"src": "/images/products/H2015030111/main/4.webp", "webp": "/images/products/H2015030111/main/4.webp", "alt": "Large and small scale rows along a folded edge"}],
    galleryMainPath: "/images/products/H2015030111/main/",
    galleryImages: ["1.webp", "2.webp", "3.webp", "4.webp"],
    detailImagePath: "/images/products/H2015030111/detail/",
    video: null,
    shortIntro: "Large scales taper into fine rows across the silver surface. Dark outlines keep the snakeskin pattern visible as the foil shifts from pale blue to pink.",
    fullDescription: "The 160 cm width gives pattern cutters room to position a row of large scales down a fitted panel. Check the direction of stretch before placing the pattern.",
    specs: {"width": "160 cm", "weight": "165 GSM", "baseMaterial": "95% Polyester, 5% Spandex", "thickness": "", "moq": "200m", "leadTime": "7-15 days"},
    specTable: [{"label": "Surface Effect", "value": "Iridescent scales with dark outlines"}, {"label": "Base Fabric", "value": "95% Polyester, 5% Spandex"}, {"label": "Width", "value": "160 cm"}, {"label": "Weight", "value": "165 GSM"}, {"label": "Stretch", "value": "Stretch, confirm direction by sample"}, {"label": "Color", "value": "Silver and black options"}, {"label": "MOQ", "value": "200m"}, {"label": "Typical Applications", "value": "Swimwear, Fitted Dresses, Stage Costumes"}],
    b2bTable: [{"label": "MOQ", "value": "200m"}, {"label": "Supply type", "value": "Made to order"}, {"label": "Sample", "value": "Custom samples take 3–5 calendar days to prepare. A sample fee applies and the buyer covers international shipping."}, {"label": "Bulk Lead time", "value": "7–15 days after production details are confirmed"}, {"label": "Available Colors", "value": "Silver and black options"}, {"label": "OEM / ODM", "value": "Send a cutting or color reference with the required meters for a feasibility check."}],
    applications: ["Swimwear", "Fitted Dresses", "Stage Costumes"],
    inStock: false,
    stockStatus: "Made to Order",
    badge: "165 GSM",
    tags: ["iridescent", "snakeskin", "foil", "spandex"],
    availableColors: "Silver and black options",
    sampleNote: "Custom samples take 3–5 calendar days to prepare. A sample fee applies and the buyer covers international shipping.",
    customizationNote: "Send a cutting or color reference with the required meters for a feasibility check.",
    packaging: "Confirm roll length and packing with your quote.",
    tradeTerms: "Confirmed in quotation",
    heroHighlights: ["Iridescent scales with dark outlines", "95% Polyester, 5% Spandex", "160 cm Width", "165 GSM"],
    whyChooseHeading: "Fabric Features",
    whyChoose: [{"title": "Scale direction", "desc": "The larger scales form a stripe that can run down a sleeve or a side seam."}, {"title": "Stretch allowance", "desc": "Use a marked 10 cm square to measure the extension needed for your pattern in each direction."}],
    applicationsHeading: "Recommended Applications",
    sampleCta: {"title": "Request a 165 GSM cutting", "body": "Include the color, garment or accessory and delivery destination in your request.", "buttonLabel": "Request a Sample"},
    samplePrompt: "Fold a cutting along the broadest scale row and lay the center front pattern over it.",
    faqList: [{"question": "How does this compare with the 160 GSM snakeskin fabric?", "answer": "This 165 GSM style is 160 cm wide with 5% spandex. The 160 GSM version is 58 inches wide with 8% spandex. Test both at the same garment measurements."}],
    skuImages: [],
    detailImageAlts: {},
    detailImages: [],
  },
  {
    slug: "pearl-dot-foil-dancewear-fabric",
    metaTitle: "Pearl Dot Foil Fabric for Dancewear | Nixia Fabric",
    metaDesc: "180 GSM, 145 cm wide. Fine metallic dots in regular rows for dancewear and evening dresses. Request a swatch and a quote for orders from 200 meters.",
    title: "Pearl Dot Foil Fabric for Dancewear",
    sku: "H2015030112",
    mainImageUrl: "/images/products/H2015030112/main/1.webp",
    mainImageWebp: "/images/products/H2015030112/main/1.webp",
    mainImageAlt: "Champagne fabric draped to show the fine dot finish",
    imageList: [{"src": "/images/products/H2015030112/main/1.webp", "webp": "/images/products/H2015030112/main/1.webp", "alt": "Champagne fabric draped to show the fine dot finish"}, {"src": "/images/products/H2015030112/main/2.webp", "webp": "/images/products/H2015030112/main/2.webp", "alt": "Black fabric with silver highlights on the folds"}, {"src": "/images/products/H2015030112/main/3.webp", "webp": "/images/products/H2015030112/main/3.webp", "alt": "Champagne and dark shades stacked to compare the dot pattern"}, {"src": "/images/products/H2015030112/main/4.webp", "webp": "/images/products/H2015030112/main/4.webp", "alt": "Small foil dots on gathered black fabric"}],
    galleryMainPath: "/images/products/H2015030112/main/",
    galleryImages: ["1.webp", "2.webp", "3.webp", "4.webp"],
    detailImagePath: "/images/products/H2015030112/detail/",
    video: null,
    shortIntro: "Tiny foil dots follow the folds of this 180 GSM polyester spandex fabric. On champagne they give a soft sheen, while on black each point of light stands out.",
    fullDescription: "Use the fine repeat on narrow bodice panels or let it run across a gathered skirt. The base contains 5% spandex. Check stretch and recovery in both directions before cutting a fitted garment.",
    specs: {"width": "145 cm", "weight": "180 GSM", "baseMaterial": "95% Polyester, 5% Spandex", "thickness": "", "moq": "200m", "leadTime": "7-15 days"},
    specTable: [{"label": "Surface Effect", "value": "Fine metallic dots in regular rows"}, {"label": "Base Fabric", "value": "95% Polyester, 5% Spandex"}, {"label": "Width", "value": "145 cm"}, {"label": "Weight", "value": "180 GSM"}, {"label": "Stretch", "value": "5% spandex, confirm stretch by sample"}, {"label": "Color", "value": "Champagne and black shown"}, {"label": "MOQ", "value": "200m"}, {"label": "Typical Applications", "value": "Dancewear, Evening Dresses, Skirts"}],
    b2bTable: [{"label": "MOQ", "value": "200m"}, {"label": "Supply type", "value": "Made to order"}, {"label": "Sample", "value": "Custom samples take 3–5 calendar days to prepare. A sample fee applies and the buyer covers international shipping."}, {"label": "Bulk Lead time", "value": "7–15 days after production details are confirmed"}, {"label": "Available Colors", "value": "Champagne and black shown"}, {"label": "OEM / ODM", "value": "Send a cutting or color reference with the required meters for a feasibility check."}],
    applications: ["Dancewear", "Evening Dresses", "Skirts"],
    inStock: false,
    stockStatus: "Made to Order",
    badge: "180 GSM",
    tags: ["pearl", "dot", "foil", "dancewear", "fabric"],
    availableColors: "Champagne and black shown",
    sampleNote: "Custom samples take 3–5 calendar days to prepare. A sample fee applies and the buyer covers international shipping.",
    customizationNote: "Send a cutting or color reference with the required meters for a feasibility check.",
    packaging: "Confirm roll length and packing with your quote.",
    tradeTerms: "Confirmed in quotation",
    heroHighlights: ["Fine metallic dots in regular rows", "95% Polyester, 5% Spandex", "145 cm Width", "180 GSM"],
    whyChooseHeading: "Fabric Features",
    whyChoose: [{"title": "Fine repeat", "desc": "The small repeat lets several rows of dots fit on a narrow strap."}, {"title": "Base color", "desc": "Use the darker sample to check how much of the base shows between dots at the shoulder."}],
    applicationsHeading: "Recommended Applications",
    sampleCta: {"title": "Request a 180 GSM cutting", "body": "Include the color, garment or accessory and delivery destination in your request.", "buttonLabel": "Request a Sample"},
    samplePrompt: "Set a black and a champagne swatch beside the same trim to judge the contrast.",
    faqList: [{"question": "Does the pearl finish contain silk or attached beads?", "answer": "The base is 95% polyester and 5% spandex. The pearl effect comes from small foil dots applied to the surface."}],
    skuImages: [],
    detailImageAlts: {},
    detailImages: [],
  },
  {
    slug: "metallic-herringbone-stretch-mesh",
    metaTitle: "Metallic Herringbone Stretch Mesh Fabric | Nixia Fabric",
    metaDesc: "160 GSM, 145 cm wide. All-over foil on herringbone mesh for stage costumes and evening dresses. Request a swatch and a quote for orders from 200 meters.",
    title: "Metallic Herringbone Stretch Mesh Fabric",
    sku: "H2015030113",
    mainImageUrl: "/images/products/H2015030113/main/1.webp",
    mainImageWebp: "/images/products/H2015030113/main/1.webp",
    mainImageAlt: "Blue metallic mesh arranged in a spiral",
    imageList: [{"src": "/images/products/H2015030113/main/1.webp", "webp": "/images/products/H2015030113/main/1.webp", "alt": "Blue metallic mesh arranged in a spiral"}, {"src": "/images/products/H2015030113/main/2.webp", "webp": "/images/products/H2015030113/main/2.webp", "alt": "Blue and bronze mesh with raised herringbone ribs"}, {"src": "/images/products/H2015030113/main/3.webp", "webp": "/images/products/H2015030113/main/3.webp", "alt": "Overlapping colored samples showing the chevron repeat"}, {"src": "/images/products/H2015030113/main/4.webp", "webp": "/images/products/H2015030113/main/4.webp", "alt": "Green metallic mesh folded to show the open structure"}],
    galleryMainPath: "/images/products/H2015030113/main/",
    galleryImages: ["1.webp", "2.webp", "3.webp", "4.webp"],
    detailImagePath: "/images/products/H2015030113/detail/",
    video: null,
    shortIntro: "Alternating diagonal ribs form a continuous chevron on this 160 GSM stretch mesh. The foil catches on the raised rows, tracing the direction of the weave-like pattern.",
    fullDescription: "Use the V-shaped rows to frame a neckline or follow the length of an overlay. The openings let the backing color show through, so choose the lining together with the mesh.",
    specs: {"width": "145 cm", "weight": "160 GSM", "baseMaterial": "95% Polyester, 5% Spandex", "thickness": "", "moq": "200m", "leadTime": "7-15 days"},
    specTable: [{"label": "Surface Effect", "value": "All-over foil on herringbone mesh"}, {"label": "Base Fabric", "value": "95% Polyester, 5% Spandex"}, {"label": "Width", "value": "145 cm"}, {"label": "Weight", "value": "160 GSM"}, {"label": "Stretch", "value": "Stretch mesh"}, {"label": "Color", "value": "Blue, gold, green and other shades shown"}, {"label": "MOQ", "value": "200m"}, {"label": "Typical Applications", "value": "Stage Costumes, Evening Dresses, Decorative Overlays"}],
    b2bTable: [{"label": "MOQ", "value": "200m"}, {"label": "Supply type", "value": "Made to order"}, {"label": "Sample", "value": "Custom samples take 3–5 calendar days to prepare. A sample fee applies and the buyer covers international shipping."}, {"label": "Bulk Lead time", "value": "7–15 days after production details are confirmed"}, {"label": "Available Colors", "value": "Blue, gold, green and other shades shown"}, {"label": "OEM / ODM", "value": "Send a cutting or color reference with the required meters for a feasibility check."}],
    applications: ["Stage Costumes", "Evening Dresses", "Decorative Overlays"],
    inStock: false,
    stockStatus: "Made to Order",
    badge: "160 GSM",
    tags: ["metallic", "herringbone", "stretch", "mesh", "foil"],
    availableColors: "Blue, gold, green and other shades shown",
    sampleNote: "Custom samples take 3–5 calendar days to prepare. A sample fee applies and the buyer covers international shipping.",
    customizationNote: "Send a cutting or color reference with the required meters for a feasibility check.",
    packaging: "Confirm roll length and packing with your quote.",
    tradeTerms: "Confirmed in quotation",
    heroHighlights: ["All-over foil on herringbone mesh", "95% Polyester, 5% Spandex", "145 cm Width", "160 GSM"],
    whyChooseHeading: "Fabric Features",
    whyChoose: [{"title": "Directional ribs", "desc": "Rotate a sample by 90 degrees to compare vertical and horizontal chevrons."}, {"title": "Open structure", "desc": "A contrasting backing brings out the spaces between the metallic rows."}],
    applicationsHeading: "Recommended Applications",
    sampleCta: {"title": "Request a 160 GSM cutting", "body": "Include the color, garment or accessory and delivery destination in your request.", "buttonLabel": "Request a Sample"},
    samplePrompt: "Layer the mesh over both a matching and a contrasting lining to compare the openings.",
    faqList: [{"question": "How can I align the chevrons at a seam?", "answer": "Mark the tip of a V on each stitch line. Baste the panels together and check the repeat with the mesh relaxed before sewing the seam."}],
    skuImages: [],
    detailImageAlts: {},
    detailImages: [],
  },
  {
    slug: "lightweight-leopard-foil-polyester",
    metaTitle: "Lightweight Leopard Print Foil Fabric | Nixia Fabric",
    metaDesc: "105 GSM, 145 cm wide. Washed metallic leopard print for evening dresses and stage costumes. Request a swatch and a quote for orders from 200 meters.",
    title: "Lightweight Leopard Print Foil Fabric",
    sku: "H2015030114",
    mainImageUrl: "/images/products/H2015030114/main/1.webp",
    mainImageWebp: "/images/products/H2015030114/main/1.webp",
    mainImageAlt: "Gold and black leopard print folded back at one edge",
    imageList: [{"src": "/images/products/H2015030114/main/1.webp", "webp": "/images/products/H2015030114/main/1.webp", "alt": "Gold and black leopard print folded back at one edge"}, {"src": "/images/products/H2015030114/main/2.webp", "webp": "/images/products/H2015030114/main/2.webp", "alt": "Blue violet leopard print hanging in loose folds"}, {"src": "/images/products/H2015030114/main/3.webp", "webp": "/images/products/H2015030114/main/3.webp", "alt": "Close view of metallic spots on contrasting grounds"}, {"src": "/images/products/H2015030114/main/4.webp", "webp": "/images/products/H2015030114/main/4.webp", "alt": "Several leopard foil shades laid side by side"}],
    galleryMainPath: "/images/products/H2015030114/main/",
    galleryImages: ["1.webp", "2.webp", "3.webp", "4.webp"],
    detailImagePath: "/images/products/H2015030114/detail/",
    video: null,
    shortIntro: "Dark rosettes surround warm metallic centers on a lightweight 105 GSM polyester base. The washed finish gives the leopard print a mottled sheen.",
    fullDescription: "The pattern reads differently on a flat panel and in deep folds. For a flowing skirt, hang a cutting beside the bodice fabric to see which colors remain visible in motion.",
    specs: {"width": "145 cm", "weight": "105 GSM", "baseMaterial": "100% Polyester", "thickness": "", "moq": "200m", "leadTime": "7-15 days"},
    specTable: [{"label": "Surface Effect", "value": "Washed metallic leopard print"}, {"label": "Base Fabric", "value": "100% Polyester"}, {"label": "Width", "value": "145 cm"}, {"label": "Weight", "value": "105 GSM"}, {"label": "Stretch", "value": "Confirm by sample"}, {"label": "Color", "value": "Gold, blue and plum tones shown"}, {"label": "MOQ", "value": "200m"}, {"label": "Typical Applications", "value": "Evening Dresses, Stage Costumes, Skirts"}],
    b2bTable: [{"label": "MOQ", "value": "200m"}, {"label": "Supply type", "value": "Made to order"}, {"label": "Sample", "value": "Custom samples take 3–5 calendar days to prepare. A sample fee applies and the buyer covers international shipping."}, {"label": "Bulk Lead time", "value": "7–15 days after production details are confirmed"}, {"label": "Available Colors", "value": "Gold, blue and plum tones shown"}, {"label": "OEM / ODM", "value": "Send a cutting or color reference with the required meters for a feasibility check."}],
    applications: ["Evening Dresses", "Stage Costumes", "Skirts"],
    inStock: false,
    stockStatus: "Made to Order",
    badge: "105 GSM",
    tags: ["lightweight", "leopard", "foil", "polyester"],
    availableColors: "Gold, blue and plum tones shown",
    sampleNote: "Custom samples take 3–5 calendar days to prepare. A sample fee applies and the buyer covers international shipping.",
    customizationNote: "Send a cutting or color reference with the required meters for a feasibility check.",
    packaging: "Confirm roll length and packing with your quote.",
    tradeTerms: "Confirmed in quotation",
    heroHighlights: ["Washed metallic leopard print", "100% Polyester", "145 cm Width", "105 GSM"],
    whyChooseHeading: "Fabric Features",
    whyChoose: [{"title": "Irregular rosettes", "desc": "Keep a whole rosette at the center of a small accent panel to make the motif easy to read."}, {"title": "Lightweight base", "desc": "At 105 GSM, several folds can fit into a narrow skirt section. Test the gathers with the chosen lining."}],
    applicationsHeading: "Recommended Applications",
    sampleCta: {"title": "Request a 105 GSM cutting", "body": "Include the color, garment or accessory and delivery destination in your request.", "buttonLabel": "Request a Sample"},
    samplePrompt: "Place a paper window the size of the finished cuff over the print to count the visible spots.",
    faqList: [{"question": "Can I use the fabric for a fitted dress?", "answer": "Check a cutting against the ease required by your pattern. Stretch and recovery are unconfirmed, so allow for a closure or use a separate fitted base."}],
    skuImages: [],
    detailImageAlts: {},
    detailImages: [],
  },
  {
    slug: "black-snakeskin-foil-faux-suede",
    metaTitle: "Black Snakeskin Foil Faux Suede Fabric | Nixia Fabric",
    metaDesc: "170 GSM, 150 cm wide. Glossy black snakeskin foil on faux suede for jackets and skirts. Request a swatch and a quote for orders from 200 meters.",
    title: "Black Snakeskin Foil Faux Suede Fabric",
    sku: "H2015030115",
    mainImageUrl: "/images/products/H2015030115/main/1.webp",
    mainImageWebp: "/images/products/H2015030115/main/1.webp",
    mainImageAlt: "Black snakeskin faux suede gathered into a spiral",
    imageList: [{"src": "/images/products/H2015030115/main/1.webp", "webp": "/images/products/H2015030115/main/1.webp", "alt": "Black snakeskin faux suede gathered into a spiral"}, {"src": "/images/products/H2015030115/main/2.webp", "webp": "/images/products/H2015030115/main/2.webp", "alt": "Glossy small scales following the folds"}, {"src": "/images/products/H2015030115/main/3.webp", "webp": "/images/products/H2015030115/main/3.webp", "alt": "Black foil face folded over the matte reverse"}, {"src": "/images/products/H2015030115/main/4.webp", "webp": "/images/products/H2015030115/main/4.webp", "alt": "Layered cut edges of black snake pattern fabric"}],
    galleryMainPath: "/images/products/H2015030115/main/",
    galleryImages: ["1.webp", "2.webp", "3.webp", "4.webp"],
    detailImagePath: "/images/products/H2015030115/detail/",
    video: null,
    shortIntro: "Black foil picks out a small scale pattern on a 170 GSM faux suede fabric. The glossy face and dark matte reverse are visible together in the folded sample.",
    fullDescription: "The fabric is dyed, foil finished and washed. The supplier specifies polyester for the face. For bags or shoes, sample the fabric with your intended backing and reinforcement before selecting a construction.",
    specs: {"width": "150 cm", "weight": "170 GSM", "baseMaterial": "100% Polyester face", "thickness": "", "moq": "200m", "leadTime": "7-15 days"},
    specTable: [{"label": "Surface Effect", "value": "Glossy black snakeskin foil on faux suede"}, {"label": "Base Fabric", "value": "100% Polyester face"}, {"label": "Width", "value": "150 cm"}, {"label": "Weight", "value": "170 GSM"}, {"label": "Stretch", "value": "Confirm by sample"}, {"label": "Color", "value": "Black"}, {"label": "MOQ", "value": "200m"}, {"label": "Typical Applications", "value": "Jackets, Skirts, Bag Panels, Footwear Uppers"}],
    b2bTable: [{"label": "MOQ", "value": "200m"}, {"label": "Supply type", "value": "Made to order"}, {"label": "Sample", "value": "Custom samples take 3–5 calendar days to prepare. A sample fee applies and the buyer covers international shipping."}, {"label": "Bulk Lead time", "value": "7–15 days after production details are confirmed"}, {"label": "Available Colors", "value": "Black"}, {"label": "OEM / ODM", "value": "Send a cutting or color reference with the required meters for a feasibility check."}],
    applications: ["Jackets", "Skirts", "Bag Panels", "Footwear Uppers"],
    inStock: false,
    stockStatus: "Made to Order",
    badge: "170 GSM",
    tags: ["black", "snakeskin", "foil", "faux", "suede"],
    availableColors: "Black",
    sampleNote: "Custom samples take 3–5 calendar days to prepare. A sample fee applies and the buyer covers international shipping.",
    customizationNote: "Send a cutting or color reference with the required meters for a feasibility check.",
    packaging: "Confirm roll length and packing with your quote.",
    tradeTerms: "Confirmed in quotation",
    heroHighlights: ["Glossy black snakeskin foil on faux suede", "100% Polyester face", "150 cm Width", "170 GSM"],
    whyChooseHeading: "Fabric Features",
    whyChoose: [{"title": "Small scales", "desc": "The fine repeat remains visible on narrow bag tabs and pocket welts."}, {"title": "Directional shine", "desc": "Cut adjacent pieces in the same direction to keep their reflections consistent."}],
    applicationsHeading: "Recommended Applications",
    sampleCta: {"title": "Request a 170 GSM cutting", "body": "Include the color, garment or accessory and delivery destination in your request.", "buttonLabel": "Request a Sample"},
    samplePrompt: "Wrap a cutting around a strap or pocket edge and inspect the scales along the bend.",
    faqList: [{"question": "Do both sides have the same shine?", "answer": "The photos show a glossy scale face and a more subdued reverse. Request a two-sided cutting before planning exposed cuffs or a reversible design."}],
    skuImages: [],
    detailImageAlts: {},
    detailImages: [],
  },
  {
    slug: "holographic-mirror-square-stretch-fabric",
    metaTitle: "Holographic Mirror Square Stretch Fabric | Nixia Fabric",
    metaDesc: "160 GSM, 147 cm wide. Reflective square foil on a weft knit for stage costumes and dancewear. Request a swatch and a quote for orders from 200 meters.",
    title: "Holographic Mirror Square Stretch Fabric",
    sku: "H2015030116",
    mainImageUrl: "/images/products/H2015030116/main/1.webp",
    mainImageWebp: "/images/products/H2015030116/main/1.webp",
    mainImageAlt: "Layered metallic square foil fabrics in contrasting shades",
    imageList: [{"src": "/images/products/H2015030116/main/1.webp", "webp": "/images/products/H2015030116/main/1.webp", "alt": "Layered metallic square foil fabrics in contrasting shades"}, {"src": "/images/products/H2015030116/main/2.webp", "webp": "/images/products/H2015030116/main/2.webp", "alt": "Iridescent square tiles on a folded light ground"}, {"src": "/images/products/H2015030116/main/3.webp", "webp": "/images/products/H2015030116/main/3.webp", "alt": "Gold square foil sample with a pink reverse"}, {"src": "/images/products/H2015030116/main/4.webp", "webp": "/images/products/H2015030116/main/4.webp", "alt": "Silver square foil grid over black knit"}],
    galleryMainPath: "/images/products/H2015030116/main/",
    galleryImages: ["1.webp", "2.webp", "3.webp", "4.webp"],
    detailImagePath: "/images/products/H2015030116/detail/",
    video: null,
    shortIntro: "Distinct squares flash across a 147 cm stretch knit. The gaps between them trace a grid as the fabric curves around a sleeve or bodice.",
    fullDescription: "The 75D by 40D knit weighs 160 GSM. Use the square rows as a guide when positioning a front panel, then compare the reflections on both sides of the garment.",
    specs: {"width": "147 cm", "weight": "160 GSM", "baseMaterial": "95% Polyester, 5% Spandex", "thickness": "", "moq": "200m", "leadTime": "7-15 days"},
    specTable: [{"label": "Surface Effect", "value": "Reflective square foil on a weft knit"}, {"label": "Base Fabric", "value": "95% Polyester, 5% Spandex"}, {"label": "Width", "value": "147 cm"}, {"label": "Weight", "value": "160 GSM"}, {"label": "Stretch", "value": "Stretch, confirm direction by sample"}, {"label": "Color", "value": "Silver, gold and multicolor options"}, {"label": "MOQ", "value": "200m"}, {"label": "Typical Applications", "value": "Stage Costumes, Dancewear, Accessories"}, {"label": "Yarn Count", "value": "75D × 40D"}, {"label": "Construction", "value": "Weft knit"}],
    b2bTable: [{"label": "MOQ", "value": "200m"}, {"label": "Supply type", "value": "Made to order"}, {"label": "Sample", "value": "Custom samples take 3–5 calendar days to prepare. A sample fee applies and the buyer covers international shipping."}, {"label": "Bulk Lead time", "value": "7–15 days after production details are confirmed"}, {"label": "Available Colors", "value": "Silver, gold and multicolor options"}, {"label": "OEM / ODM", "value": "Send a cutting or color reference with the required meters for a feasibility check."}],
    applications: ["Stage Costumes", "Dancewear", "Accessories"],
    inStock: false,
    stockStatus: "Made to Order",
    badge: "160 GSM",
    tags: ["holographic", "mirror", "square", "stretch", "fabric", "foil"],
    availableColors: "Silver, gold and multicolor options",
    sampleNote: "Custom samples take 3–5 calendar days to prepare. A sample fee applies and the buyer covers international shipping.",
    customizationNote: "Send a cutting or color reference with the required meters for a feasibility check.",
    packaging: "Confirm roll length and packing with your quote.",
    tradeTerms: "Confirmed in quotation",
    heroHighlights: ["Reflective square foil on a weft knit", "95% Polyester, 5% Spandex", "147 cm Width", "160 GSM"],
    whyChooseHeading: "Fabric Features",
    whyChoose: [{"title": "Mirror effect", "desc": "Individual tiles reflect different colors on either side of a fold."}, {"title": "Panel layout", "desc": "The regular grid helps a cutter keep the design square across a waistband."}],
    applicationsHeading: "Recommended Applications",
    sampleCta: {"title": "Request a 160 GSM cutting", "body": "Include the color, garment or accessory and delivery destination in your request.", "buttonLabel": "Request a Sample"},
    samplePrompt: "Cut a paper window the width of your trim and count how many complete squares fit across it.",
    faqList: [{"question": "How does the 147 cm fabric differ from the 145 cm option?", "answer": "Both weigh 160 GSM. The 147 cm style has larger reflective tiles, while the 145 cm style has a finer pattern of square dots."}],
    skuImages: [],
    detailImageAlts: {},
    detailImages: [],
  },
  {
    slug: "micro-square-foil-stretch-knit",
    metaTitle: "Micro Square Foil Stretch Knit Fabric | Nixia Fabric",
    metaDesc: "160 GSM, 145 cm wide. Fine square foil dots on a weft knit for dancewear and stage costumes. Request a swatch and a quote for orders from 200 meters.",
    title: "Micro Square Foil Stretch Knit Fabric",
    sku: "H2015030117",
    mainImageUrl: "/images/products/H2015030117/main/1.webp",
    mainImageWebp: "/images/products/H2015030117/main/1.webp",
    mainImageAlt: "Dark micro square foil knit gathered in a spiral",
    imageList: [{"src": "/images/products/H2015030117/main/1.webp", "webp": "/images/products/H2015030117/main/1.webp", "alt": "Dark micro square foil knit gathered in a spiral"}, {"src": "/images/products/H2015030117/main/2.webp", "webp": "/images/products/H2015030117/main/2.webp", "alt": "Pink fabric showing a fine regular foil pattern"}, {"src": "/images/products/H2015030117/main/3.webp", "webp": "/images/products/H2015030117/main/3.webp", "alt": "Ruler beside the small reflective squares"}, {"src": "/images/products/H2015030117/main/4.webp", "webp": "/images/products/H2015030117/main/4.webp", "alt": "Black and white contrast at the folded edge of the knit"}],
    galleryMainPath: "/images/products/H2015030117/main/",
    galleryImages: ["1.webp", "2.webp", "3.webp", "4.webp"],
    detailImagePath: "/images/products/H2015030117/detail/",
    video: null,
    shortIntro: "Closely spaced foil squares create a fine shimmer on this 145 cm polyester spandex knit. The dark ground makes the individual dots easy to see at close range.",
    fullDescription: "The small repeat suits cuffs, necklines and other narrow pieces. For a coordinated costume, compare the same finish on black and pink under a single light.",
    specs: {"width": "145 cm", "weight": "160 GSM", "baseMaterial": "95% Polyester, 5% Spandex", "thickness": "", "moq": "200m", "leadTime": "7-15 days"},
    specTable: [{"label": "Surface Effect", "value": "Fine square foil dots on a weft knit"}, {"label": "Base Fabric", "value": "95% Polyester, 5% Spandex"}, {"label": "Width", "value": "145 cm"}, {"label": "Weight", "value": "160 GSM"}, {"label": "Stretch", "value": "Stretch, confirm direction by sample"}, {"label": "Color", "value": "Black, pink and white shown"}, {"label": "MOQ", "value": "200m"}, {"label": "Typical Applications", "value": "Dancewear, Stage Costumes, Costume Trim"}, {"label": "Yarn Count", "value": "75D × 40D"}, {"label": "Construction", "value": "Weft knit"}],
    b2bTable: [{"label": "MOQ", "value": "200m"}, {"label": "Supply type", "value": "Made to order"}, {"label": "Sample", "value": "Custom samples take 3–5 calendar days to prepare. A sample fee applies and the buyer covers international shipping."}, {"label": "Bulk Lead time", "value": "7–15 days after production details are confirmed"}, {"label": "Available Colors", "value": "Black, pink and white shown"}, {"label": "OEM / ODM", "value": "Send a cutting or color reference with the required meters for a feasibility check."}],
    applications: ["Dancewear", "Stage Costumes", "Costume Trim"],
    inStock: false,
    stockStatus: "Made to Order",
    badge: "160 GSM",
    tags: ["micro", "square", "foil", "stretch", "knit"],
    availableColors: "Black, pink and white shown",
    sampleNote: "Custom samples take 3–5 calendar days to prepare. A sample fee applies and the buyer covers international shipping.",
    customizationNote: "Send a cutting or color reference with the required meters for a feasibility check.",
    packaging: "Confirm roll length and packing with your quote.",
    tradeTerms: "Confirmed in quotation",
    heroHighlights: ["Fine square foil dots on a weft knit", "95% Polyester, 5% Spandex", "145 cm Width", "160 GSM"],
    whyChooseHeading: "Fabric Features",
    whyChoose: [{"title": "Fine repeat", "desc": "Several rows fit within a narrow strip of binding."}, {"title": "Color contrast", "desc": "A pink base softens the grid while black brings out the spacing."}],
    applicationsHeading: "Recommended Applications",
    sampleCta: {"title": "Request a 160 GSM cutting", "body": "Include the color, garment or accessory and delivery destination in your request.", "buttonLabel": "Request a Sample"},
    samplePrompt: "Stretch the fabric across a cuff template and look at the gaps between rows.",
    faqList: [{"question": "Are the squares sewn-on sequins?", "answer": "The squares are a foil finish applied to the knit. Ask for a cutting to check the surface and spacing before selecting trim."}],
    skuImages: [],
    detailImageAlts: {},
    detailImages: [],
  },
  {
    slug: "40d-metallic-foil-stretch-mesh",
    metaTitle: "40D Metallic Foil Stretch Mesh Fabric | Nixia Fabric",
    metaDesc: "75 GSM, 145 cm wide. All-over metallic foil on fine mesh for dress overlays and stage costumes. Request a swatch and a quote for orders from 200 meters.",
    title: "40D Metallic Foil Stretch Mesh Fabric",
    sku: "H2015030118",
    mainImageUrl: "/images/products/H2015030118/main/1.webp",
    mainImageWebp: "/images/products/H2015030118/main/1.webp",
    mainImageAlt: "Sheer champagne foil mesh held against a hand",
    imageList: [{"src": "/images/products/H2015030118/main/1.webp", "webp": "/images/products/H2015030118/main/1.webp", "alt": "Sheer champagne foil mesh held against a hand"}, {"src": "/images/products/H2015030118/main/2.webp", "webp": "/images/products/H2015030118/main/2.webp", "alt": "Hanging metallic mesh in seven shades"}, {"src": "/images/products/H2015030118/main/3.webp", "webp": "/images/products/H2015030118/main/3.webp", "alt": "Close view of a hand behind the gold mesh"}, {"src": "/images/products/H2015030118/main/4.webp", "webp": "/images/products/H2015030118/main/4.webp", "alt": "Folded silver sample showing the fine mesh openings"}],
    galleryMainPath: "/images/products/H2015030118/main/",
    galleryImages: ["1.webp", "2.webp", "3.webp", "4.webp"],
    detailImagePath: "/images/products/H2015030118/detail/",
    video: null,
    shortIntro: "This lightweight 40D mesh pairs an all-over metallic finish with a 75 GSM polyester spandex base. It adds a reflective layer to a sleeve or skirt.",
    fullDescription: "The 145 cm mesh lets the color beneath influence the finished look. Test a single layer over your bodice lining before deciding how many layers to use in the skirt.",
    specs: {"width": "145 cm", "weight": "75 GSM", "baseMaterial": "95% Polyester, 5% Spandex", "thickness": "", "moq": "200m", "leadTime": "7-15 days"},
    specTable: [{"label": "Surface Effect", "value": "All-over metallic foil on fine mesh"}, {"label": "Base Fabric", "value": "95% Polyester, 5% Spandex"}, {"label": "Width", "value": "145 cm"}, {"label": "Weight", "value": "75 GSM"}, {"label": "Stretch", "value": "Stretch, confirm direction by sample"}, {"label": "Color", "value": "Confirm shade by swatch"}, {"label": "MOQ", "value": "200m"}, {"label": "Typical Applications", "value": "Dress Overlays, Stage Costumes, Dancewear"}, {"label": "Yarn Count", "value": "40D"}],
    b2bTable: [{"label": "MOQ", "value": "200m"}, {"label": "Supply type", "value": "Made to order"}, {"label": "Sample", "value": "Custom samples take 3–5 calendar days to prepare. A sample fee applies and the buyer covers international shipping."}, {"label": "Bulk Lead time", "value": "7–15 days after production details are confirmed"}, {"label": "Available Colors", "value": "Confirm shade by swatch"}, {"label": "OEM / ODM", "value": "Send a cutting or color reference with the required meters for a feasibility check."}],
    applications: ["Dress Overlays", "Stage Costumes", "Dancewear"],
    inStock: false,
    stockStatus: "Made to Order",
    badge: "75 GSM",
    tags: ["40d", "metallic", "foil", "stretch", "mesh"],
    availableColors: "Confirm shade by swatch",
    sampleNote: "Custom samples take 3–5 calendar days to prepare. A sample fee applies and the buyer covers international shipping.",
    customizationNote: "Send a cutting or color reference with the required meters for a feasibility check.",
    packaging: "Confirm roll length and packing with your quote.",
    tradeTerms: "Confirmed in quotation",
    heroHighlights: ["All-over metallic foil on fine mesh", "95% Polyester, 5% Spandex", "145 cm Width", "75 GSM"],
    whyChooseHeading: "Fabric Features",
    whyChoose: [{"title": "Sheer construction", "desc": "The mesh openings remain visible through the metallic finish."}, {"title": "Layering", "desc": "A second layer increases coverage and changes how much light passes through."}],
    applicationsHeading: "Recommended Applications",
    sampleCta: {"title": "Request a 75 GSM cutting", "body": "Include the color, garment or accessory and delivery destination in your request.", "buttonLabel": "Request a Sample"},
    samplePrompt: "Pin the same swatch over light and dark grounds to see how the openings affect the color.",
    faqList: [{"question": "How does this compare with the herringbone mesh?", "answer": "Both are 145 cm wide. This fine mesh weighs 75 GSM. The herringbone mesh weighs 160 GSM and has more pronounced directional ribs."}],
    skuImages: [],
    detailImageAlts: {},
    detailImages: [],
  },
  {
    slug: "digital-floral-foil-chiffon",
    metaTitle: "Digital Floral Print Foil Chiffon Fabric | Nixia Fabric",
    metaDesc: "75 GSM, 150 cm wide. Multicolor digital print with foil accents for summer dresses and skirts. Request a swatch and a quote for orders from 200 meters.",
    title: "Digital Floral Print Foil Chiffon Fabric",
    sku: "H2015030119",
    mainImageUrl: "/images/products/H2015030119/main/1.webp",
    mainImageWebp: "/images/products/H2015030119/main/1.webp",
    mainImageAlt: "Multicolor printed chiffon with foil accents",
    imageList: [{"src": "/images/products/H2015030119/main/1.webp", "webp": "/images/products/H2015030119/main/1.webp", "alt": "Multicolor printed chiffon with foil accents"}, {"src": "/images/products/H2015030119/main/2.webp", "webp": "/images/products/H2015030119/main/2.webp", "alt": "Pink and blue floral chiffon gathered into folds"}, {"src": "/images/products/H2015030119/main/3.webp", "webp": "/images/products/H2015030119/main/3.webp", "alt": "Ruler showing the scale of the floral print"}, {"src": "/images/products/H2015030119/main/4.webp", "webp": "/images/products/H2015030119/main/4.webp", "alt": "Printed chiffon folded back to show the reverse"}],
    galleryMainPath: "/images/products/H2015030119/main/",
    galleryImages: ["1.webp", "2.webp", "3.webp", "4.webp"],
    detailImagePath: "/images/products/H2015030119/detail/",
    video: null,
    shortIntro: "Pink, blue and orange flowers overlap across a lightweight chiffon ground. Small foil accents catch the light between the printed colors.",
    fullDescription: "At 75 GSM and 150 cm wide, this polyester chiffon suits flowing panels and gathered skirts. Compare a flat cutting with a gathered section to see how the colors blend.",
    specs: {"width": "150 cm", "weight": "75 GSM", "baseMaterial": "100% Polyester", "thickness": "", "moq": "200m", "leadTime": "7-15 days"},
    specTable: [{"label": "Surface Effect", "value": "Multicolor digital print with foil accents"}, {"label": "Base Fabric", "value": "100% Polyester"}, {"label": "Width", "value": "150 cm"}, {"label": "Weight", "value": "75 GSM"}, {"label": "Stretch", "value": "Confirm by sample"}, {"label": "Color", "value": "Multicolor floral print"}, {"label": "MOQ", "value": "200m"}, {"label": "Typical Applications", "value": "Summer Dresses, Skirts, Stage Costumes"}],
    b2bTable: [{"label": "MOQ", "value": "200m"}, {"label": "Supply type", "value": "Made to order"}, {"label": "Sample", "value": "Custom samples take 3–5 calendar days to prepare. A sample fee applies and the buyer covers international shipping."}, {"label": "Bulk Lead time", "value": "7–15 days after production details are confirmed"}, {"label": "Available Colors", "value": "Multicolor floral print"}, {"label": "OEM / ODM", "value": "Send a cutting or color reference with the required meters for a feasibility check."}],
    applications: ["Summer Dresses", "Skirts", "Stage Costumes"],
    inStock: false,
    stockStatus: "Made to Order",
    badge: "75 GSM",
    tags: ["digital", "floral", "foil", "chiffon"],
    availableColors: "Multicolor floral print",
    sampleNote: "Custom samples take 3–5 calendar days to prepare. A sample fee applies and the buyer covers international shipping.",
    customizationNote: "Send a cutting or color reference with the required meters for a feasibility check.",
    packaging: "Confirm roll length and packing with your quote.",
    tradeTerms: "Confirmed in quotation",
    heroHighlights: ["Multicolor digital print with foil accents", "100% Polyester", "150 cm Width", "75 GSM"],
    whyChooseHeading: "Fabric Features",
    whyChoose: [{"title": "Watercolor effect", "desc": "Soft patches of color sit behind fine floral outlines."}, {"title": "Print scale", "desc": "The ruler photograph shows how much of the design fits across a small panel."}],
    applicationsHeading: "Recommended Applications",
    sampleCta: {"title": "Request a 75 GSM cutting", "body": "Include the color, garment or accessory and delivery destination in your request.", "buttonLabel": "Request a Sample"},
    samplePrompt: "Compare white and blush linings behind a single layer in daylight.",
    faqList: [{"question": "How do I check the scale of the flowers?", "answer": "The gallery includes a ruler view. Use a full repeat cutting to plan flower placement across the waist and side seams."}],
    skuImages: [],
    detailImageAlts: {},
    detailImages: [],
  },
  {
    slug: "gold-botanical-crinkle-chiffon",
    metaTitle: "Gold Botanical Foil Crinkle Chiffon Fabric | Nixia Fabric",
    metaDesc: "75 GSM, 150 cm wide. Gold botanical foil on crinkled chiffon for evening dresses and skirt overlays. Request a swatch and a quote for orders from 200 meters.",
    title: "Gold Botanical Foil Crinkle Chiffon Fabric",
    sku: "H2015030120",
    mainImageUrl: "/images/products/H2015030120/main/1.webp",
    mainImageWebp: "/images/products/H2015030120/main/1.webp",
    mainImageAlt: "Gold blossoms and fine stems on a crinkled ground",
    imageList: [{"src": "/images/products/H2015030120/main/1.webp", "webp": "/images/products/H2015030120/main/1.webp", "alt": "Gold blossoms and fine stems on a crinkled ground"}, {"src": "/images/products/H2015030120/main/2.webp", "webp": "/images/products/H2015030120/main/2.webp", "alt": "Sheer black edge behind metallic flowers"}, {"src": "/images/products/H2015030120/main/3.webp", "webp": "/images/products/H2015030120/main/3.webp", "alt": "Gold botanical foil on draped black chiffon"}, {"src": "/images/products/H2015030120/main/4.webp", "webp": "/images/products/H2015030120/main/4.webp", "alt": "Black chiffon gathered to show the repeating motif"}],
    galleryMainPath: "/images/products/H2015030120/main/",
    galleryImages: ["1.webp", "2.webp", "3.webp", "4.webp"],
    detailImagePath: "/images/products/H2015030120/detail/",
    video: null,
    shortIntro: "Gold flowers and slender stems stand out on black crinkle chiffon. The sheer ground lets a lining show between the motifs.",
    fullDescription: "The 75 GSM fabric measures 150 cm across. Let the crinkles relax before cutting so the floral spacing and finished length match the hanging sample.",
    specs: {"width": "150 cm", "weight": "75 GSM", "baseMaterial": "Crinkle chiffon, fiber content to be confirmed", "thickness": "", "moq": "200m", "leadTime": "7-15 days"},
    specTable: [{"label": "Surface Effect", "value": "Gold botanical foil on crinkled chiffon"}, {"label": "Base Fabric", "value": "Crinkle chiffon, fiber content to be confirmed"}, {"label": "Width", "value": "150 cm"}, {"label": "Weight", "value": "75 GSM"}, {"label": "Stretch", "value": "Confirm by sample"}, {"label": "Color", "value": "Gold on black"}, {"label": "MOQ", "value": "200m"}, {"label": "Typical Applications", "value": "Evening Dresses, Skirt Overlays, Sleeves"}],
    b2bTable: [{"label": "MOQ", "value": "200m"}, {"label": "Supply type", "value": "Made to order"}, {"label": "Sample", "value": "Custom samples take 3–5 calendar days to prepare. A sample fee applies and the buyer covers international shipping."}, {"label": "Bulk Lead time", "value": "7–15 days after production details are confirmed"}, {"label": "Available Colors", "value": "Gold on black"}, {"label": "OEM / ODM", "value": "Send a cutting or color reference with the required meters for a feasibility check."}],
    applications: ["Evening Dresses", "Skirt Overlays", "Sleeves"],
    inStock: false,
    stockStatus: "Made to Order",
    badge: "75 GSM",
    tags: ["gold", "botanical", "crinkle", "chiffon", "foil"],
    availableColors: "Gold on black",
    sampleNote: "Custom samples take 3–5 calendar days to prepare. A sample fee applies and the buyer covers international shipping.",
    customizationNote: "Send a cutting or color reference with the required meters for a feasibility check.",
    packaging: "Confirm roll length and packing with your quote.",
    tradeTerms: "Confirmed in quotation",
    heroHighlights: ["Gold botanical foil on crinkled chiffon", "Crinkle chiffon, fiber content to be confirmed", "150 cm Width", "75 GSM"],
    whyChooseHeading: "Fabric Features",
    whyChoose: [{"title": "Contrasting motifs", "desc": "Solid leaves and thin stems catch the light at different angles."}, {"title": "Crinkled ground", "desc": "Fine ridges run through the spaces between the flowers."}],
    applicationsHeading: "Recommended Applications",
    sampleCta: {"title": "Request a 75 GSM cutting", "body": "Include the color, garment or accessory and delivery destination in your request.", "buttonLabel": "Request a Sample"},
    samplePrompt: "View the fabric over the planned lining and against a bright window.",
    faqList: [{"question": "Is the fiber composition confirmed?", "answer": "The weight and width are confirmed. Please request fiber confirmation before finalizing a garment label."}],
    skuImages: [],
    detailImageAlts: {},
    detailImages: [],
  },
  {
    slug: "geometric-print-foil-swimwear-fabric",
    metaTitle: "Confetti Foil Print Swimwear Fabric | Nixia Fabric",
    metaDesc: "200 GSM, 150 cm wide. Digital geometric print with reflective foil for swimwear panels and sportswear. Request a swatch and a quote for orders from 200 meters.",
    title: "Confetti Foil Print Swimwear Fabric",
    sku: "H2015030121",
    mainImageUrl: "/images/products/H2015030121/main/1.webp",
    mainImageWebp: "/images/products/H2015030121/main/1.webp",
    mainImageAlt: "Bright red geometric print with foil flecks",
    imageList: [{"src": "/images/products/H2015030121/main/1.webp", "webp": "/images/products/H2015030121/main/1.webp", "alt": "Bright red geometric print with foil flecks"}, {"src": "/images/products/H2015030121/main/2.webp", "webp": "/images/products/H2015030121/main/2.webp", "alt": "Folded red fabric showing the multicolor repeat"}, {"src": "/images/products/H2015030121/main/3.webp", "webp": "/images/products/H2015030121/main/3.webp", "alt": "Close view of printed shapes along the cut edge"}, {"src": "/images/products/H2015030121/main/4.webp", "webp": "/images/products/H2015030121/main/4.webp", "alt": "Foil print gathered into a red spiral"}],
    galleryMainPath: "/images/products/H2015030121/main/",
    galleryImages: ["1.webp", "2.webp", "3.webp", "4.webp"],
    detailImagePath: "/images/products/H2015030121/detail/",
    video: null,
    shortIntro: "Multicolor dots in several sizes and reflective flecks break up a bright red ground. The print stays visible across narrow panels and larger folds.",
    fullDescription: "This 200 GSM polyester fabric is 150 cm wide. For swimwear development, check stretch, recovery and opacity with the intended lining before grading the pattern.",
    specs: {"width": "150 cm", "weight": "200 GSM", "baseMaterial": "100% Polyester", "thickness": "", "moq": "200m", "leadTime": "7-15 days"},
    specTable: [{"label": "Surface Effect", "value": "Digital geometric print with reflective foil"}, {"label": "Base Fabric", "value": "100% Polyester"}, {"label": "Width", "value": "150 cm"}, {"label": "Weight", "value": "200 GSM"}, {"label": "Stretch", "value": "Confirm by sample"}, {"label": "Color", "value": "Red multicolor print"}, {"label": "MOQ", "value": "200m"}, {"label": "Typical Applications", "value": "Swimwear Panels, Sportswear, Costume Accents"}],
    b2bTable: [{"label": "MOQ", "value": "200m"}, {"label": "Supply type", "value": "Made to order"}, {"label": "Sample", "value": "Custom samples take 3–5 calendar days to prepare. A sample fee applies and the buyer covers international shipping."}, {"label": "Bulk Lead time", "value": "7–15 days after production details are confirmed"}, {"label": "Available Colors", "value": "Red multicolor print"}, {"label": "OEM / ODM", "value": "Send a cutting or color reference with the required meters for a feasibility check."}],
    applications: ["Swimwear Panels", "Sportswear", "Costume Accents"],
    inStock: false,
    stockStatus: "Made to Order",
    badge: "200 GSM",
    tags: ["geometric", "print", "foil", "swimwear", "fabric"],
    availableColors: "Red multicolor print",
    sampleNote: "Custom samples take 3–5 calendar days to prepare. A sample fee applies and the buyer covers international shipping.",
    customizationNote: "Send a cutting or color reference with the required meters for a feasibility check.",
    packaging: "Confirm roll length and packing with your quote.",
    tradeTerms: "Confirmed in quotation",
    heroHighlights: ["Digital geometric print with reflective foil", "100% Polyester", "150 cm Width", "200 GSM"],
    whyChooseHeading: "Fabric Features",
    whyChoose: [{"title": "Mixed dot sizes", "desc": "Larger reflective circles stand out against a field of tiny flecks."}, {"title": "Color pairing", "desc": "A solid red binding will pick up the ground color, while contrasting trim can echo the foil."}],
    applicationsHeading: "Recommended Applications",
    sampleCta: {"title": "Request a 200 GSM cutting", "body": "Include the color, garment or accessory and delivery destination in your request.", "buttonLabel": "Request a Sample"},
    samplePrompt: "Wet a lined cutting and view it against strong light at the intended fit.",
    faqList: [{"question": "Is chlorine resistance confirmed?", "answer": "No chlorine test result is available. Request testing for the intended pool conditions before approving a production order."}],
    skuImages: [],
    detailImageAlts: {},
    detailImages: [],
  },
  {
    slug: "two-tone-snakeskin-foil-knit",
    metaTitle: "Two-Tone Snakeskin Foil Knit Fabric | Nixia Fabric",
    metaDesc: "180 GSM, 150 cm wide. Two-tone animal print foil on a single knit for leggings and yoga wear. Request a swatch and a quote for orders from 200 meters.",
    title: "Two-Tone Snakeskin Foil Knit Fabric",
    sku: "H2015030122",
    mainImageUrl: "/images/products/H2015030122/main/1.webp",
    mainImageWebp: "/images/products/H2015030122/main/1.webp",
    mainImageAlt: "Black and gold animal foil knit draped in folds",
    imageList: [{"src": "/images/products/H2015030122/main/1.webp", "webp": "/images/products/H2015030122/main/1.webp", "alt": "Black and gold animal foil knit draped in folds"}, {"src": "/images/products/H2015030122/main/2.webp", "webp": "/images/products/H2015030122/main/2.webp", "alt": "Black reverse below the patterned face"}, {"src": "/images/products/H2015030122/main/3.webp", "webp": "/images/products/H2015030122/main/3.webp", "alt": "Two-tone marks on the dark knit"}, {"src": "/images/products/H2015030122/main/4.webp", "webp": "/images/products/H2015030122/main/4.webp", "alt": "Metallic snake pattern gathered in a spiral"}],
    galleryMainPath: "/images/products/H2015030122/main/",
    galleryImages: ["1.webp", "2.webp", "3.webp", "4.webp"],
    detailImagePath: "/images/products/H2015030122/detail/",
    video: null,
    shortIntro: "A dark snakeskin pattern alternates with brighter metallic markings across the black knit. The two finishes show different levels of contrast as the fabric turns.",
    fullDescription: "The 180 GSM single knit combines 95% polyester and 5% spandex. Its 150 cm width allows room to position the brighter markings along a side panel.",
    specs: {"width": "150 cm", "weight": "180 GSM", "baseMaterial": "95% Polyester, 5% Spandex", "thickness": "", "moq": "200m", "leadTime": "7-15 days"},
    specTable: [{"label": "Surface Effect", "value": "Two-tone animal print foil on a single knit"}, {"label": "Base Fabric", "value": "95% Polyester, 5% Spandex"}, {"label": "Width", "value": "150 cm"}, {"label": "Weight", "value": "180 GSM"}, {"label": "Stretch", "value": "Stretch, confirm direction by sample"}, {"label": "Color", "value": "Black with gold and bronze tones"}, {"label": "MOQ", "value": "200m"}, {"label": "Typical Applications", "value": "Leggings, Yoga Wear, Stage Costumes"}],
    b2bTable: [{"label": "MOQ", "value": "200m"}, {"label": "Supply type", "value": "Made to order"}, {"label": "Sample", "value": "Custom samples take 3–5 calendar days to prepare. A sample fee applies and the buyer covers international shipping."}, {"label": "Bulk Lead time", "value": "7–15 days after production details are confirmed"}, {"label": "Available Colors", "value": "Black with gold and bronze tones"}, {"label": "OEM / ODM", "value": "Send a cutting or color reference with the required meters for a feasibility check."}],
    applications: ["Leggings", "Yoga Wear", "Stage Costumes"],
    inStock: false,
    stockStatus: "Made to Order",
    badge: "180 GSM",
    tags: ["two", "tone", "snakeskin", "foil", "knit"],
    availableColors: "Black with gold and bronze tones",
    sampleNote: "Custom samples take 3–5 calendar days to prepare. A sample fee applies and the buyer covers international shipping.",
    customizationNote: "Send a cutting or color reference with the required meters for a feasibility check.",
    packaging: "Confirm roll length and packing with your quote.",
    tradeTerms: "Confirmed in quotation",
    heroHighlights: ["Two-tone animal print foil on a single knit", "95% Polyester, 5% Spandex", "150 cm Width", "180 GSM"],
    whyChooseHeading: "Fabric Features",
    whyChoose: [{"title": "Tonal pattern", "desc": "Dark markings remain visible between the gold highlights."}, {"title": "Single knit", "desc": "Test a seam with the planned thread and stitch length before cutting fitted panels."}],
    applicationsHeading: "Recommended Applications",
    sampleCta: {"title": "Request a 180 GSM cutting", "body": "Include the color, garment or accessory and delivery destination in your request.", "buttonLabel": "Request a Sample"},
    samplePrompt: "Bend a lined sample over the knee to inspect opacity and the spacing of the markings.",
    faqList: [{"question": "How does it compare with the silver snakeskin stretch fabric?", "answer": "This two-tone knit weighs 180 GSM and is 150 cm wide. The silver iridescent option weighs 165 GSM and is 160 cm wide."}],
    skuImages: [],
    detailImageAlts: {},
    detailImages: [],
  },
];

// Keep every public product page answer-ready for the core B2B buying questions.
// Product-specific FAQs remain the source of detail; these additions only fill
// missing commercial topics for products whose source row does not cover them.
const hasFaqTopic = (faqList, pattern) =>
  faqList.some((item) => pattern.test(item.question));

const standardBuyerFaqs = (product) => {
  const moq =
    product.specTable?.find((row) => /^MOQ$/i.test(row.label))?.value ||
    product.b2bTable?.find((row) => /^MOQ$/i.test(row.label))?.value ||
    product.specs.moq;
  const isStock = product.inStock === true;
  const sampleAnswer = isStock
    ? "Yes. This is an in-stock product. The standard stock swatch is free and prepared in 1-3 working days. The buyer covers international shipping."
    : "Yes. This is a made-to-order product. A custom sample requires a customization fee and is prepared in 3-5 calendar days. The buyer covers international shipping.";
  const availabilityAnswer = isStock
    ? "This product is listed as in stock. Final color availability and stock quantity are confirmed before quotation."
    : "This product is made to order. Production timing and final availability are confirmed according to the quantity and customization requirements.";
  const leadTimeAnswer = isStock
    ? "Stock orders dispatch in 3-5 days after order and stock confirmation. Made-to-order production takes 7-15 days. Transit time is quoted separately."
    : "Made-to-order production takes 7-15 days after production details are confirmed. Transit time is quoted separately.";
  const customizationAnswer =
    product.customizationNote ||
    "Custom color, finish or development requirements can be reviewed according to the project.";
  const priceAnswer =
    "Pricing is quoted according to quantity, color, customization requirements, destination and shipping method.";

  return [
    {
      topic: /MOQ/i,
      question: "What is the MOQ for this fabric?",
      answer: `The confirmed MOQ is ${moq}.`,
    },
    {
      topic: /sample|sampling|sampled/i,
      question: "Can I request a sample before bulk production?",
      answer: sampleAnswer,
    },
    {
      topic: /stock status|in.stock|made.to.order|availability|ready.to.ship/i,
      question: "Is this fabric in stock or made to order?",
      answer: availabilityAnswer,
    },
    {
      topic: /lead time|delivery|dispatch|production timing/i,
      question: "What is the lead time?",
      answer: leadTimeAnswer,
    },
    {
      topic: /custom|customiz|oem|odm/i,
      question: "Can the color, finish or construction be customized?",
      answer: customizationAnswer,
    },
    {
      topic: /application|used for|suitable|recommended/i,
      question: "What applications is this fabric suitable for?",
      answer: `Recommended applications include ${product.applications.join(", ")}.`,
    },
    {
      topic: /price|pricing|quoted|quotation/i,
      question: "How is the price quoted?",
      answer: priceAnswer,
    },
  ];
};

allProducts.forEach((product) => {
  // The pilot already covers core buying topics in its specifications and sample sections.
  if (product.slug === "full-print-hot-stamping-spandex-milk-silk") return;
  const existingFaqs = product.faqList ?? [];
  const additions = standardBuyerFaqs(product)
    .filter((faq) => !hasFaqTopic(existingFaqs, faq.topic))
    .map(({ topic: _topic, ...faq }) => faq);
  product.faqList = [...existingFaqs, ...additions];
});

export const performanceProductSlugs = [
  "rainbow-stripe-foil-4-way-stretch-fabric",
  "plain-iridescent-laser-spandex-4-way-stretch",
  "rainbow-iridescent-laser-foil-nylon-spandex-fabric",
  "gradient-rainbow-dot-foil-knit-fabric",
  "rainbow-fingerprint-dot-foil-ice-silk-fabric",
  "holographic-mermaid-scale-milk-silk-stretch-fabric",
  "full-print-hot-stamping-spandex-milk-silk",
  "double-layer-pleated-foil-knit-fabric",
  "shiny-foil-4-way-stretch-knit-fabric",
  "dense-dot-foil-suede-look-fabric",
  "iridescent-laser-hot-stamping-stretch-ice-silk",
  "iridescent-gradient-laser-ice-silk",
  "blue-purple-gradient-laser-foil-spandex-fabric",
  "rainbow-dot-laser-foil-knit-fabric",
  "holographic-snakeskin-stretch-fabric",
  "gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric",
  "iridescent-mystic-metallic-foil-nylon-spandex-fabric",
  "shattered-glass-metallic-foil-dot-4-way-stretch-nylon-spandex-fabric",
  "holographic-foil-stretch-mesh-fabric",
  "black-foil-mesh-lining-fabric",
  "gold-silver-metallic-foil-denim-fabric",
  "distressed-foil-washed-cotton-denim",
  "iridescent-star-foil-washed-denim",
  "clear-holographic-foil-dot-nylon-spandex",
  "iridescent-snakeskin-foil-spandex",
  "pearl-dot-foil-dancewear-fabric",
  "metallic-herringbone-stretch-mesh",
  "lightweight-leopard-foil-polyester",
  "black-snakeskin-foil-faux-suede",
  "holographic-mirror-square-stretch-fabric",
  "micro-square-foil-stretch-knit",
  "40d-metallic-foil-stretch-mesh",
  "digital-floral-foil-chiffon",
  "gold-botanical-crinkle-chiffon",
  "geometric-print-foil-swimwear-fabric",
  "two-tone-snakeskin-foil-knit",
];

export const performanceProducts = allProducts.filter((product) =>
  performanceProductSlugs.includes(product.slug),
);
