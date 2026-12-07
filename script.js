let managedEntries = [];
let managedContentReady = false;
const localOrderStorageKey = "lumiere-orders-v1";

const translations = {
  en: {
    announcement: "✨ A little beauty, a lot of confidence — Welcome to Lumière Beauty",
    home: "Home", shop: "Shop", skincare: "Skincare", makeup: "Makeup",
    ourStory: "Our Story", contact: "Contact", bag: "Bag",
    heroEyebrow: "YOUR DAILY BEAUTY RITUAL",
    heroTitle: "Glow with<br><em>confidence.</em>",
    heroDescription: "Discover beauty essentials made to celebrate your natural glow. Simple routines, beautiful results.",
    exploreCollection: "Explore Collection",
    heroNote: "Beauty begins with taking care of yourself.",
    benefitRoutine: "Made for your routine", benefitEssentials: "Beauty essentials",
    benefitDetails: "Lovely little details",
    categoryEyebrow: "FIND YOUR FAVORITES",
    categoryTitle: "Shop by <em>category</em>",
    categoryDescription: "Everything you need for your beauty routine.",
    careForSkin: "Care for your skin", expressBeauty: "Express your beauty",
    shopEyebrow: "THE BEAUTY EDIT", shopTitle: "Our <em>best sellers</em>",
    shopDescription: "Discover the little things that make you glow.",
    essenceEyebrow: "THE ESSENCE EDIT", essenceTitle: "Shop <em>essence</em>",
    essenceDescription: "Explore your favorite essence makeup essentials.",
    topfaceEyebrow: "THE TOPFACE EDIT", topfaceTitle: "Discover <em>Topface</em>",
    topfaceDescription: "Everyday makeup favorites from Topface.",
    flormarEyebrow: "THE FLORMAR EDIT", flormarTitle: "Discover <em>Flormar</em>",
    flormarDescription: "Shop Flormar makeup favorites and the 250 DH gift pack.",
    catriceEyebrow: "THE CATRICE EDIT", catriceTitle: "Discover <em>Catrice</em>",
    catriceDescription: "Explore Catrice face and lip makeup favorites.",
    koreanSkincareEyebrow: "THE KOREAN SKINCARE EDIT",
    koreanSkincareTitle: "Korean <em>Skincare</em>",
    koreanSkincareDescription: "Discover Korean skincare favorites from Centella, Beauty of Joseon and Anua.",
    koreanSkincareNav: "Korean Skincare",
    koreanSkincareCardDescription: "Explore Korean skincare.",
    shopByBrand: "SHOP BY BRAND",
    all: "All", searchProducts: "Search products...", bestseller: "BESTSELLER",
    new: "NEW", trending: "TRENDING", skincareUpper: "SKINCARE", makeupUpper: "MAKEUP",
    accessoriesUpper: "ACCESSORIES", cream: "Hydrating Face Cream",
    serum: "Daily Glow Serum", lipstick: "Soft Nude Lipstick",
    blushPalette: "Rose Blush Palette", cleanser: "Gentle Face Cleanser",
    brushSet: "Beauty Brush Set", chanelLipstick: "Chanel Rouge Coco Lipstick",
    essenceMascara: "essence I Love Extreme Mascara",
    essenceGloss: "essence Extreme Shine Volume Lipgloss",
    essenceTint: "essence What a Tint! Lip & Cheek Tint",
    essenceLimitsMascara: "essence Lash Without Limits Mascara",
    essenceLimitsPinkMascara: "essence Lash Without Limits Mascara — Pink",
    essenceBlush: "essence The Blush",
    essenceLipOil: "essence Hydra Kiss Lip Oil",
    essenceLashPrincess: "essence Lash Princess Mascara",
    essenceBakedBlush: "essence Soft Baked Blush",
    essencePowder: "essence Fix & Last 14h Loose Powder",
    essenceJuicyBomb: "essence JUICY BOMB Shiny Lipgloss",
    essencePeptideLip: "essence The Super Peptide Lip Treatment",
    essenceFoundationStick: "essence FOUNDATION Stick",
    essenceBrowLift: "essence Brow Lift & Freeze Glue",
    essenceCushionFoundation: "essence Silky Cushion Foundation",
    essenceLipliner: "essence Line & STAIN! Tattoo Lipliner",
    essenceCamouflageConcealer: "essence CAMOUFLAGE+ Matt Concealer",
    essenceSatinEyeliner: "essence Satin Blend Gel Eyeliner",
    essenceWaterBlush: "essence Water Dew Serum Blush",
    essenceMilkyBalm: "essence Milky Glazed Lip Balm",
    essencePartyMascara: "essence Lash Princess Party Mascara",
    essenceBrownPalette: "essence The Brown Edition Mini Palette",
    topfaceBrowGel: "Topface InStyle Brow Gel",
    topfaceCcCream: "Topface Natural Glow CC Cream SPF 50",
    topfaceConcealer: "Topface Super Match Concealer",
    topfaceFoundation: "Topface Skin Editor Matte Foundation",
    topfaceSensitiveConcealer: "Topface Sensitive 3-in-1 Concealer",
    topfaceBbCream: "Topface Skin Editor BB Cream",
    topfacePrimer: "Topface Skin Editor Matte Primer",
    topfaceBrowWax: "Topface Brow Styling Wax",
    topfaceLipstick: "Topface Lipstick",
    topfacePowder: "Topface Skin Editor Matte Finishing Powder",
    topfaceBakedChoice: "Topface Baked Choice Rich Touch",
    flormarPrimer: "Flormar Illuminating Primer",
    flormarKissGloss: "Flormar Kiss Me More Lip Gloss",
    flormarSheerLipstick: "Flormar Sheer Up Intense Lipstick",
    flormarPerfectConcealer: "Flormar Perfect Coverage Liquid Concealer",
    flormarStayPerfect: "Flormar Stay Perfect Concealer",
    flormarBase: "Flormar Makeup Base",
    flormarLipstick: "Flormar Creamy Lipstick",
    flormarFoundation: "Flormar Perfect Coverage Foundation SPF 15",
    flormarPowder: "Flormar Loose Powder",
    flormarBlush: "Flormar Blush-On",
    flormarMascara: "Flormar Longer Than Ever Mascara",
    flormarSaleSet: "Flormar Black November Makeup Set",
    flormarSettingSpray: "Flormar All Day Fix Matte Setting Spray",
    flormarLipBooster: "Flormar Dewy Lip Booster",
    flormarBbCream: "Flormar BB Cream SPF 20",
    flormarPinkLipstick: "Flormar Nude Pink Lipstick",
    flormarPack: "Flormar Winter Makeup Pack",
    goldenRoseBlush: "Golden Rose Nude Look Blush",
    mycHighlighter: "MYC Glow Highlighter",
    catriceHdFoundation: "Catrice HD Liquid Coverage Foundation",
    catriceTrueSkinConcealer: "Catrice True Skin High Cover Concealer",
    catriceSettingPowder: "Catrice Soft Blur Matte Setting Powder",
    catriceBakedBlush: "Catrice Soft Glam Baked Blush",
    catriceCheekFlirt: "Catrice Cheek Flirt Face Stick",
    catriceEyeBrightener: "Catrice Under Eye Brightener Instant Awake",
    catriceBrowPencil: "Catrice Slim'Matic Ultra Precise Brow Pencil",
    catriceLipBalm: "Catrice Care in Colours Lip Balm",
    catriceBlushPalette: "Catrice Blush Affair Cream & Powder Palette",
    catriceLipGlaze: "Catrice Gloss Obsessed Lip Glaze",
    catriceDreamPrimer: "Catrice Ten!sational 10 in 1 Dream Primer",
    catriceSerumConcealer: "Catrice Instant Bright Serum Concealer",
    catriceLipLinerCollection: "Catrice Lip Liner Collection",
    catriceGelGlideLiner: "Catrice Gel Glide Longlasting Lip Liner",
    catricePlumpingLiner: "Catrice Plumping Lip Liner",
    centellaCollection: "Centella Skincare Collection",
    centellaSerum: "Centella Soothing Serum",
    bojCleanser: "Beauty of Joseon Green Plum Refreshing Cleanser",
    anuaSerumDuo: "Anua Serum Duo",
    anuaGreenTeaCare: "Anua Green Tea Pore Care",
    koreanHydratingCleanser: "Korean Hydrating Cleanser",
    koreanGlowSerum: "Korean Glow Serum",
    koreanSerumCollection: "Korean Serum Collection",
    koreanCushionCompact: "Korean Cushion Compact",
    koreanSkincareSet: "Korean Skincare Set",
    koreanNailOil: "Korean Nail and Cuticle Oil",
    creamDescription: "A rich, hydrating face cream that leaves skin feeling soft and comfortable throughout the day.",
    serumDescription: "A lightweight daily serum that helps refresh and brighten the look of your skin.",
    lipstickDescription: "A creamy nude lipstick with a soft finish for an easy everyday look.",
    blushPaletteDescription: "A blendable rose-toned blush palette for a natural-looking flush.",
    cleanserDescription: "A gentle daily cleanser that removes impurities without leaving skin feeling dry.",
    brushSetDescription: "A versatile set of soft makeup brushes for smooth, even application.",
    chanelLipstickDescription: "A timeless Rouge Coco lipstick for a comfortable, polished lip look.",
    essenceMascaraDescription: "essence I Love Extreme mascara for an intense, defined lash look.",
    essenceGlossDescription: "A high-shine lip gloss with a glossy, voluminous-looking finish.",
    essenceTintDescription: "A sheer tint made to add a fresh touch of color to lips and cheeks.",
    essenceLimitsMascaraDescription: "A lengthening mascara for defined, lifted-looking lashes.",
    essenceLimitsPinkMascaraDescription: "A pink-packaged Lash Without Limits mascara for a defined lash look.",
    essenceBlushDescription: "A smooth powder blush for a natural-looking flush of color.",
    essenceLipOilDescription: "A hydrating lip oil with a glossy finish.",
    essenceLashPrincessDescription: "The green-and-black Lash Princess mascara for a dramatic lash look.",
    essenceBakedBlushDescription: "A softly luminous baked blush for a fresh glow.",
    essencePowderDescription: "A loose setting powder with a matte finish.",
    essenceJuicyBombDescription: "A shiny lipgloss for a juicy, glossy finish.",
    essencePeptideLipDescription: "A glossy lip treatment enriched for comfortable, smooth lips.",
    essenceFoundationStickDescription: "A convenient foundation stick for buildable coverage.",
    essenceBrowLiftDescription: "A clear brow glue for lifting and holding brow hairs in place.",
    essenceCushionFoundationDescription: "A silky cushion foundation for a smooth, luminous complexion.",
    essenceLiplinerDescription: "A precise lip liner for defined, long-lasting lip color.",
    essenceCamouflageConcealerDescription: "A matt concealer for covering imperfections and evening skin tone.",
    essenceSatinEyelinerDescription: "A smooth gel eyeliner for precise, blendable definition.",
    essenceWaterBlushDescription: "A water-based serum blush for a fresh, dewy color.",
    essenceMilkyBalmDescription: "A glazed lip balm for soft, shiny and comfortable lips.",
    essencePartyMascaraDescription: "A deep-black Lash Princess mascara for dramatic party lashes.",
    essenceBrownPaletteDescription: "A compact brown-toned eyeshadow palette for soft or bold looks.",
    topfaceBrowGelDescription: "A brow gel with a brush applicator to shape and define brows.",
    topfaceConcealerDescription: "A hydrating concealer for a smooth, natural-looking finish.",
    topfaceFoundationDescription: "A matte long-lasting foundation with SPF 20.",
    topfaceSensitiveConcealerDescription: "A 3-in-1 concealer set shown in several skin-tone shades.",
    topfaceBbCreamDescription: "A matte-finish BB cream for a lightweight everyday base.",
    topfacePrimerDescription: "A matte primer base to prep skin before makeup.",
    topfaceBrowWaxDescription: "A styling wax and brush to shape and set brows.",
    topfaceLipstickDescription: "A creamy lipstick in a soft rose shade.",
    topfacePowderDescription: "A matte finishing powder to set makeup.",
    topfaceBakedChoiceDescription: "A baked powder compact with a soft, luminous finish.",
    flormarPrimerDescription: "An illuminating primer to prep skin before makeup.",
    flormarKissGlossDescription: "A glossy lip color from the Kiss Me More collection.",
    flormarSheerLipstickDescription: "A sheer, buildable lipstick in a vibrant shade.",
    flormarPerfectConcealerDescription: "A liquid concealer from the Perfect Coverage collection.",
    flormarStayPerfectDescription: "A creamy concealer for an even-looking complexion.",
    flormarBaseDescription: "A lightweight Flormar makeup base for your routine.",
    flormarLipstickDescription: "A creamy lipstick in a natural nude shade.",
    flormarFoundationDescription: "Perfect Coverage foundation with SPF 15.",
    flormarPowderDescription: "A loose face powder for a soft, matte finish.",
    flormarBlushDescription: "A compact pink blush for a fresh touch of color.",
    flormarMascaraDescription: "A mascara designed to define and lengthen the look of lashes.",
    flormarSaleSetDescription: "A Flormar makeup set shown in the supplied Black November image.",
    flormarSettingSprayDescription: "A matte setting spray to finish your makeup look.",
    flormarLipBoosterDescription: "A dewy lip gloss for a soft, glossy look.",
    flormarBbCreamDescription: "A BB cream with SPF 20 for an everyday makeup base.",
    flormarPinkLipstickDescription: "A nude pink Flormar lipstick.",
    flormarPackDescription: "A Flormar gift pack with selected makeup favorites.",
    goldenRoseBlushDescription: "A soft Nude Look blush that adds a fresh touch of color to your cheeks.",
    mycHighlighterDescription: "A luminous highlighter for a soft, radiant finish.",
    catriceTrueSkinConcealerDescription: "A hydrating, high-coverage concealer with a waterproof finish.",
    catriceSettingPowderDescription: "A soft-focus setting powder for a smooth matte finish.",
    catriceBakedBlushDescription: "A baked blush that adds a softly radiant touch of color.",
    catriceCheekFlirtDescription: "A creamy face stick for a fresh touch of cheek color.",
    catriceEyeBrightenerDescription: "A brightening under-eye balm for a refreshed-looking complexion.",
    catriceBrowPencilDescription: "A precise retractable brow pencil with a spoolie brush.",
    catriceLipBalmDescription: "A comfortable tinted lip balm from the Care in Colours range.",
    catriceBlushPaletteDescription: "A duo palette combining cream and powder blush textures.",
    catriceLipGlazeDescription: "A glossy lip glaze with a smooth, shiny finish.",
    catriceDreamPrimerDescription: "A 10-in-1 primer to prep and hydrate skin before makeup.",
    catriceSerumConcealerDescription: "A medium-coverage serum concealer with a long-wearing finish.",
    catriceLipLinerCollectionDescription: "A selection of Catrice lip liner pencils in multiple shades.",
    catriceGelGlideLinerDescription: "A smooth gel lip liner designed for long-lasting definition.",
    catricePlumpingLinerDescription: "A plumping lip liner pencil for defining and shaping lips.",
    centellaCollectionDescription: "A selection of Centella skincare products shown together.",
    centellaSerumDescription: "A lightweight Centella serum for a soothing skincare routine.",
    bojCleanserDescription: "A gentle gel cleanser with green plum for a refreshing daily cleanse.",
    anuaSerumDuoDescription: "Two Anua serums featuring azelaic acid and niacinamide formulas.",
    anuaGreenTeaCareDescription: "A green tea skincare product for a fresh, balanced-feeling routine.",
    koreanHydratingCleanserDescription: "A gentle Korean hydrating cleanser for clean, comfortable skin.",
    koreanGlowSerumDescription: "A Korean glow serum for a fresh, radiant skincare routine.",
    koreanSerumCollectionDescription: "A Korean serum collection selected for everyday skincare.",
    koreanCushionCompactDescription: "A compact Korean cushion base for smooth, even coverage.",
    koreanSkincareSetDescription: "A Korean skincare set for a complete daily routine.",
    koreanNailOilDescription: "A nourishing oil for nails and cuticles.",
    addToBag: "Add to bag", viewDetails: "View product details",
    howToUse: "How & when to use",
    closeDetails: "Close product details",
    noResults: "No products found. Try another search.",
    storyEyebrow: "A LITTLE ABOUT US",
    storyTitle: "Beauty is a feeling,<br><em>not a standard.</em>",
    storyDescription: "At Lumière Beauty, we believe that every person deserves a moment to feel good. Our store brings together skincare, makeup and beauty essentials for your everyday routine.",
    discoverMore: "Discover More",
    newsletterEyebrow: "STAY IN THE GLOW",
    newsletterTitle: "A little beauty in your inbox.",
    newsletterDescription: "Subscribe for updates, beauty inspiration and new arrivals.",
    emailPlaceholder: "Enter your email address", subscribe: "Subscribe",
    footerTagline: "Your everyday beauty destination.", emailUs: "Email Us",
    contactDetails: "Contact details", casablanca: "Casablanca",
    copyright: "All rights reserved.", shoppingBag: "Your Shopping Bag",
    closeCart: "Close cart", emptyCart: "Your bag is waiting for something beautiful.",
    total: "Total",
    deliveryInformation: "Delivery information",
    customerName: "Full name", customerPhone: "Phone number",
    deliveryArea: "Delivery area", withinCasa: "Inside Casablanca",
    outsideCasa: "Outside Casablanca", city: "City",
    fullAddress: "Full address (neighborhood, street, building)",
    subtotal: "Subtotal", delivery: "Delivery", free: "Free",
    freeDeliveryHint: "Free delivery on orders over 250 DH.",
    freeDeliveryUnlocked: "Your order qualifies for free delivery!",
    sendOrder: "Place order",
    orderPrivacyNote: "Orders are saved only in this browser. Contact the store to arrange delivery; online payment is not available.",
    orderReceived: "Order saved on this browser. Contact the store to arrange delivery.",
    orderFailed: "We couldn't save your order. Please try again later.",
    selectLanguage: "Select language", each: "each",
    addedToBag: "added to your bag!", emptyBagToast: "Your shopping bag is empty!",
    subscribed: "Thank you for subscribing!"
  },
  fr: {
    announcement: "✨ Un peu de beauté, beaucoup de confiance — Bienvenue chez Lumière Beauty",
    home: "Accueil", shop: "Boutique", skincare: "Soin de la peau", makeup: "Maquillage",
    ourStory: "Notre histoire", contact: "Contact", bag: "Panier",
    heroEyebrow: "VOTRE RITUEL BEAUTÉ QUOTIDIEN",
    heroTitle: "Rayonnez avec<br><em>confiance.</em>",
    heroDescription: "Découvrez des essentiels beauté qui célèbrent votre éclat naturel. Des routines simples, de beaux résultats.",
    exploreCollection: "Découvrir la collection",
    heroNote: "La beauté commence par prendre soin de soi.",
    benefitRoutine: "Pour votre routine", benefitEssentials: "Essentiels beauté",
    benefitDetails: "De jolis petits détails",
    categoryEyebrow: "TROUVEZ VOS FAVORIS",
    categoryTitle: "Achetez par <em>catégorie</em>",
    categoryDescription: "Tout ce qu'il vous faut pour votre routine beauté.",
    careForSkin: "Prenez soin de votre peau", expressBeauty: "Exprimez votre beauté",
    shopEyebrow: "LA SÉLECTION BEAUTÉ", shopTitle: "Nos <em>meilleures ventes</em>",
    shopDescription: "Découvrez les petits essentiels qui vous font rayonner.",
    essenceEyebrow: "LA SÉLECTION ESSENCE", essenceTitle: "Les produits <em>essence</em>",
    essenceDescription: "Retrouvez vos essentiels maquillage préférés de essence.",
    topfaceEyebrow: "LA SÉLECTION TOPFACE", topfaceTitle: "Découvrez <em>Topface</em>",
    topfaceDescription: "Les favoris maquillage du quotidien par Topface.",
    flormarEyebrow: "LA SÉLECTION FLORMAR", flormarTitle: "Découvrez <em>Flormar</em>",
    flormarDescription: "Retrouvez les favoris Flormar et le coffret à 250 DH.",
    catriceEyebrow: "LA SÉLECTION CATRICE", catriceTitle: "Découvrez <em>Catrice</em>",
    catriceDescription: "Découvrez les favoris Catrice pour le teint et les lèvres.",
    koreanSkincareEyebrow: "LA SÉLECTION SOINS CORÉENS",
    koreanSkincareTitle: "Soins <em>coréens</em>",
    koreanSkincareDescription: "Découvrez les soins coréens de Centella, Beauty of Joseon et Anua.",
    koreanSkincareNav: "Soins coréens",
    koreanSkincareCardDescription: "Découvrez les soins coréens.",
    shopByBrand: "ACHETER PAR MARQUE",
    all: "Tout", searchProducts: "Rechercher des produits...", bestseller: "MEILLEURE VENTE",
    new: "NOUVEAU", trending: "TENDANCE", skincareUpper: "SOINS", makeupUpper: "MAQUILLAGE",
    accessoriesUpper: "ACCESSOIRES", cream: "Crème visage hydratante",
    serum: "Sérum éclat quotidien", lipstick: "Rouge à lèvres nude doux",
    blushPalette: "Palette blush rosé", cleanser: "Nettoyant visage doux",
    brushSet: "Set de pinceaux beauté", chanelLipstick: "Rouge Coco de Chanel",
    essenceMascara: "Mascara I Love Extreme essence",
    essenceGloss: "Gloss Extreme Shine Volume essence",
    essenceTint: "Encre lèvres et joues What a Tint! essence",
    essenceLimitsMascara: "Mascara Lash Without Limits essence",
    essenceLimitsPinkMascara: "Mascara Lash Without Limits essence — rose",
    essenceBlush: "Blush The Blush essence",
    essenceLipOil: "Huile à lèvres Hydra Kiss essence",
    essenceLashPrincess: "Mascara Lash Princess essence",
    essenceBakedBlush: "Blush Soft Baked essence",
    essencePowder: "Poudre libre Fix & Last 14h essence",
    essenceJuicyBomb: "Gloss brillant JUICY BOMB essence",
    essencePeptideLip: "Soin lèvres Super Peptide essence",
    essenceFoundationStick: "Fond de teint en stick essence",
    essenceBrowLift: "Colle sourcils Brow Lift & Freeze essence",
    essenceCushionFoundation: "Fond de teint cushion silky essence",
    essenceLipliner: "Crayon lèvres Line & STAIN essence",
    essenceCamouflageConcealer: "Correcteur matt CAMOUFLAGE+ essence",
    essenceSatinEyeliner: "Eyeliner gel Satin Blend essence",
    essenceWaterBlush: "Blush sérum Water Dew essence",
    essenceMilkyBalm: "Baume lèvres Milky Glazed essence",
    essencePartyMascara: "Mascara Lash Princess Party essence",
    essenceBrownPalette: "Mini palette Brown Edition essence",
    topfaceBrowGel: "Gel à sourcils InStyle Topface",
    topfaceCcCream: "Crème CC Natural Glow SPF 50 Topface",
    topfaceConcealer: "Anti-cernes Super Match Topface",
    topfaceFoundation: "Fond de teint Skin Editor Matte Topface",
    topfaceSensitiveConcealer: "Correcteur Sensitive 3-en-1 Topface",
    topfaceBbCream: "BB crème Skin Editor Topface",
    topfacePrimer: "Base matifiante Skin Editor Topface",
    topfaceBrowWax: "Cire coiffante pour sourcils Topface",
    topfaceLipstick: "Rouge à lèvres Topface",
    topfacePowder: "Poudre matifiante Skin Editor Topface",
    topfaceBakedChoice: "Poudre cuite Baked Choice Rich Touch Topface",
    flormarPrimer: "Base illuminatrice Flormar",
    flormarKissGloss: "Gloss Kiss Me More Flormar",
    flormarSheerLipstick: "Rouge Sheer Up Intense Flormar",
    flormarPerfectConcealer: "Anti-cernes liquide Perfect Coverage Flormar",
    flormarStayPerfect: "Anti-cernes Stay Perfect Flormar",
    flormarBase: "Base de maquillage Flormar",
    flormarLipstick: "Rouge à lèvres crémeux Flormar",
    flormarFoundation: "Fond de teint Perfect Coverage SPF 15 Flormar",
    flormarPowder: "Poudre libre Flormar",
    flormarBlush: "Blush Flormar",
    flormarMascara: "Mascara Longer Than Ever Flormar",
    flormarSaleSet: "Coffret maquillage Black November Flormar",
    flormarSettingSpray: "Spray fixateur mat All Day Fix Flormar",
    flormarLipBooster: "Gloss Dewy Lip Booster Flormar",
    flormarBbCream: "BB crème SPF 20 Flormar",
    flormarPinkLipstick: "Rouge à lèvres rose nude Flormar",
    flormarPack: "Coffret maquillage hiver Flormar",
    goldenRoseBlush: "Blush Nude Look Golden Rose",
    mycHighlighter: "Enlumineur Glow MYC",
    catriceHdFoundation: "Fond de teint HD Liquid Coverage Catrice",
    catriceTrueSkinConcealer: "Anti-cernes True Skin High Cover Catrice",
    catriceSettingPowder: "Poudre fixatrice Soft Blur Matte Catrice",
    catriceBakedBlush: "Blush cuit Soft Glam Catrice",
    catriceCheekFlirt: "Stick visage Cheek Flirt Catrice",
    catriceEyeBrightener: "Soin éclaircissant contour des yeux Instant Awake Catrice",
    catriceBrowPencil: "Crayon sourcils Slim'Matic Ultra Precise Catrice",
    catriceLipBalm: "Baume à lèvres Care in Colours Catrice",
    catriceBlushPalette: "Palette Blush Affair crème et poudre Catrice",
    catriceLipGlaze: "Gloss Obsessed Lip Glaze Catrice",
    catriceDreamPrimer: "Base 10-en-1 Ten!sational Dream Catrice",
    catriceSerumConcealer: "Anti-cernes sérum Instant Bright Catrice",
    catriceLipLinerCollection: "Collection de crayons à lèvres Catrice",
    catriceGelGlideLiner: "Crayon à lèvres Gel Glide Longlasting Catrice",
    catricePlumpingLiner: "Crayon à lèvres repulpant Catrice",
    centellaCollection: "Collection de soins Centella",
    centellaSerum: "Sérum apaisant Centella",
    bojCleanser: "Gel nettoyant Green Plum Beauty of Joseon",
    anuaSerumDuo: "Duo de sérums Anua",
    anuaGreenTeaCare: "Soin pores au thé vert Anua",
    koreanHydratingCleanser: "Nettoyant hydratant coréen",
    koreanGlowSerum: "Sérum éclat coréen",
    koreanSerumCollection: "Collection de sérums coréens",
    koreanCushionCompact: "Compact cushion coréen",
    koreanSkincareSet: "Set de soins coréens",
    koreanNailOil: "Huile coréenne pour ongles et cuticules",
    creamDescription: "Une crème visage riche et hydratante qui laisse la peau douce et confortable toute la journée.",
    serumDescription: "Un sérum quotidien léger qui aide à rafraîchir et illuminer l'apparence de la peau.",
    lipstickDescription: "Un rouge à lèvres nude crémeux au fini doux, idéal au quotidien.",
    blushPaletteDescription: "Une palette de blush rose facile à estomper pour un effet bonne mine naturel.",
    cleanserDescription: "Un nettoyant doux qui élimine les impuretés sans dessécher la peau.",
    brushSetDescription: "Un set polyvalent de pinceaux doux pour une application uniforme du maquillage.",
    chanelLipstickDescription: "Un rouge à lèvres Rouge Coco intemporel pour un fini élégant et confortable.",
    essenceMascaraDescription: "Le mascara I Love Extreme essence pour un regard intense et des cils bien définis.",
    essenceGlossDescription: "Un gloss brillant pour des lèvres à l'effet lumineux et pulpeux.",
    essenceTintDescription: "Une encre légère pour apporter une touche de couleur aux lèvres et aux joues.",
    essenceLimitsMascaraDescription: "Un mascara allongeant pour des cils définis et rehaussés.",
    essenceLimitsPinkMascaraDescription: "Le mascara Lash Without Limits essence en emballage rose.",
    essenceBlushDescription: "Un blush poudre doux pour un effet bonne mine naturel.",
    essenceLipOilDescription: "Une huile à lèvres hydratante au fini brillant.",
    essenceLashPrincessDescription: "Le mascara Lash Princess vert et noir pour un regard intense.",
    essenceBakedBlushDescription: "Un blush cuit légèrement lumineux pour un teint frais.",
    essencePowderDescription: "Une poudre libre fixatrice au fini mat.",
    essenceJuicyBombDescription: "Un gloss brillant pour des lèvres éclatantes et pulpeuses.",
    essencePeptideLipDescription: "Un soin lèvres brillant pour des lèvres lisses et confortables.",
    essenceFoundationStickDescription: "Un fond de teint en stick pratique pour une couvrance modulable.",
    essenceBrowLiftDescription: "Une colle transparente pour relever et fixer les sourcils.",
    essenceCushionFoundationDescription: "Un fond de teint cushion soyeux pour un teint lisse et lumineux.",
    essenceLiplinerDescription: "Un crayon lèvres précis pour une couleur longue tenue.",
    essenceCamouflageConcealerDescription: "Un correcteur mat pour couvrir les imperfections.",
    essenceSatinEyelinerDescription: "Un eyeliner gel lisse pour un tracé précis et facile à estomper.",
    essenceWaterBlushDescription: "Un blush sérum aqueux pour une couleur fraîche et lumineuse.",
    essenceMilkyBalmDescription: "Un baume lèvres lacté pour des lèvres douces, brillantes et confortables.",
    essencePartyMascaraDescription: "Un mascara Lash Princess noir intense pour des cils spectaculaires.",
    essenceBrownPaletteDescription: "Une mini palette d'ombres marrons pour des maquillages doux ou intenses.",
    topfaceBrowGelDescription: "Un gel et une brosse pour définir et structurer les sourcils.",
    topfaceConcealerDescription: "Un anti-cernes hydratant au fini naturel.",
    topfaceFoundationDescription: "Un fond de teint mat longue tenue avec SPF 20.",
    topfaceSensitiveConcealerDescription: "Un correcteur 3-en-1 présenté en plusieurs teintes.",
    topfaceBbCreamDescription: "Une BB crème légère à fini mat pour le quotidien.",
    topfacePrimerDescription: "Une base matifiante pour préparer la peau avant le maquillage.",
    topfaceBrowWaxDescription: "Une cire coiffante avec brosse pour structurer les sourcils.",
    topfaceLipstickDescription: "Un rouge à lèvres crémeux dans une teinte rose douce.",
    topfacePowderDescription: "Une poudre matifiante pour fixer le maquillage.",
    topfaceBakedChoiceDescription: "Une poudre compacte cuite au fini délicatement lumineux.",
    flormarPrimerDescription: "Une base illuminatrice pour préparer la peau au maquillage.",
    flormarKissGlossDescription: "Un gloss brillant de la collection Kiss Me More.",
    flormarSheerLipstickDescription: "Un rouge à lèvres léger à la couleur modulable.",
    flormarPerfectConcealerDescription: "Un anti-cernes liquide de la gamme Perfect Coverage.",
    flormarStayPerfectDescription: "Un anti-cernes crémeux pour un teint uniforme.",
    flormarBaseDescription: "Une base de maquillage légère pour votre routine beauté.",
    flormarLipstickDescription: "Un rouge à lèvres crémeux dans une teinte nude naturelle.",
    flormarFoundationDescription: "Fond de teint Perfect Coverage avec SPF 15.",
    flormarPowderDescription: "Une poudre libre au fini doux et mat.",
    flormarBlushDescription: "Un blush compact rose pour une touche de fraîcheur.",
    flormarMascaraDescription: "Un mascara pour définir et allonger l'apparence des cils.",
    flormarSaleSetDescription: "Un coffret maquillage Flormar présenté sur l'image Black November.",
    flormarSettingSprayDescription: "Un spray fixateur mat pour terminer votre maquillage.",
    flormarLipBoosterDescription: "Un gloss hydratant au fini brillant.",
    flormarBbCreamDescription: "Une BB crème SPF 20 pour un maquillage quotidien.",
    flormarPinkLipstickDescription: "Un rouge à lèvres rose nude Flormar.",
    flormarPackDescription: "Un coffret Flormar avec une sélection de produits maquillage.",
    goldenRoseBlushDescription: "Un blush Nude Look doux qui apporte une touche de couleur fraîche aux joues.",
    mycHighlighterDescription: "Un enlumineur lumineux pour un fini délicatement rayonnant.",
    catriceTrueSkinConcealerDescription: "Un anti-cernes hydratant et couvrant au fini résistant à l'eau.",
    catriceSettingPowderDescription: "Une poudre fixatrice floutante au fini mat et lisse.",
    catriceBakedBlushDescription: "Un blush cuit qui apporte une touche de couleur subtilement lumineuse.",
    catriceCheekFlirtDescription: "Un stick crémeux pour apporter une touche de couleur aux joues.",
    catriceEyeBrightenerDescription: "Un baume illuminateur pour un contour des yeux frais.",
    catriceBrowPencilDescription: "Un crayon à sourcils rétractable précis avec goupillon.",
    catriceLipBalmDescription: "Un baume teinté confortable de la gamme Care in Colours.",
    catriceBlushPaletteDescription: "Une palette duo associant des textures de blush crème et poudre.",
    catriceLipGlazeDescription: "Un gloss pour les lèvres au fini lisse et brillant.",
    catriceDreamPrimerDescription: "Une base 10-en-1 pour préparer et hydrater la peau avant le maquillage.",
    catriceSerumConcealerDescription: "Un anti-cernes sérum à couvrance moyenne et longue tenue.",
    catriceLipLinerCollectionDescription: "Une sélection de crayons à lèvres Catrice en plusieurs teintes.",
    catriceGelGlideLinerDescription: "Un crayon gel pour définir les lèvres avec une tenue longue durée.",
    catricePlumpingLinerDescription: "Un crayon repulpant pour définir et dessiner les lèvres.",
    centellaCollectionDescription: "Une sélection de soins Centella présentés ensemble.",
    centellaSerumDescription: "Un sérum léger à la centella pour une routine apaisante.",
    bojCleanserDescription: "Un gel nettoyant doux à la prune verte pour le nettoyage quotidien.",
    anuaSerumDuoDescription: "Deux sérums Anua aux formules à l'acide azélaïque et à la niacinamide.",
    anuaGreenTeaCareDescription: "Un soin au thé vert pour une routine fraîche et équilibrée.",
    koreanHydratingCleanserDescription: "Un nettoyant coréen hydratant pour une peau propre et confortable.",
    koreanGlowSerumDescription: "Un sérum coréen éclat pour une routine visage lumineuse.",
    koreanSerumCollectionDescription: "Une collection de sérums coréens pour les soins quotidiens.",
    koreanCushionCompactDescription: "Un fond de teint cushion coréen pour un résultat uniforme.",
    koreanSkincareSetDescription: "Un set coréen complet pour votre routine quotidienne.",
    koreanNailOilDescription: "Une huile nourrissante pour les ongles et les cuticules.",
    addToBag: "Ajouter au panier", viewDetails: "Voir les détails",
    howToUse: "Mode et moment d'utilisation",
    closeDetails: "Fermer les détails du produit",
    noResults: "Aucun produit trouvé. Essayez une autre recherche.",
    storyEyebrow: "QUELQUES MOTS SUR NOUS",
    storyTitle: "La beauté est un ressenti,<br><em>pas une norme.</em>",
    storyDescription: "Chez Lumière Beauty, nous pensons que chacun mérite un moment de bien-être. Notre boutique réunit soins, maquillage et essentiels beauté pour votre quotidien.",
    discoverMore: "En savoir plus",
    newsletterEyebrow: "RESTEZ ÉCLATANTE",
    newsletterTitle: "Un peu de beauté dans votre boîte mail.",
    newsletterDescription: "Recevez nos nouveautés, inspirations beauté et actualités.",
    emailPlaceholder: "Saisissez votre adresse e-mail", subscribe: "S'abonner",
    footerTagline: "Votre destination beauté au quotidien.", emailUs: "Nous écrire",
    contactDetails: "Coordonnées", casablanca: "Casablanca",
    copyright: "Tous droits réservés.", shoppingBag: "Votre panier",
    closeCart: "Fermer le panier", emptyCart: "Votre panier attend une jolie surprise.",
    total: "Total",
    deliveryInformation: "Informations de livraison",
    customerName: "Nom complet", customerPhone: "Téléphone",
    deliveryArea: "Zone de livraison", withinCasa: "À Casablanca",
    outsideCasa: "Hors Casablanca", city: "Ville",
    fullAddress: "Adresse complète (quartier, rue, immeuble)",
    subtotal: "Sous-total", delivery: "Livraison", free: "Offerte",
    freeDeliveryHint: "Livraison gratuite pour les commandes de plus de 250 DH.",
    freeDeliveryUnlocked: "Votre commande bénéficie de la livraison gratuite !",
    sendOrder: "Confirmer la commande",
    orderPrivacyNote: "Les commandes sont enregistrées uniquement dans ce navigateur. Contactez la boutique pour organiser la livraison ; le paiement en ligne n'est pas disponible.",
    orderReceived: "Commande enregistrée dans ce navigateur. Contactez la boutique pour organiser la livraison.",
    orderFailed: "Impossible d'enregistrer votre commande. Réessayez plus tard.",
    selectLanguage: "Choisir la langue", each: "l'unité",
    addedToBag: "ajouté à votre panier !", emptyBagToast: "Votre panier est vide !",
    subscribed: "Merci pour votre inscription !"
  },
  ar: {
    announcement: "✨ القليل من الجمال، والكثير من الثقة — مرحباً بكم في Lumière Beauty",
    home: "الرئيسية", shop: "تسوقي", skincare: "العناية بالبشرة", makeup: "المكياج",
    ourStory: "قصتنا", contact: "اتصلي بنا", bag: "السلة",
    heroEyebrow: "طقوس جمالك اليومية",
    heroTitle: "تألقي بكل<br><em>ثقة.</em>",
    heroDescription: "اكتشفي مستلزمات الجمال التي تحتفي بإشراقتك الطبيعية. روتين بسيط ونتائج جميلة.",
    exploreCollection: "اكتشفي المجموعة",
    heroNote: "يبدأ الجمال بالاهتمام بنفسك.",
    benefitRoutine: "مصممة لروتينك", benefitEssentials: "أساسيات الجمال",
    benefitDetails: "تفاصيل جميلة",
    categoryEyebrow: "اكتشفي المفضلة لديك",
    categoryTitle: "تسوقي حسب <em>الفئة</em>",
    categoryDescription: "كل ما تحتاجينه لروتين جمالك.",
    careForSkin: "اعتني ببشرتك", expressBeauty: "عبّري عن جمالك",
    shopEyebrow: "اختيارات الجمال", shopTitle: "<em>الأكثر مبيعاً</em> لدينا",
    shopDescription: "اكتشفي التفاصيل الصغيرة التي تمنحك الإشراقة.",
    essenceEyebrow: "اختيارات إيسنس", essenceTitle: "منتجات <em>essence</em>",
    essenceDescription: "اكتشفي مستحضرات المكياج المفضلة من essence.",
    topfaceEyebrow: "اختيارات توب فيس", topfaceTitle: "اكتشفي <em>Topface</em>",
    topfaceDescription: "مستحضرات المكياج اليومية المفضلة من Topface.",
    flormarEyebrow: "اختيارات فلورمار", flormarTitle: "اكتشفي <em>Flormar</em>",
    flormarDescription: "منتجات فلورمار المفضلة وباقة المكياج بثمن 250 درهماً.",
    catriceEyebrow: "اختيارات كاتريس", catriceTitle: "اكتشفي <em>Catrice</em>",
    catriceDescription: "اكتشفي مستحضرات كاتريس المفضلة للوجه والشفاه.",
    koreanSkincareEyebrow: "اختيارات العناية الكورية",
    koreanSkincareTitle: "منتجات العناية <em>الكورية</em>",
    koreanSkincareDescription: "اكتشفي مستحضرات العناية الكورية من سنتيلا وبيوتي أوف جوسون وأنوا.",
    koreanSkincareNav: "العناية الكورية",
    koreanSkincareCardDescription: "اكتشفي مستحضرات العناية الكورية.",
    shopByBrand: "تسوقي حسب الماركة",
    all: "الكل", searchProducts: "ابحثي عن المنتجات...", bestseller: "الأكثر مبيعاً",
    new: "جديد", trending: "رائج", skincareUpper: "العناية بالبشرة", makeupUpper: "المكياج",
    accessoriesUpper: "الإكسسوارات", cream: "كريم مرطب للوجه",
    serum: "سيروم الإشراقة اليومية", lipstick: "أحمر شفاه بلون نيود ناعم",
    blushPalette: "لوحة أحمر خدود وردية", cleanser: "غسول لطيف للوجه",
    brushSet: "مجموعة فرش التجميل", chanelLipstick: "أحمر شفاه روج كوكو من شانيل",
    essenceMascara: "ماسكارا آي لوف إكستريم من إيسنس",
    essenceGloss: "ملمع شفاه إكستريم شاين فوليوم من essence",
    essenceTint: "تينت وات أ تينت للشفاه والخدود من essence",
    essenceLimitsMascara: "ماسكارا لاش وذاوت ليمتس من essence",
    essenceLimitsPinkMascara: "ماسكارا لاش وذاوت ليمتس الوردية من essence",
    essenceBlush: "أحمر خدود ذا بلاش من essence",
    essenceLipOil: "زيت شفاه هيدرا كيس من essence",
    essenceLashPrincess: "ماسكارا لاش برنسيس من essence",
    essenceBakedBlush: "أحمر خدود سوفت بيكد من essence",
    essencePowder: "بودرة سائبة فيكس آند لاست 14 ساعة من essence",
    essenceJuicyBomb: "ملمع شفاه جوسي بومب من essence",
    essencePeptideLip: "علاج شفاه سوبر بيبتيد من essence",
    essenceFoundationStick: "فاونديشن ستك من essence",
    essenceBrowLift: "جِل تثبيت ورفع الحواجب من essence",
    essenceCushionFoundation: "فاونديشن كوشن سيلكي من essence",
    essenceLipliner: "قلم شفاه لاين اند ستين من essence",
    essenceCamouflageConcealer: "كونسيلر كاموفلاج مات من essence",
    essenceSatinEyeliner: "آيلاينر جل ساتن بلند من essence",
    essenceWaterBlush: "أحمر خدود سيروم واتر ديو من essence",
    essenceMilkyBalm: "مرطب شفاه ميلكي غليزد من essence",
    essencePartyMascara: "ماسكارا لاش برنسيس بارتي من essence",
    essenceBrownPalette: "لوحة ظلال براون إديشن من essence",
    topfaceBrowGel: "جل الحواجب إنستايل من توب فيس",
    topfaceCcCream: "كريم سي سي ناتشورال جلو SPF 50 من توب فيس",
    topfaceConcealer: "كونسيلر سوبر ماتش من توب فيس",
    topfaceFoundation: "فاونديشن سكين إديتور مات من توب فيس",
    topfaceSensitiveConcealer: "كونسيلر سينسيتيف 3 في 1 من توب فيس",
    topfaceBbCream: "كريم بي بي سكين إديتور من توب فيس",
    topfacePrimer: "برايمر سكين إديتور مات من توب فيس",
    topfaceBrowWax: "شمع تصفيف الحواجب من توب فيس",
    topfaceLipstick: "أحمر شفاه من توب فيس",
    topfacePowder: "بودرة سكين إديتور مات من توب فيس",
    topfaceBakedChoice: "بودرة بيكد تشويس ريتش تاتش من توب فيس",
    flormarPrimer: "برايمر مضيء من فلورمار",
    flormarKissGloss: "ملمع شفاه كيس مي مور من فلورمار",
    flormarSheerLipstick: "أحمر شفاه شير أب إنتنس من فلورمار",
    flormarPerfectConcealer: "كونسيلر سائل بيرفكت كفرج من فلورمار",
    flormarStayPerfect: "كونسيلر ستاي بيرفكت من فلورمار",
    flormarBase: "قاعدة مكياج من فلورمار",
    flormarLipstick: "أحمر شفاه كريمي من فلورمار",
    flormarFoundation: "فاونديشن بيرفكت كفرج بعامل حماية 15 من فلورمار",
    flormarPowder: "بودرة سائبة من فلورمار",
    flormarBlush: "أحمر خدود من فلورمار",
    flormarMascara: "ماسكارا لونغر ذان إيفر من فلورمار",
    flormarSaleSet: "مجموعة مكياج بلاك نوفمبر من فلورمار",
    flormarSettingSpray: "بخاخ تثبيت مطفي أول داي فيكس من فلورمار",
    flormarLipBooster: "ملمع ديوي ليب بوستر من فلورمار",
    flormarBbCream: "كريم بي بي بعامل حماية 20 من فلورمار",
    flormarPinkLipstick: "أحمر شفاه نيود وردي من فلورمار",
    flormarPack: "باقة مكياج شتوية من فلورمار",
    goldenRoseBlush: "أحمر خدود نيود لوك من غولدن روز",
    mycHighlighter: "هايلايتر جلو من MYC",
    catriceHdFoundation: "فاونديشن إتش دي ليكويد كفرج من كاتريس",
    catriceTrueSkinConcealer: "كونسيلر ترو سكين هاي كفر من كاتريس",
    catriceSettingPowder: "بودرة تثبيت سوفت بلر مات من كاتريس",
    catriceBakedBlush: "أحمر خدود سوفت غلام المخبوز من كاتريس",
    catriceCheekFlirt: "عصا تشيك فليرت للوجه من كاتريس",
    catriceEyeBrightener: "مضيء تحت العين إنستانت أويك من كاتريس",
    catriceBrowPencil: "قلم حواجب سليم ماتيك ألترا بريسايز من كاتريس",
    catriceLipBalm: "مرطب شفاه كير إن كولورز من كاتريس",
    catriceBlushPalette: "لوحة بلاشر أفير كريم وبودرة من كاتريس",
    catriceLipGlaze: "ملمع غلوس أوبسيسد من كاتريس",
    catriceDreamPrimer: "برايمر تنسيشونال 10 في 1 من كاتريس",
    catriceSerumConcealer: "كونسيلر سيروم إنستانت برايت من كاتريس",
    catriceLipLinerCollection: "تشكيلة أقلام تحديد الشفاه من كاتريس",
    catriceGelGlideLiner: "قلم تحديد الشفاه جل غلايد طويل الثبات من كاتريس",
    catricePlumpingLiner: "قلم تحديد شفاه مكثف من كاتريس",
    centellaCollection: "مجموعة مستحضرات سنتيلا للعناية بالبشرة",
    centellaSerum: "سيروم سنتيلا المهدئ",
    bojCleanser: "غسول البرقوق الأخضر من بيوتي أوف جوسون",
    anuaSerumDuo: "مجموعة سيروم أنوا",
    anuaGreenTeaCare: "عناية أنوا للمسام بالشاي الأخضر",
    koreanHydratingCleanser: "غسول كوري مرطب",
    koreanGlowSerum: "سيروم كوري للبشرة المتوهجة",
    koreanSerumCollection: "مجموعة سيرومات كورية",
    koreanCushionCompact: "بودرة كوشن كورية",
    koreanSkincareSet: "مجموعة عناية كورية",
    koreanNailOil: "زيت كوري للأظافر وجلد الأظافر",
    creamDescription: "كريم غني ومرطب للوجه يمنح البشرة نعومة وراحة طوال اليوم.",
    serumDescription: "سيروم يومي خفيف يساعد على إنعاش البشرة وإبراز إشراقتها.",
    lipstickDescription: "أحمر شفاه كريمي بلون نيود ناعم لإطلالة يومية سهلة.",
    blushPaletteDescription: "لوحة أحمر خدود بدرجات وردية سهلة الدمج لإشراقة طبيعية.",
    cleanserDescription: "غسول يومي لطيف ينظف البشرة من الشوائب دون أن يسبب جفافها.",
    brushSetDescription: "مجموعة متعددة الاستخدامات من فرش المكياج الناعمة لتوزيع متجانس.",
    chanelLipstickDescription: "أحمر شفاه روج كوكو لإطلالة أنيقة ومريحة.",
    essenceMascaraDescription: "ماسكارا آي لوف إكستريم من إيسنس لإبراز الرموش ومنحها إطلالة قوية.",
    essenceGlossDescription: "ملمع شفاه لامع يمنح الشفاه مظهراً مشرقاً وأكثر امتلاءً.",
    essenceTintDescription: "تينت خفيف لإضافة لون منعش للشفاه والخدود.",
    essenceLimitsMascaraDescription: "ماسكارا لتطويل الرموش وإبرازها.",
    essenceLimitsPinkMascaraDescription: "ماسكارا لاش وذاوت ليمتس من essence بعبوة وردية.",
    essenceBlushDescription: "أحمر خدود بودرة ناعم لإطلالة طبيعية.",
    essenceLipOilDescription: "زيت شفاه مرطب بلمسة لامعة.",
    essenceLashPrincessDescription: "ماسكارا لاش برنسيس الخضراء والسوداء لإطلالة رموش قوية.",
    essenceBakedBlushDescription: "أحمر خدود مخبوز بلمعة ناعمة وإشراقة لطيفة.",
    essencePowderDescription: "بودرة تثبيت سائبة بلمسة نهائية مطفية.",
    essenceJuicyBombDescription: "ملمع شفاه لامع لإطلالة شفاه لذيذة ومشرقة.",
    essencePeptideLipDescription: "علاج شفاه لامع لإطلالة ناعمة ومريحة.",
    essenceFoundationStickDescription: "فاونديشن ستك عملي بتغطية قابلة للبناء.",
    essenceBrowLiftDescription: "جل واضح لرفع الحواجب وتثبيت الشعر.",
    essenceCushionFoundationDescription: "فاونديشن كوشن ناعم لبشرة ملساء ومشرقة.",
    essenceLiplinerDescription: "قلم شفاه دقيق لتحديد الشفاه بلون يدوم.",
    essenceCamouflageConcealerDescription: "كونسيلر مطفي لتغطية العيوب وتوحيد لون البشرة.",
    essenceSatinEyelinerDescription: "آيلاينر جل ناعم لرسم العين بدقة ودمجه بسهولة.",
    essenceWaterBlushDescription: "أحمر خدود سيروم مائي لإطلالة طرية ومنعشة.",
    essenceMilkyBalmDescription: "مرطب شفاه لامع للحفاظ على نعومة الشفاه وراحتها.",
    essencePartyMascaraDescription: "ماسكارا لاش برنسيس سوداء عميقة لرموش بارتي قوية.",
    essenceBrownPaletteDescription: "لوحة ظلال ميني بدرجات البني لمكياج ناعم أو قوي.",
    topfaceBrowGelDescription: "جل مع فرشاة لتحديد الحواجب وترتيبها.",
    topfaceConcealerDescription: "كونسيلر مرطب بلمسة طبيعية.",
    topfaceFoundationDescription: "فاونديشن مطفي طويل الثبات مع عامل حماية 20.",
    topfaceSensitiveConcealerDescription: "كونسيلر 3 في 1 معروض بعدة درجات للبشرة.",
    topfaceBbCreamDescription: "كريم بي بي خفيف بلمسة مطفية للاستخدام اليومي.",
    topfacePrimerDescription: "برايمر مطفي لتحضير البشرة قبل المكياج.",
    topfaceBrowWaxDescription: "شمع تصفيف مع فرشاة لترتيب الحواجب.",
    topfaceLipstickDescription: "أحمر شفاه كريمي بدرجة وردية ناعمة.",
    topfacePowderDescription: "بودرة مطفية لتثبيت المكياج.",
    topfaceBakedChoiceDescription: "بودرة مضغوطة مخبوزة بلمسة مضيئة وناعمة.",
    flormarPrimerDescription: "برايمر مضيء لتحضير البشرة قبل وضع المكياج.",
    flormarKissGlossDescription: "ملمع شفاه لامع من مجموعة كيس مي مور.",
    flormarSheerLipstickDescription: "أحمر شفاه خفيف بلون قابل للتدرج.",
    flormarPerfectConcealerDescription: "كونسيلر سائل من مجموعة بيرفكت كفرج.",
    flormarStayPerfectDescription: "كونسيلر كريمي لمظهر بشرة موحد.",
    flormarBaseDescription: "قاعدة مكياج خفيفة لروتينك الجمالي.",
    flormarLipstickDescription: "أحمر شفاه كريمي بدرجة نيود طبيعية.",
    flormarFoundationDescription: "فاونديشن بيرفكت كفرج بعامل حماية 15.",
    flormarPowderDescription: "بودرة سائبة بلمسة ناعمة ومطفية.",
    flormarBlushDescription: "أحمر خدود وردي مضغوط لإضافة لمسة منعشة.",
    flormarMascaraDescription: "ماسكارا لإبراز الرموش ومنحها مظهراً أطول.",
    flormarSaleSetDescription: "مجموعة مكياج فلورمار كما تظهر في صورة بلاك نوفمبر.",
    flormarSettingSprayDescription: "بخاخ تثبيت مطفي لإنهاء إطلالة المكياج.",
    flormarLipBoosterDescription: "ملمع شفاه مرطب بلمسة لامعة.",
    flormarBbCreamDescription: "كريم بي بي بعامل حماية 20 للمكياج اليومي.",
    flormarPinkLipstickDescription: "أحمر شفاه فلورمار بدرجة نيود وردية.",
    flormarPackDescription: "باقة من فلورمار تضم مجموعة مختارة من منتجات المكياج.",
    goldenRoseBlushDescription: "أحمر خدود نيود لوك ناعم يضيف لمسة لون منعشة للخدين.",
    mycHighlighterDescription: "هايلايتر مضيء لإطلالة مشرقة وناعمة.",
    catriceTrueSkinConcealerDescription: "كونسيلر مرطب بتغطية عالية ولمسة مقاومة للماء.",
    catriceSettingPowderDescription: "بودرة تثبيت ناعمة تمنح البشرة مظهراً مطفياً ومتجانساً.",
    catriceBakedBlushDescription: "أحمر خدود مخبوز يضيف لمسة لون مضيئة وناعمة.",
    catriceCheekFlirtDescription: "عصا كريمية للوجه تضيف لمسة لون منعشة للخدين.",
    catriceEyeBrightenerDescription: "بلسم مضيء لمنطقة تحت العين لإطلالة أكثر انتعاشاً.",
    catriceBrowPencilDescription: "قلم حواجب دقيق قابل لللف مع فرشاة لتمشيط الحواجب.",
    catriceLipBalmDescription: "مرطب شفاه ملون ومريح من مجموعة كير إن كولورز.",
    catriceBlushPaletteDescription: "لوحة مزدوجة تجمع بين أحمر الخدود الكريمي والبودرة.",
    catriceLipGlazeDescription: "ملمع شفاه بلمسة ناعمة ولامعة.",
    catriceDreamPrimerDescription: "برايمر 10 في 1 لتحضير البشرة وترطيبها قبل المكياج.",
    catriceSerumConcealerDescription: "كونسيلر سيروم بتغطية متوسطة وثبات طويل.",
    catriceLipLinerCollectionDescription: "تشكيلة من أقلام تحديد الشفاه من كاتريس بدرجات متعددة.",
    catriceGelGlideLinerDescription: "قلم جل لتحديد الشفاه بتركيبة طويلة الثبات.",
    catricePlumpingLinerDescription: "قلم تحديد شفاه مكثف لتحديد الشفاه ورسمها.",
    centellaCollectionDescription: "مجموعة مختارة من مستحضرات سنتيلا للعناية بالبشرة.",
    centellaSerumDescription: "سيروم سنتيلا خفيف لروتين مهدئ للعناية بالبشرة.",
    bojCleanserDescription: "غسول جل لطيف بالبرقوق الأخضر لتنظيف يومي منعش.",
    anuaSerumDuoDescription: "سيرومان من أنوا بتركيبتين من حمض الأزيليك والنياسيناميد.",
    anuaGreenTeaCareDescription: "مستحضر بالشاي الأخضر لروتين منعش ومتوازن للبشرة.",
    koreanHydratingCleanserDescription: "غسول كوري مرطب للبشرة النظيفة والمريحة.",
    koreanGlowSerumDescription: "سيروم كوري للبشرة لإطلالة مشرقة ومنتعشة.",
    koreanSerumCollectionDescription: "مجموعة سيرومات كورية للعناية اليومية.",
    koreanCushionCompactDescription: "كوشن كوري لتغطية ناعمة ومتجانسة.",
    koreanSkincareSetDescription: "مجموعة كورية متكاملة لروتين العناية اليومي.",
    koreanNailOilDescription: "زيت مغذٍ للأظافر وجلدة الأظافر.",
    addToBag: "أضيفي إلى السلة", viewDetails: "عرض تفاصيل المنتج",
    howToUse: "طريقة ووقت الاستعمال",
    closeDetails: "إغلاق تفاصيل المنتج",
    noResults: "لم يتم العثور على منتجات. جربي بحثاً آخر.",
    storyEyebrow: "نبذة عنا",
    storyTitle: "الجمال إحساس،<br><em>وليس معياراً.</em>",
    storyDescription: "نؤمن في Lumière Beauty أن كل شخص يستحق لحظة من السعادة. يجمع متجرنا منتجات العناية بالبشرة والمكياج وأساسيات الجمال لروتينك اليومي.",
    discoverMore: "اكتشفي المزيد",
    newsletterEyebrow: "حافظي على إشراقتك",
    newsletterTitle: "القليل من الجمال في بريدك.",
    newsletterDescription: "اشتركي لتصلك التحديثات وإلهامات الجمال والمنتجات الجديدة.",
    emailPlaceholder: "أدخلي بريدك الإلكتروني", subscribe: "اشتراك",
    footerTagline: "وجهتك اليومية للجمال.", emailUs: "راسلينا",
    contactDetails: "معلومات التواصل", casablanca: "الدار البيضاء",
    copyright: "جميع الحقوق محفوظة.", shoppingBag: "سلة التسوق",
    closeCart: "إغلاق السلة", emptyCart: "سلتك بانتظار شيء جميل.",
    total: "المجموع",
    deliveryInformation: "معلومات التوصيل",
    customerName: "الاسم الكامل", customerPhone: "رقم الهاتف",
    deliveryArea: "منطقة التوصيل", withinCasa: "داخل الدار البيضاء",
    outsideCasa: "خارج الدار البيضاء", city: "المدينة",
    fullAddress: "العنوان الكامل (الحي، الشارع، المبنى)",
    subtotal: "المجموع الفرعي", delivery: "التوصيل", free: "مجاني",
    freeDeliveryHint: "التوصيل مجاني للطلبات التي تتجاوز 250 درهماً.",
    freeDeliveryUnlocked: "طلبك مؤهل للتوصيل المجاني!",
    sendOrder: "تأكيد الطلب",
    orderPrivacyNote: "تُحفظ الطلبات في هذا المتصفح فقط. تواصلي مع المتجر لترتيب التوصيل؛ الدفع الإلكتروني غير متاح.",
    orderReceived: "تم حفظ الطلب في هذا المتصفح. تواصلي مع المتجر لترتيب التوصيل.",
    orderFailed: "تعذر حفظ الطلب. يرجى المحاولة لاحقاً.",
    selectLanguage: "اختاري اللغة", each: "للوحدة",
    addedToBag: "أُضيف إلى سلتك!", emptyBagToast: "سلة التسوق فارغة!",
    subscribed: "شكراً لاشتراكك!"
  }
};

