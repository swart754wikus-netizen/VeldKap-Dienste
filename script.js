const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

const catalog = {
  brushcutters: {
    title: "Brush Cutters",
    eyebrow: "Cutting Equipment",
    tagline: "Petrol brush cutters for clearing overgrowth and tough vegetation.",
    photo: "images/hero-brushcutter.jpg",
    items: [
      {
        slug: "bush-hog-143r",
        brand: "Bush Hog",
        model: "143R",
        price: "R1,599",
        tier: "budget",
        tierLabel: "Budget",
        description: [
          "The Bush Hog 143R is a dependable entry-level brushcutter designed for homeowners, smallholdings and light farming applications. It offers excellent value for money while delivering the power needed to cut grass, weeds and light brush. Built with durability in mind, it's an ideal choice for occasional to regular use without stretching your budget.",
        ],
        idealFor: ["Homeowners", "Small farms", "Garden maintenance", "Light commercial work"],
        features: ["41.5cc petrol engine", "Easy starting", "Heavy-duty gearbox", "Comfortable handlebar design", "Excellent value"],
      },
      {
        slug: "tanaka-143r-hd",
        brand: "Tanaka",
        model: "143R HD",
        price: "R2,199",
        tier: "mid",
        tierLabel: "Mid-Range · Best Seller",
        description: [
          "The Tanaka 143R HD is our most popular brushcutter, trusted by farmers, contractors and professionals for its outstanding reliability and performance. Designed for demanding conditions, it combines excellent cutting power with a durable heavy-duty shaft and gearbox, making it the perfect machine for everyday commercial use.",
          "Whether you're clearing thick grass, weeds or maintaining large properties, the Tanaka 143R HD delivers the performance you can depend on.",
        ],
        idealFor: ["Professional contractors", "Farmers", "Municipal maintenance", "Landscaping businesses"],
        features: ["Commercial-grade 41cc engine", "Heavy-duty square drive shaft", "Professional gearbox", "Comfortable harness", "Built for daily use", "Excellent power-to-weight ratio"],
      },
      {
        slug: "husky-143r-hd-elite",
        brand: "Husky",
        model: "143R HD Elite",
        price: "R2,349",
        tier: "premium",
        tierLabel: "Premium",
        description: [
          "The Husky 143R HD Elite is the premium choice in the 143R range. Designed for professionals who demand exceptional durability, comfort and performance, it delivers reliable power throughout long working days.",
          "With premium components and robust construction, it's built to handle the toughest jobs while providing a comfortable operating experience.",
        ],
        idealFor: ["Professional contractors", "Municipalities", "Commercial landscaping", "Intensive daily use"],
        features: ["Premium commercial engine", "Heavy-duty gearbox", "Professional harness", "Comfortable operation", "Long service life", "Built for demanding applications"],
      },
    ],
  },
  chainsaws: {
    title: "Chainsaws",
    eyebrow: "Cutting Equipment",
    tagline: "Reliable chainsaws for pruning, felling and firewood prep.",
    photo: "images/hero-chainsaw.jpg",
    photoPosition: "50% 40%",
    items: [
      { slug: "dunsch-du565", brand: "Dunsch", model: "DU565", price: "R1,449", tier: "budget", tierLabel: "Budget", description: ["54.6cc, 2.3kW two-stroke petrol chainsaw with 50cm cutting length."], idealFor: [], features: [] },
      { slug: "husky-cs65t", brand: "Husky", model: "CS65T (20\")", price: "R4,370", tier: "mid", tierLabel: "Mid-Range", description: ["65.1cc, 3.7kW petrol chainsaw with 20\" bar, built for grounds maintenance, felling and forestry work."], idealFor: [], features: [] },
      { slug: "tanaka-cs72", brand: "Tanaka", model: "CS72 (22\")", price: "R5,022", tier: "premium", tierLabel: "Premium", description: ["70.7cc, 3.9kW petrol chainsaw with 22\" bar."], idealFor: [], features: [] },
    ],
  },
  blowers: {
    title: "Blowers",
    eyebrow: "Cleanup Equipment",
    tagline: "Handheld and backpack blowers for clearing leaves and debris.",
    photo: "images/hero-blower.jpg",
    photoPosition: "50% 45%",
    items: [
      { slug: "husky-blo300an", brand: "Husky", model: "BLO300AN Handheld Blower", price: "R1,527", tier: "budget", tierLabel: "Budget", description: ["26cc, 0.95kW petrol handheld blower."], idealFor: [], features: [] },
      { slug: "husky-blo950", brand: "Husky", model: "BLO950 Backpack Blower", price: "R3,065", tier: "mid", tierLabel: "Mid-Range", description: ["75.6cc, 3.2kW petrol backpack blower."], idealFor: [], features: [] },
      { slug: "tanaka-blo850", brand: "Tanaka", model: "BLO850 Backpack Blower", price: "R5,903", tier: "premium", tierLabel: "Premium", description: ["63.3cc, 2.6kW heavy-duty petrol backpack blower."], idealFor: [], features: [] },
    ],
  },
  hedgetrimmers: {
    title: "Hedge Trimmers",
    eyebrow: "Cutting Equipment",
    tagline: "Petrol and electric hedge trimmers for a sharp, even finish.",
    photo: "images/hero-hedgetrimmer.jpg",
    photoPosition: "50% 45%",
    items: [
      {
        slug: "stiletto-hedge-trimmer",
        brand: "Stiletto",
        model: "Hedge Trimmer",
        price: "R2,837",
        tier: "budget",
        tierLabel: "Budget",
        description: [
          "A lightweight and dependable hedge trimmer that offers outstanding value for money. Perfect for homeowners, estates and landscapers who need clean, precise hedge trimming with reliable performance.",
        ],
        idealFor: [],
        features: [],
      },
      {
        slug: "husky-glt600",
        brand: "Husky",
        model: "GLT600",
        price: "R2,952",
        tier: "mid",
        tierLabel: "Mid-Range",
        description: [
          "Built for demanding users who require extra cutting performance and comfort. Its well-balanced design makes trimming larger hedges faster, easier and more efficient.",
        ],
        idealFor: [],
        features: [],
      },
      {
        slug: "husky-hedge-trimmer-25cc",
        brand: "Husky",
        model: "Hedge Trimmer (25cc)",
        price: "R3,143",
        tier: "premium",
        tierLabel: "Premium",
        description: [
          "Designed for professionals who expect maximum power, precision and durability. Built to handle long working hours and tough trimming applications while delivering a clean, professional finish every time.",
        ],
        idealFor: [],
        features: [],
      },
    ],
  },
  mowers: {
    title: "Lawn Mowers",
    eyebrow: "Mowing Equipment",
    tagline: "Push, self-propelled and ride-on mowers for gardens of every size.",
    photo: "images/hero-mowers.jpg",
    photoPosition: "50% 60%",
    items: [
      { slug: "husky-m-husexv200", brand: "Husky", model: "19\" Petrol Walk-Behind Mower (196cc)", price: "R8,357", tier: "budget", tierLabel: "Budget", description: ["19\" aluminium walk-behind mower with a 196cc, 4kW 4-stroke petrol engine."], idealFor: [], features: [] },
      { slug: "husky-tractor-42-15", brand: "Husky", model: "42\" Ride-On Tractor Mower (15HP)", price: "R60,663", tier: "mid", tierLabel: "Mid-Range", description: ["42\" cutting width ride-on tractor mower with a 15HP petrol engine."], idealFor: [], features: [] },
      { slug: "husky-mt152ztr", brand: "Husky", model: "60\" Zero-Turn Mower", price: "R136,563", tier: "premium", tierLabel: "Premium", description: ["60\" cutting width commercial zero-turn mower with a 708cc petrol engine."], idealFor: [], features: [] },
    ],
  },
  earthaugers: {
    title: "Earth Augers",
    eyebrow: "Digging Equipment",
    tagline: "Petrol earth augers for fast, effortless hole digging.",
    photo: "images/hero-earthauger.jpg",
    photoPosition: "50% 35%",
    items: [
      { slug: "husky-aug-ag52-100", brand: "Husky", model: "AG52 Earth Auger (100mm bit)", price: "R2,837", tier: "budget", tierLabel: "Budget", description: ["51.7cc petrol earth auger with a 100mm bit."], idealFor: [], features: [] },
      { slug: "tanaka-aug-ag52-200", brand: "Tanaka", model: "AG52 Earth Auger (200mm bit)", price: "R3,105", tier: "mid", tierLabel: "Mid-Range", description: ["51.7cc petrol earth auger with a 200mm bit."], idealFor: [], features: [] },
      { slug: "tanaka-aug-300", brand: "Tanaka", model: "Earth Auger (300mm bit)", price: "R6,095", tier: "premium", tierLabel: "Premium", description: ["Heavy-duty 51.7cc petrol earth auger with a 300mm bit."], idealFor: [], features: [] },
    ],
  },
  spareparts: {
    title: "Spare Parts & Accessories",
    eyebrow: "Parts & Accessories",
    tagline: "Replacement engines, blades, cords, oils and consumables to keep equipment running.",
    photo: "images/hero-spareparts.jpg",
    photoPosition: "50% 55%",
    items: [
      { slug: "spares-trimmer-head", brand: "Husky", model: "Aluminium Trimmer Head", price: "R51", description: ["21.5mm aluminium trimmer head, low-cut."], idealFor: [], features: [] },
      { slug: "spares-grease", brand: "Husky", model: "Grease (120g)", price: "R63", description: ["120g grease tube for brush cutter and trimmer gearboxes."], idealFor: [], features: [] },
      { slug: "spares-sae40-oil", brand: "Husky", model: "SAE40 4-Stroke Engine Oil (500ml)", price: "R71", description: ["SAE40 oil for 4-stroke petrol engines."], idealFor: [], features: [] },
      { slug: "spares-2stroke-oil", brand: "Husky", model: "2-Stroke Engine Oil (1L)", price: "R114", description: ["2-stroke petrol engine oil for brush cutters, trimmers and blowers."], idealFor: [], features: [] },
      { slug: "spares-chainsaw-oil", brand: "Husky", model: "Chainsaw Bar & Chain Oil (1L)", price: "R117", description: ["Virgin cutterbar oil for chainsaws."], idealFor: [], features: [] },
      { slug: "spares-trimmer-line", brand: "Husky", model: "Nylon Trimmer Line (2.4mm, 2kg roll)", price: "R390", description: ["Orange nylon trimmer line, also available in 2.0mm, 2.7mm and 3.5mm, and as pre-cut lengths."], idealFor: [], features: [] },
      { slug: "spares-drill-bit-200", brand: "Tanaka", model: "Earth Auger Drill Bit (200mm)", price: "R452", description: ["Replacement earth auger drill bit, also available in 100mm, 150mm, 250mm and 300mm."], idealFor: [], features: [] },
      { slug: "stiletto-eng-tl52", brand: "Stiletto", model: "TL52 Replacement Engine", price: "R997", description: ["52cc, 1.45kW replacement engine for Stiletto brush cutters."], idealFor: [], features: [] },
      { slug: "tanaka-eng-tl52", brand: "Tanaka", model: "TL52 Replacement Engine", price: "R1,035", description: ["52cc, 1.45kW replacement engine for Tanaka brush cutters."], idealFor: [], features: [] },
      { slug: "bush-hog-eng-143r11", brand: "Bush Hog", model: "143R11 Replacement Engine", price: "R1,064", description: ["41.5cc, 1.47kW replacement engine for Bush Hog brush cutters."], idealFor: [], features: [] },
      { slug: "husky-eng-143r11a", brand: "Husky", model: "143R11A Replacement Engine", price: "R1,219", description: ["41cc, 1.55kW replacement engine for Husky brush cutters."], idealFor: [], features: [] },
      { slug: "kudu-trailing-seat", brand: "Kudu", model: "Econo Trailing Seat", price: "R7,590", description: ["Trailing seat accessory for Kudu and Tuffking industrial mowers, lets the operator sit while mowing."], idealFor: [], features: [] },
    ],
  },
};

const heroEl = document.getElementById("category-hero");
const titleEl = document.getElementById("catalog-title");
const taglineEl = document.getElementById("catalog-tagline");
const eyebrowEl = document.getElementById("category-hero-eyebrow");
const photoEl = document.getElementById("category-hero-photo");
const pageTitleEl = document.getElementById("page-title");

function applyHero(category, titleText, taglineText) {
  titleEl.textContent = titleText;
  titleEl.classList.toggle("is-long", titleText.length > 32);
  taglineEl.textContent = taglineText;
  if (eyebrowEl) eyebrowEl.textContent = category.eyebrow || "";
  if (pageTitleEl) pageTitleEl.textContent = `${titleText} | Veldkap Dienste`;

  if (category.photo) {
    heroEl.classList.add("has-photo");
    heroEl.style.setProperty("--category-photo", `url("${category.photo}")`);
    if (category.photoPosition) heroEl.style.backgroundPosition = category.photoPosition;
  } else if (category.productImage) {
    heroEl.classList.add("has-product");
    photoEl.src = category.productImage;
    photoEl.alt = titleText;
    photoEl.hidden = false;
  }
}

const params = new URLSearchParams(window.location.search);
const requestedCategory = params.get("cat");
const categoryKey = catalog[requestedCategory] ? requestedCategory : "brushcutters";
const category = catalog[categoryKey];