const productUsageInstructions = {
  en: {
    mascara: "Use during makeup: brush from the roots to the tips with short upward strokes. Add another coat before it dries, and remove before bed.",
    lipColor: "Apply to the lips from the center outward. Add another layer for more color and reapply as needed.",
    lipLiner: "Outline the natural lip line with light strokes. Blend inward or fill the lips before applying lipstick.",
    tint: "Dab a small amount on the lips or cheeks and blend quickly. Build the color gradually.",
    browGel: "Brush through brows in the direction of hair growth to shape and set them.",
    browPencil: "Use short, light strokes to fill sparse areas in the direction of brow hairs, then brush through to soften.",
    concealer: "After skincare or foundation, dab a small amount under the eyes or on areas to cover. Tap gently to blend and build in thin layers.",
    foundation: "After skincare, apply a small amount to the face and blend from the center outward. Build coverage gradually.",
    primer: "Before makeup, smooth a thin layer over clean, moisturized skin. Let it settle before applying foundation.",
    powder: "After cream or liquid makeup, use a brush or puff to apply a small amount where you want to set makeup, especially the T-zone.",
    blush: "Apply a little to the cheeks and blend upward. Add more gradually to reach your preferred color.",
    cheekStick: "Swipe lightly onto the cheeks, then blend the edges with fingertips or a brush. Build gradually.",
    highlighter: "Apply lightly to high points such as cheekbones and the cupid's bow, then blend softly.",
    underEye: "Tap a small amount under the eyes over skincare or makeup, and blend gently without pulling the skin.",
    cleanser: "Use during your skincare routine: wet the face, gently massage a small amount over the skin while avoiding the eyes, then rinse thoroughly.",
    serum: "After cleansing, apply a few drops to clean, dry skin, then follow with moisturizer. In the daytime, finish with sunscreen and follow the product label.",
    skincareTreatment: "After cleansing, use as directed on the package, then moisturize. Patch-test before first use and stop if irritation occurs.",
    skincareSet: "Follow each item's directions. A typical order is cleanser, serum, then moisturizer; in the morning, finish with sunscreen.",
    makeupSet: "Use each item as directed on its label. Apply complexion products before powders, then finish with eye and lip products.",
    settingSpray: "Use as the final makeup step. Close your eyes, hold the spray at the distance stated on the package, and mist evenly.",
    general: "Use during your makeup routine. Apply a small amount at a time, blend as needed, and follow any specific directions on the package."
  },
  fr: {
    mascara: "À utiliser pendant le maquillage : brossez des racines vers les pointes par petits mouvements. Ajoutez une couche avant qu'elle ne sèche et démaquillez-vous avant de dormir.",
    lipColor: "Appliquez sur les lèvres du centre vers l'extérieur. Ajoutez une couche pour intensifier la couleur et renouvelez si nécessaire.",
    lipLiner: "Dessinez le contour naturel des lèvres par petits traits. Estompez vers l'intérieur ou remplissez les lèvres avant le rouge à lèvres.",
    tint: "Déposez une petite quantité sur les lèvres ou les joues et estompez rapidement. Intensifiez progressivement la couleur.",
    browGel: "Brossez les sourcils dans le sens de pousse des poils pour les mettre en forme et les fixer.",
    browPencil: "Comblez les zones clairsemées par petits traits légers dans le sens des poils, puis brossez pour adoucir le résultat.",
    concealer: "Après les soins ou le fond de teint, déposez une petite quantité sous les yeux ou sur les zones à corriger. Tapotez pour estomper et superposez de fines couches.",
    foundation: "Après les soins, appliquez une petite quantité sur le visage et estompez du centre vers l'extérieur. Augmentez la couvrance progressivement.",
    primer: "Avant le maquillage, appliquez une fine couche sur une peau propre et hydratée. Laissez-la se poser avant le fond de teint.",
    powder: "Après les produits crème ou liquides, appliquez un peu de poudre avec un pinceau ou une houppette sur les zones à fixer, notamment la zone T.",
    blush: "Appliquez une petite quantité sur les joues et estompez vers le haut. Intensifiez progressivement la couleur.",
    cheekStick: "Appliquez légèrement sur les joues, puis estompez les bords avec les doigts ou un pinceau. Intensifiez progressivement.",
    highlighter: "Appliquez légèrement sur les zones saillantes, comme les pommettes et l'arc de Cupidon, puis estompez.",
    underEye: "Tapotez une petite quantité sous les yeux, sur la peau préparée ou maquillée, et estompez sans tirer la peau.",
    cleanser: "Dans votre routine de soin, mouillez le visage, massez doucement une petite quantité en évitant les yeux, puis rincez soigneusement.",
    serum: "Après le nettoyage, appliquez quelques gouttes sur une peau propre et sèche, puis utilisez une crème hydratante. Le jour, terminez par une protection solaire et suivez l'étiquette.",
    skincareTreatment: "Après le nettoyage, utilisez selon les instructions de l'emballage, puis hydratez. Faites un test sur une petite zone avant la première utilisation et arrêtez en cas d'irritation.",
    skincareSet: "Suivez les instructions de chaque produit. En général : nettoyant, sérum, puis crème hydratante ; le matin, terminez par une protection solaire.",
    makeupSet: "Utilisez chaque produit selon son étiquette. Appliquez les produits de teint avant les poudres, puis terminez par les yeux et les lèvres.",
    settingSpray: "À utiliser en dernière étape du maquillage. Fermez les yeux, tenez le spray à la distance indiquée sur l'emballage et vaporisez uniformément.",
    general: "À utiliser pendant votre routine maquillage. Appliquez une petite quantité à la fois, estompez si nécessaire et suivez les instructions de l'emballage."
  },
  ar: {
    mascara: "يُستعمل أثناء وضع المكياج: مرّري الفرشاة من جذور الرموش إلى أطرافها بحركات قصيرة إلى الأعلى. أضيفي طبقة قبل أن تجف وأزيليه قبل النوم.",
    lipColor: "ضعيه على الشفاه من الوسط نحو الأطراف. أضيفي طبقة أخرى لمزيد من اللون وجددي وضعه عند الحاجة.",
    lipLiner: "ارسمي خط الشفاه الطبيعي بخطوط خفيفة. ادمجي اللون نحو الداخل أو املئي الشفاه قبل وضع أحمر الشفاه.",
    tint: "ضعي كمية صغيرة على الشفاه أو الخدين وادمجيها بسرعة. زيدي اللون تدريجياً.",
    browGel: "مرّري الفرشاة على الحواجب باتجاه نمو الشعر لترتيبها وتثبيتها.",
    browPencil: "املئي الفراغات بخطوط قصيرة وخفيفة باتجاه نمو شعر الحاجب، ثم مشّطي لتنعيم النتيجة.",
    concealer: "بعد العناية بالبشرة أو كريم الأساس، ضعي كمية قليلة تحت العينين أو على المناطق المراد تغطيتها. ربّتي بلطف للدمج وأضيفي طبقات رقيقة عند الحاجة.",
    foundation: "بعد العناية بالبشرة، ضعي كمية قليلة وادمجيها من وسط الوجه نحو الخارج. زيدي التغطية تدريجياً.",
    primer: "قبل المكياج، ضعي طبقة رقيقة على بشرة نظيفة ومرطبة واتركيها تستقر قبل وضع كريم الأساس.",
    powder: "بعد مستحضرات المكياج الكريمية أو السائلة، ضعي القليل بفرشاة أو إسفنجة على المناطق المراد تثبيتها، خصوصاً منطقة الجبهة والأنف والذقن.",
    blush: "ضعي كمية قليلة على الخدين وادمجيها إلى الأعلى. زيدي اللون تدريجياً حسب رغبتك.",
    cheekStick: "مرّريه بخفة على الخدين، ثم ادمجي الأطراف بالأصابع أو بفرشاة. زيدي اللون تدريجياً.",
    highlighter: "ضعيه بخفة على المناطق البارزة مثل عظمتي الخدين وقوس الشفاه، ثم ادمجيه بلطف.",
    underEye: "ربّتي بكمية قليلة تحت العينين فوق البشرة النظيفة أو المكياج، وادمجي بلطف دون شد البشرة.",
    cleanser: "ضمن روتين العناية، بلّلي الوجه ودلّكي كمية قليلة بلطف مع تجنب العينين، ثم اشطفي جيداً.",
    serum: "بعد تنظيف البشرة، ضعي بضع قطرات على بشرة نظيفة وجافة ثم استخدمي المرطب. في النهار، ضعي واقي الشمس واتبعي تعليمات العبوة.",
    skincareTreatment: "بعد تنظيف البشرة، استعمليه حسب تعليمات العبوة ثم ضعي المرطب. جرّبيه على مساحة صغيرة قبل أول استعمال وتوقفي إذا ظهر تهيّج.",
    skincareSet: "اتبعي تعليمات كل منتج. الترتيب المعتاد: غسول ثم سيروم ثم مرطب؛ وفي الصباح اختمي بواقي الشمس.",
    makeupSet: "استعملي كل منتج حسب تعليمات عبوته. ضعي مستحضرات البشرة قبل البودرة، ثم أكملي مكياج العينين والشفاه.",
    settingSpray: "يُستعمل كخطوة أخيرة للمكياج. أغلقي عينيك، وأمسكي العبوة على المسافة المكتوبة عليها، ثم رشي بالتساوي.",
    general: "يُستعمل ضمن روتين المكياج. ضعي كمية قليلة في كل مرة وادمجي عند الحاجة، واتبعي تعليمات العبوة."
  }
};

function getProductUsageType(productKey) {
  const key = productKey.toLowerCase();

  if (key === "centellacollection") return "skincareSet";
  if (key === "anuagreenteacare") return "skincareTreatment";
  if (key.includes("saleset") || key.endsWith("pack")) return "makeupSet";
  if (key.includes("settingspray")) return "settingSpray";
  if (key.includes("mascara")) return "mascara";
  if (key.includes("brow")) return key.includes("pencil") ? "browPencil" : "browGel";
  if (key.includes("eyebrightener")) return "underEye";
  if (key.includes("concealer")) return "concealer";
  if (key.includes("tint")) return "tint";
  if (key.includes("highlighter")) return "highlighter";
  if (key.includes("cheekflirt")) return "cheekStick";
  if (key.includes("blush")) return "blush";
  if (key.includes("liner")) return "lipLiner";
  if (key.includes("lip") || key.includes("gloss")) return "lipColor";
  if (key.includes("powder") || key.includes("bakedchoice")) return "powder";
  if (key.includes("primer") || key.endsWith("base")) return "primer";
  if (key.includes("foundation") || key.includes("bbcream") || key.includes("cccream")) return "foundation";
  if (key.includes("cleanser")) return "cleanser";
  if (key.includes("serum")) return "serum";
  return "general";
}