const rowsEl = document.getElementById("catalog-rows");
const productNameEl = document.getElementById("product-name");

if (rowsEl) {
  const searchEl = document.getElementById("catalog-search");
  const emptyEl = document.getElementById("catalog-empty");
  const sidebarLinks = document.querySelectorAll(".sidebar-link");
  let activeItems = category.items;

  applyHero(category, category.title, category.tagline);

  const canonicalEl = document.getElementById("canonical-link");
  if (canonicalEl) canonicalEl.href = `https://www.veldkapdienste.co.za/category.html?cat=${categoryKey}`;

  sidebarLinks.forEach((link) => {
    link.classList.toggle("is-active", link.dataset.cat === categoryKey);
  });

  function renderRows(items) {
    rowsEl.innerHTML = items
      .map((item) => {
        const inStock = item.inStock !== false;
        return `
        <div class="shop-card" data-href="product.html?cat=${categoryKey}&item=${item.slug}">
          <div class="shop-card-photo-wrap">
            <span class="stock-badge${inStock ? "" : " out-of-stock"}">${inStock ? "In Stock" : "Out of Stock"}</span>
            <img class="shop-card-photo" src="${category.photo}" alt="" loading="lazy">
          </div>
          <div class="shop-card-body">
            <span class="shop-card-name"><strong>${item.brand}</strong>${item.model}</span>
            ${item.tierLabel ? `<span class="tier-pill tier-${item.tier}">${item.tierLabel}</span>` : ""}
            <div class="shop-card-footer">
              <span class="shop-card-cta${inStock ? "" : " is-notify"}">${inStock ? "Get Quote" : "Notify Me"}</span>
            </div>
          </div>
        </div>`;
      })
      .join("");
    emptyEl.hidden = items.length > 0;
    rowsEl.hidden = items.length === 0;
  }

  renderRows(activeItems);

  rowsEl.addEventListener("click", (e) => {
    const card = e.target.closest(".shop-card");
    if (card) window.location.href = card.dataset.href;
  });

  searchEl.addEventListener("input", () => {
    const q = searchEl.value.trim().toLowerCase();
    const filtered = q
      ? activeItems.filter(
          (item) =>
            item.brand.toLowerCase().includes(q) ||
            item.model.toLowerCase().includes(q)
        )
      : activeItems;
    renderRows(filtered);
  });
} else if (productNameEl) {
  const requestedItem = params.get("item");
  const item = category.items.find((i) => i.slug === requestedItem) || category.items[0];

  const backLink = document.getElementById("back-link");
  backLink.href = `category.html?cat=${categoryKey}`;
  backLink.textContent = `← Back to ${category.title}`;

  const displayName = `${item.brand} ${item.model}`;
  applyHero(category, displayName, category.tagline);

  const canonicalEl = document.getElementById("canonical-link");
  if (canonicalEl) canonicalEl.href = `https://www.veldkapdienste.co.za/product.html?cat=${categoryKey}&item=${item.slug}`;

  productNameEl.textContent = displayName;

  const inStock = item.inStock !== false;
  const quoteLinkEl = document.getElementById("product-quote-link");
  if (inStock) {
    const quoteMessage = encodeURIComponent(`Hi, I'd like a quote for the ${item.brand} ${item.model}.`);
    quoteLinkEl.href = `https://wa.me/27645289171?text=${quoteMessage}`;
    quoteLinkEl.textContent = "Get a Quote";
  } else {
    const notifyMessage = encodeURIComponent(`Hi, please let me know when the ${item.brand} ${item.model} is back in stock.`);
    quoteLinkEl.href = `https://wa.me/27645289171?text=${notifyMessage}`;
    quoteLinkEl.textContent = "Notify Me";
  }

  const stockBadgeEl = document.getElementById("product-stock-badge");
  stockBadgeEl.textContent = inStock ? "In Stock" : "Out of Stock";
  stockBadgeEl.classList.toggle("out-of-stock", !inStock);

  const badgeLabelEl = document.getElementById("product-badge-label");
  if (item.tierLabel) {
    badgeLabelEl.textContent = item.tierLabel;
    badgeLabelEl.classList.add(`tier-${item.tier}`);
    badgeLabelEl.hidden = false;
  }

  document.getElementById("product-description").innerHTML = item.description
    .map((p) => `<p class="product-detail-desc">${p}</p>`)
    .join("");

  const idealForWrap = document.getElementById("product-ideal-for-wrap");
  const featuresWrap = document.getElementById("product-features-wrap");

  if (item.idealFor.length) {
    document.getElementById("product-ideal-for").innerHTML = item.idealFor.map((i) => `<li>${i}</li>`).join("");
  } else {
    idealForWrap.hidden = true;
  }

  if (item.features.length) {
    document.getElementById("product-features").innerHTML = item.features.map((f) => `<li>${f}</li>`).join("");
  } else {
    featuresWrap.hidden = true;
  }

  if (!item.idealFor.length && !item.features.length) {
    document.getElementById("product-lists").hidden = true;
  }
}