let currentLanguage = "en";
let currentProduct = null;
const productModal = document.getElementById("productModal");
const productModalImage = document.getElementById("productModalImage");
const productModalCategory = document.getElementById("productModalCategory");
const productModalTitle = document.getElementById("productModalTitle");
const productModalDescription = document.getElementById("productModalDescription");
const productModalUsage = document.getElementById("productModalUsage");
const productModalPrice = document.getElementById("productModalPrice");
const productModalAdd = document.getElementById("productModalAdd");

function setLanguage(language, refreshCart = true) {
  currentLanguage = translations[language] ? language : "en";
  const messages = translations[currentLanguage];

  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
  document.title = currentLanguage === "fr"
    ? "LUMIÈRE BEAUTY | Boutique beauté"
    : currentLanguage === "ar"
      ? "LUMIÈRE BEAUTY | متجر الجمال"
      : "LUMIÈRE BEAUTY | Beauty Store";

  document.querySelectorAll("[data-i18n]").forEach(element => {
    element.textContent = messages[element.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-html]").forEach(element => {
    element.innerHTML = messages[element.dataset.i18nHtml];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    element.placeholder = messages[element.dataset.i18nPlaceholder];
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach(element => {
    element.setAttribute("aria-label", messages[element.dataset.i18nAriaLabel]);
  });

  const managedProductId = currentProduct && currentProduct.dataset.managedProductId;
  if (managedContentReady) {
    renderManagedContent();
    if (managedProductId) {
      currentProduct = Array.from(document.querySelectorAll(".product-card"))
        .find(card => card.dataset.managedProductId === managedProductId) || null;
    }
  }
  if (refreshCart) updateCart();
  if (currentProduct) updateProductModal();
}

const languageSelector = document.getElementById("languageSelector");
languageSelector.addEventListener("change", () => setLanguage(languageSelector.value));
setLanguage(languageSelector.value, false);

// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");

  const icon = menuToggle.querySelector("i");
  icon.classList.toggle("fa-bars");
  icon.classList.toggle("fa-xmark");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");

    const icon = menuToggle.querySelector("i");
    icon.classList.add("fa-bars");
    icon.classList.remove("fa-xmark");
  });
});

// PRODUCT FILTERS
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("searchInput");
const noResults = document.getElementById("noResults");

let selectedCategory = "All";

function filterProducts() {
  const searchText = searchInput.value.toLowerCase();
  let visibleProducts = 0;

  document.querySelectorAll(".product-card").forEach(card => {
    const category = card.dataset.category;
    const title = card.querySelector("h3");
    const name = (card.dataset.name || title.textContent).toLowerCase();
    const translatedName = (
      (title.dataset.i18n && translations[currentLanguage][title.dataset.i18n])
      || title.textContent
    ).toLowerCase();

    const matchesCategory =
      selectedCategory === "All" || category === selectedCategory;

    const matchesSearch =
      name.includes(searchText) || translatedName.includes(searchText);

    if (matchesCategory && matchesSearch) {
      card.classList.remove("hidden");
      visibleProducts++;
    } else {
      card.classList.add("hidden");
    }
  });

  noResults.style.display = visibleProducts === 0 ? "block" : "none";
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    selectedCategory = button.dataset.filter;
    filterProducts();
  });
});

searchInput.addEventListener("input", filterProducts);

function getManagedText(record, field) {
  return record[`${field}_${currentLanguage}`] || record[`${field}_en`] || "";
}

function renderManagedProduct(record) {
  const categoryLabels = {
    Skincare: { en: "SKINCARE", fr: "SOINS", ar: "العناية بالبشرة" },
    Makeup: { en: "MAKEUP", fr: "MAQUILLAGE", ar: "المكياج" },
    Accessories: { en: "ACCESSORIES", fr: "ACCESSOIRES", ar: "الإكسسوارات" }
  };
  const title = getManagedText(record, "title");
  const card = document.createElement("article");
  card.className = "product-card";
  card.dataset.category = record.category;
  card.dataset.name = record.title_en;
  card.dataset.productKey = `managed-${record.id}`;
  card.dataset.managedProductId = record.id;

  const imageWrap = document.createElement("div");
  imageWrap.className = "product-image";
  const image = document.createElement("img");
  image.src = record.image_url;
  image.alt = title;
  image.loading = "lazy";
  imageWrap.appendChild(image);

  const info = document.createElement("div");
  info.className = "product-info";
  const category = document.createElement("span");
  category.className = "product-category";
  category.textContent = categoryLabels[record.category][currentLanguage];
  const heading = document.createElement("h3");
  heading.textContent = title;
  const details = document.createElement("button");
  details.className = "details-button";
  details.type = "button";
  details.dataset.productDetails = "";
  details.textContent = translations[currentLanguage].viewDetails;
  const bottom = document.createElement("div");
  bottom.className = "product-bottom";
  const price = document.createElement("strong");
  price.textContent = `${record.price} DH`;
  const addButton = document.createElement("button");
  addButton.className = "add-button";
  addButton.dataset.name = title;
  addButton.dataset.productKey = card.dataset.productKey;
  addButton.dataset.price = String(record.price);
  addButton.textContent = translations[currentLanguage].addToBag;
  const icon = document.createElement("i");
  icon.className = "fas fa-plus";
  addButton.append(" ", icon);
  bottom.append(price, addButton);
  info.append(category, heading, details, bottom);

  ["en", "fr", "ar"].forEach(language => {
    card.dataset[`description${language[0].toUpperCase()}${language.slice(1)}`] =
      record[`body_${language}`] || "";
  });
  card.append(imageWrap, info);
  return card;
}

function renderManagedBlock(record) {
  const card = document.createElement("article");
  card.className = "managed-content-card";

  if (record.image_url) {
    const image = document.createElement("img");
    image.src = record.image_url;
    image.alt = getManagedText(record, "title");
    image.loading = "lazy";
    card.appendChild(image);
  }

  const content = document.createElement("div");
  const title = document.createElement("h2");
  title.textContent = getManagedText(record, "title");
  const body = document.createElement("p");
  body.textContent = getManagedText(record, "body");
  content.append(title, body);

  if (record.link_url) {
    const link = document.createElement("a");
    link.className = "main-button";
    link.href = record.link_url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = translations[currentLanguage].discoverMore;
    content.appendChild(link);
  }

  card.appendChild(content);
  return card;
}

function renderManagedContent() {
  const productGrid = document.getElementById("productGrid");
  const contentSection = document.getElementById("managedContent");
  const contentGrid = document.getElementById("managedContentGrid");
  productGrid.replaceChildren();
  contentGrid.replaceChildren();

  managedEntries.forEach(record => {
    if (!record.active) return;
    if (record.kind === "product") productGrid.appendChild(renderManagedProduct(record));
    if (record.kind === "block") contentGrid.appendChild(renderManagedBlock(record));
  });

  contentSection.hidden = contentGrid.childElementCount === 0;
  filterProducts();
}

async function loadManagedContent() {
  try {
    const saved = localStorage.getItem("lumiere-site-content-v1");
    managedEntries = saved ? JSON.parse(saved) : [];
    if (!Array.isArray(managedEntries)) {
      throw new Error("Local site content must be a list.");
    }
    managedContentReady = true;
    renderManagedContent();
  } catch (error) {
    const status = document.getElementById("managedContentStatus");
    status.hidden = false;
    status.textContent = "Local store content could not be loaded.";
    console.error(error);
  }
}

window.addEventListener("storage", event => {
  if (event.key !== "lumiere-site-content-v1") return;

  try {
    managedEntries = event.newValue ? JSON.parse(event.newValue) : [];
    if (!Array.isArray(managedEntries)) {
      throw new Error("Local site content must be a list.");
    }
    renderManagedContent();
  } catch (error) {
    const status = document.getElementById("managedContentStatus");
    status.hidden = false;
    status.textContent = "Local store content could not be loaded.";
    console.error(error);
  }
});

// CATEGORY LINKS
document.querySelectorAll("[data-filter-link]").forEach(link => {
  link.addEventListener("click", () => {
    const category = link.dataset.filterLink;

    selectedCategory = category;

    filterButtons.forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.filter === category
      );
    });

    filterProducts();
  });
});

function updateProductModal() {
  const productKey = currentProduct.querySelector(".add-button").dataset.productKey;
  const messages = translations[currentLanguage];
  const managed = Boolean(currentProduct.dataset.managedProductId);
  const title = currentProduct.querySelector("h3").textContent;

  productModalImage.src = currentProduct.querySelector(".product-image img").src;
  productModalImage.alt = title;
  productModalCategory.textContent = managed
    ? currentProduct.querySelector(".product-category").textContent
    : messages[currentProduct.querySelector(".product-category").dataset.i18n];
  productModalTitle.textContent = title;
  productModalDescription.textContent = managed
    ? currentProduct.dataset[`description${currentLanguage[0].toUpperCase()}${currentLanguage.slice(1)}`]
    : messages[`${productKey}Description`];
  const usageType = managed && currentProduct.dataset.category === "Skincare"
    ? "skincareTreatment"
    : getProductUsageType(productKey);
  productModalUsage.textContent = productUsageInstructions[currentLanguage][usageType];
  productModalPrice.textContent = currentProduct.querySelector(".product-bottom strong").textContent;
  productModalAdd.dataset.name = title;
  productModalAdd.dataset.productKey = productKey;
  productModalAdd.dataset.price =
    currentProduct.querySelector(".add-button").dataset.price;
}

function openProductModal(card) {
  currentProduct = card;
  updateProductModal();
  productModal.hidden = false;
  document.body.classList.add("modal-open");
  productModal.querySelector(".product-modal-close").focus();
}

function closeProductModal() {
  productModal.hidden = true;
  document.body.classList.remove("modal-open");
  currentProduct = null;
}

document.addEventListener("click", event => {
  const button = event.target.closest("[data-product-details]");
  if (button) openProductModal(button.closest(".product-card"));
});

productModal.querySelectorAll("[data-close-product-modal]").forEach(button => {
  button.addEventListener("click", closeProductModal);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !productModal.hidden) closeProductModal();
});

// SHOPPING CART
let cart = [];

const cartButton = document.getElementById("cartButton");
const cartPanel = document.getElementById("cartPanel");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartSubtotal = document.getElementById("cartSubtotal");
const deliveryFeeElement = document.getElementById("deliveryFee");
const deliveryNote = document.getElementById("deliveryNote");
const cartTotal = document.getElementById("cartTotal");
const toast = document.getElementById("toast");
const deliveryArea = document.getElementById("deliveryArea");
const deliveryForm = document.getElementById("deliveryForm");

deliveryArea.addEventListener("change", updateCart);

function openCart() {
  cartPanel.classList.add("open");
  cartOverlay.classList.add("open");
}

function hideCart() {
  cartPanel.classList.remove("open");
  cartOverlay.classList.remove("open");
}

cartButton.addEventListener("click", openCart);
closeCart.addEventListener("click", hideCart);
cartOverlay.addEventListener("click", hideCart);

// ADD PRODUCTS
function addProductToCart(button) {
  const name = button.dataset.name;
  const productKey = button.dataset.productKey;
  const price = Number(button.dataset.price);
  const existingProduct = cart.find(item => item.productKey === productKey);

  if (existingProduct) {
    existingProduct.quantity++;
  } else {
    cart.push({ name, productKey, price, quantity: 1 });
  }

  updateCart();
  const productName = translations[currentLanguage][productKey] || name;
  showToast(`${productName} ${translations[currentLanguage].addedToBag}`);
}

document.addEventListener("click", event => {
  const button = event.target.closest(".add-button");
  if (button && button !== productModalAdd) addProductToCart(button);
});

productModalAdd.addEventListener("click", () => addProductToCart(productModalAdd));

// UPDATE CART
function updateCart() {
  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const messages = translations[currentLanguage];
  const shippingFee = cart.length === 0 ? 0 : calculateDeliveryFee(subtotal);
  const totalPrice = subtotal + shippingFee;

  cartCount.textContent = totalItems;
  cartSubtotal.textContent = `${subtotal} DH`;
  deliveryFeeElement.textContent = shippingFee === 0 && subtotal > 250
    ? messages.free
    : `${shippingFee} DH`;
  deliveryNote.textContent = subtotal > 250
    ? messages.freeDeliveryUnlocked
    : messages.freeDeliveryHint;
  cartTotal.textContent = `${totalPrice} DH`;

  if (cart.length === 0) {
    cartItems.innerHTML = `<p class="empty-cart">${messages.emptyCart}</p>`;
    return;
  }

  cartItems.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <div class="cart-item-info">
        <strong>${messages[item.productKey] || item.name}</strong>
        <span>${item.price} DH ${messages.each}</span>
      </div>

      <div class="quantity-controls">
        <button onclick="changeQuantity(${index}, -1)">−</button>
        <span>${item.quantity}</span>
        <button onclick="changeQuantity(${index}, 1)">+</button>
      </div>
    </div>
  `).join("");
}

function calculateDeliveryFee(subtotal) {
  if (subtotal > 250) return 0;
  return deliveryArea.value === "outside" ? 35 : 20;
}

// CHANGE PRODUCT QUANTITY
function changeQuantity(index, amount) {
  cart[index].quantity += amount;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  updateCart();
}

// NOTIFICATION
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

// SUBMIT ORDER
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast(translations[currentLanguage].emptyBagToast);
    return;
  }

  if (!deliveryForm.reportValidity()) return;

  submitOrder();
});

loadManagedContent();

function submitOrder() {
  const messages = translations[currentLanguage];
  const submitButton = document.getElementById("checkoutBtn");
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee = calculateDeliveryFee(subtotal);
  const customerOrder = {
    customer_name: document.getElementById("customerName").value.trim(),
    customer_phone: document.getElementById("customerPhone").value.trim(),
    delivery_area: deliveryArea.value,
    city: document.getElementById("deliveryCity").value.trim(),
    address: document.getElementById("deliveryAddress").value.trim(),
    items: cart.map(item => ({
      name: messages[item.productKey] || item.name,
      quantity: item.quantity,
      unit_price: item.price
    })),
    subtotal,
    delivery_fee: shippingFee,
    total: subtotal + shippingFee,
    status: "pending",
    created_at: new Date().toISOString()
  };

  submitButton.disabled = true;

  try {
    const savedOrders = localStorage.getItem(localOrderStorageKey);
    const orders = savedOrders ? JSON.parse(savedOrders) : [];
    if (!Array.isArray(orders)) {
      throw new Error("Saved local orders are invalid.");
    }

    orders.unshift({
      ...customerOrder,
      id: `local-${Date.now()}-${Math.random().toString(36).slice(2)}`
    });
    localStorage.setItem(localOrderStorageKey, JSON.stringify(orders));
    cart = [];
    deliveryForm.reset();
    updateCart();
    showToast(messages.orderReceived);
  } catch (error) {
    console.error("Could not save order locally:", error);
    showToast(messages.orderFailed);
  } finally {
    submitButton.disabled = false;
  }
}

// NEWSLETTER DEMO
document.getElementById("newsletterForm").addEventListener("submit", event => {
  event.preventDefault();

  document.getElementById("newsletterMessage").textContent =
    translations[currentLanguage].subscribed;

  event.target.reset();
});

// FOOTER YEAR
document.getElementById("year").textContent =
  new Date().getFullYear();