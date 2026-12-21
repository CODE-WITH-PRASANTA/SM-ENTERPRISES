import { useEffect, useMemo, useState } from "react";
import "./ProductMain.css";

/* ---------------- CATEGORIES ---------------- */

const CATEGORIES = [
  { slug: "all", label: "All Products" },
  { slug: "water-purifier", label: "Water Purifier" },
  { slug: "water-cooler", label: "Water Cooler" },
  { slug: "commercial-ro", label: "Commercial RO" },
  { slug: "chimney", label: "Chimney" },
  { slug: "cook-top", label: "Cook Tops" },
];

/* ---------------- PRODUCT IMAGES ---------------- */

const PRODUCT_IMAGES = {
  1: [
    "https://rodekho.com/wp-content/uploads/2025/02/WhatsApp-Image-2025-03-11-at-8.42.13-AM-2.jpeg",
  ],

  2: [
    "https://cpimg.tistatic.com/09015255/b/4/CRYSTAL-NXT-UV-Plus-UF-BOOSTER.jpg",
  ],

  3: [
    "https://www.rocareindia.com/uploads/product_image/product_658_1.jpg",
  ],

  4: [
    "https://tiimg.tistatic.com/fp/2/004/239/water-cooler-521.jpg",
  ],

  5: [
    "https://d91ztqmtx7u1k.cloudfront.net/ClientContent/Images/ExtraLarge/voltas-water-cooler-fs-4080-n-20260220123105042.webp",
  ],

  6: [
    "https://ventoraindia.com/cdn/shop/files/LuxChim_Chimney_60_cm_White_588x588_crop_center.png?v=1776625007",
  ],

  7: [
    "https://www.mystore.in/s/62ea2c599d1398fa16dbae0a/g/ab33c23b24f64dcb8d56f473b5a825b5/front-view-of-kitchen-chimney-curved-glass-420x420.jpeg",
  ],

  8: [
    "https://nandilathgmart.com/wp-content/uploads/2025/04/Sera-70-1024x1024.jpg",
  ],

  9: [
    "https://res.cloudinary.com/shufersal/image/upload/f_auto%2Cq_auto/v1551800922/prod/product_images/products_zoom/ZUM66_Z_P_6939962622255_2.png",
  ],

  10: [
    "https://d91ztqmtx7u1k.cloudfront.net/ClientContent/Images/ExtraLarge/commercial-reverse-osmosis-sys-20240605213503756.png",
  ],

  11: [
    "https://images.squarespace-cdn.com/content/v1/5e3c526059dab76ec78f7ae2/1584051517311-MEU40QG8OJ2SHPNR8484/Pure%2BH2O%2BMachine%2B10.png",
  ],
};

const FALLBACK_IMAGE =
  "https://placehold.co/600x600/eaf4fa/17618d?text=SM+ENTERPRISE";

/* ---------------- CREATE PRODUCT ---------------- */

const createProduct = (
  id,
  name,
  category,
  price,
  mrp,
  rating,
  ratingCount,
  highlights,
  specs,
  stock = 10
) => ({
  id: String(id),
  name,
  category,
  price,
  mrp,
  rating,
  ratingCount,
  stock,
  images: PRODUCT_IMAGES[id] || [FALLBACK_IMAGE],
  highlights,
  specs,
  warranty: "1 Year Manufacturer Warranty",
  description: `${name} by SM ENTERPRISE. Reliable everyday performance with easy installation and after-sales service support.`,
});

/* ---------------- PRODUCT DATA ---------------- */

const SAMPLE_PRODUCTS = [
  createProduct(
    1,
    "AquaPure RO+UV 8L Water Purifier",
    "water-purifier",
    11999,
    17999,
    4.4,
    2310,
    [
      "8 L storage tank",
      "RO + UV + TDS control",
      "7-stage purification",
    ],
    {
      Capacity: "8 L",
      Technology: "RO + UV",
      Power: "40 W",
      Mounting: "Wall / Table",
    }
  ),

  createProduct(
    2,
    "AquaPure UV+UF Compact Purifier",
    "water-purifier",
    6499,
    9999,
    4.1,
    980,
    [
      "UV + UF purification",
      "Compact design",
      "Good for municipal water",
    ],
    {
      Capacity: "6 L",
      Technology: "UV + UF",
      Power: "25 W",
      Mounting: "Wall",
    }
  ),

  createProduct(
    3,
    "AquaPure Alkaline RO Purifier",
    "water-purifier",
    14499,
    21999,
    4.5,
    1540,
    [
      "Adds essential minerals",
      "9 L tank",
      "Smart purity alert",
    ],
    {
      Capacity: "9 L",
      Technology: "RO + UV + Alkaline",
      Power: "45 W",
      Mounting: "Wall / Table",
    }
  ),

  createProduct(
    4,
    "CoolFlow 40L Steel Water Cooler",
    "water-cooler",
    18999,
    24999,
    4.2,
    410,
    [
      "40 L storage",
      "Hot, normal & cold",
      "Stainless steel body",
    ],
    {
      Capacity: "40 L",
      Cooling: "Compressor",
      Body: "Stainless Steel",
      Taps: "3",
    }
  ),

  createProduct(
    5,
    "CoolFlow 80L Commercial Cooler",
    "water-cooler",
    32999,
    41999,
    4.3,
    265,
    [
      "80 L capacity",
      "Ideal for offices & schools",
      "Fast cooling",
    ],
    {
      Capacity: "80 L",
      Cooling: "Compressor",
      Body: "Stainless Steel",
      Taps: "4",
    }
  ),

  createProduct(
    6,
    "ClearAir 60cm Auto-Clean Chimney",
    "chimney",
    12999,
    20999,
    4.3,
    1220,
    [
      "1200 m3/h suction",
      "Auto-clean technology",
      "Touch + gesture control",
    ],
    {
      Width: "60 cm",
      Suction: "1200 m3/h",
      Type: "Wall Mounted",
      Filter: "Baffle",
    }
  ),

  createProduct(
    7,
    "ClearAir 90cm Curved Glass Chimney",
    "chimney",
    15999,
    25999,
    4.4,
    860,
    [
      "1400 m3/h suction",
      "Curved toughened glass",
      "LED lamps",
    ],
    {
      Width: "90 cm",
      Suction: "1400 m3/h",
      Type: "Wall Mounted",
      Filter: "Baffle",
    }
  ),

  createProduct(
    8,
    "FlameCraft 3 Burner Glass Cook Top",
    "cook-top",
    5499,
    8999,
    4.2,
    1730,
    [
      "Toughened glass top",
      "Brass burners",
      "Auto ignition",
    ],
    {
      Burners: "3",
      Material: "Toughened Glass",
      Ignition: "Auto",
      Fuel: "LPG",
    }
  ),

  createProduct(
    9,
    "FlameCraft 4 Burner Cook Top",
    "cook-top",
    7499,
    11999,
    4.5,
    690,
    [
      "4 brass burners",
      "Heavy-duty pan supports",
      "Easy-clean surface",
    ],
    {
      Burners: "4",
      Material: "Toughened Glass",
      Ignition: "Auto",
      Fuel: "LPG",
    }
  ),

  createProduct(
    10,
    "AquaPure Commercial RO 50 LPH",
    "commercial-ro",
    42999,
    58999,
    4.3,
    190,
    [
      "50 litres per hour",
      "Industrial-grade membrane",
      "Suits shops & small offices",
    ],
    {
      Output: "50 LPH",
      Technology: "RO + UV",
      Power: "250 W",
      Tank: "Optional",
    },
    5
  ),

  createProduct(
    11,
    "AquaPure Commercial RO 100 LPH",
    "commercial-ro",
    68999,
    89999,
    4.4,
    120,
    [
      "100 litres per hour",
      "Stainless steel frame",
      "Auto flush",
    ],
    {
      Output: "100 LPH",
      Technology: "RO + UV",
      Power: "400 W",
      Tank: "Optional",
    },
    4
  ),
];

/* ---------------- HELPERS ---------------- */

const formatPrice = (value) =>
  "₹" + Number(value || 0).toLocaleString("en-IN");

const discount = (price, mrp) =>
  mrp > price
    ? Math.round(((mrp - price) / mrp) * 100)
    : 0;

/* FIXED: Decode product ID */

const getIdFromHash = () => {
  const match = window.location.hash.match(
    /^#\/product\/(.+)$/
  );

  if (!match) return null;

  try {
    return decodeURIComponent(match[1]);
  } catch {
    return null;
  }
};

/* ---------------- IMAGE ERROR HANDLER ---------------- */

const handleImageError = (event) => {
  const image = event.currentTarget;

  if (image.dataset.fallback === "true") return;

  image.dataset.fallback = "true";
  image.src = FALLBACK_IMAGE;
};

/* ---------------- RATING ---------------- */

function Rating({ value, count }) {
  return (
    <span className="ProductMain__rating">
      <b>{Number(value || 0).toFixed(1)} ★</b>

      {count != null && (
        <em>
          ({Number(count).toLocaleString("en-IN")})
        </em>
      )}
    </span>
  );
}

/* ---------------- PRICE ---------------- */

function Price({ price, mrp, big = false }) {
  const saved = discount(price, mrp);

  return (
    <div
      className={`ProductMain__price ${
        big ? "is-big" : ""
      }`}
    >
      <strong>{formatPrice(price)}</strong>

      {mrp > price && (
        <s>{formatPrice(mrp)}</s>
      )}

      {saved > 0 && (
        <span>{saved}% off</span>
      )}
    </div>
  );
}

/* ---------------- PRODUCT CARD ---------------- */

function ProductCard({ product, onOpen }) {
  const saved = discount(product.price, product.mrp);

  return (
    <button
      type="button"
      className="ProductMain__card"
      onClick={() => onOpen(product.id)}
    >
      <div className="ProductMain__card-img">
        <img
          src={product.images?.[0] || FALLBACK_IMAGE}
          alt={product.name}
          loading="lazy"
          onError={handleImageError}
        />

        {saved > 0 && (
          <i>{saved}% OFF</i>
        )}
      </div>

      <div className="ProductMain__card-body">
        <h3>{product.name}</h3>

        <Rating
          value={product.rating}
          count={product.ratingCount}
        />

        <Price
          price={product.price}
          mrp={product.mrp}
        />

        {product.stock <= 5 && product.stock > 0 && (
          <small className="ProductMain__low">
            Only {product.stock} left
          </small>
        )}

        {product.stock === 0 && (
          <small className="ProductMain__low">
            Out of stock
          </small>
        )}
      </div>
    </button>
  );
}

/* ---------------- MAIN COMPONENT ---------------- */

export default function ProductMain({
  products = SAMPLE_PRODUCTS,
  categories = CATEGORIES,
  onAddToCart,
  onBuyNow,
  onCartClick,
}) {
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("relevance");

  const [activeId, setActiveId] = useState(
    getIdFromHash
  );

  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState("");
  const [imgIndex, setImgIndex] = useState(0);
  const [qty, setQty] = useState(1);

  /* ---------------- HASH NAVIGATION ---------------- */

  useEffect(() => {
    const handleHashChange = () => {
      setActiveId(getIdFromHash());
      setImgIndex(0);
      setQty(1);

      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant",
      });
    };

    window.addEventListener(
      "hashchange",
      handleHashChange
    );

    return () => {
      window.removeEventListener(
        "hashchange",
        handleHashChange
      );
    };
  }, []);

  /* ---------------- TOAST AUTO HIDE ---------------- */

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      setToast("");
    }, 2200);

    return () => clearTimeout(timer);
  }, [toast]);

  /* ---------------- OPEN PRODUCT ---------------- */

  const openProduct = (id) => {
    const productId = String(id);

    setActiveId(productId);
    setImgIndex(0);
    setQty(1);

    window.location.hash =
      `/product/${encodeURIComponent(productId)}`;

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  };

  /* ---------------- BACK TO PRODUCTS ---------------- */

  const goBack = () => {
    setActiveId(null);
    setImgIndex(0);
    setQty(1);

    window.location.hash = "";

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  };

  /* ---------------- CART ---------------- */

  const cartCount = cart.reduce(
    (total, item) => total + item.qty,
    0
  );

  const addToCart = (product, quantity = 1) => {
    setCart((previous) => {
      const existing = previous.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return previous.map((item) =>
          item.id === product.id
            ? {
                ...item,
                qty: item.qty + quantity,
              }
            : item
        );
      }

      return [
        ...previous,
        {
          id: product.id,
          qty: quantity,
        },
      ];
    });

    setToast("Product added to cart");

    if (onAddToCart) {
      onAddToCart(product, quantity);
    }
  };

  /* ---------------- BUY NOW ---------------- */

  const buyNow = (product, quantity = 1) => {
    if (onBuyNow) {
      onBuyNow(product, quantity);
    } else {
      setToast("Checkout callback is not connected yet");
    }
  };

  /* ---------------- FILTER AND SORT ---------------- */

  const visibleProducts = useMemo(() => {
    let list = products.filter((product) => {
      const matchesCategory =
        category === "all" ||
        product.category === category;

      const matchesSearch = String(product.name)
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      return matchesCategory && matchesSearch;
    });

    if (sort === "price-asc") {
      list = [...list].sort(
        (a, b) => a.price - b.price
      );
    }

    if (sort === "price-desc") {
      list = [...list].sort(
        (a, b) => b.price - a.price
      );
    }

    if (sort === "rating") {
      list = [...list].sort(
        (a, b) => b.rating - a.rating
      );
    }

    return list;
  }, [products, category, search, sort]);

  /* ---------------- CATEGORY COUNT ---------------- */

  const countOf = (slug) =>
    slug === "all"
      ? products.length
      : products.filter(
          (product) => product.category === slug
        ).length;

  /* ---------------- ACTIVE PRODUCT ---------------- */

  const activeProduct = activeId
    ? products.find(
        (product) => String(product.id) === activeId
      )
    : null;

  /* ---------------- SIMILAR PRODUCTS ---------------- */

  const similarProducts = useMemo(() => {
    if (!activeProduct) return [];

    const sameCategory = products.filter(
      (product) =>
        product.category === activeProduct.category &&
        String(product.id) !== String(activeProduct.id)
    );

    const otherCategory = products.filter(
      (product) =>
        product.category !== activeProduct.category &&
        String(product.id) !== String(activeProduct.id)
    );

    return [
      ...sameCategory,
      ...otherCategory,
    ].slice(0, 6);
  }, [activeProduct, products]);

  /* ---------------- SHARED TOPBAR ---------------- */

  const topbar = (
    <header className="ProductMain__topbar">
      {activeId ? (
        <button
          type="button"
          className="ProductMain__icon-btn"
          onClick={goBack}
          aria-label="Back to products"
        >
          ←
        </button>
      ) : (
        <div className="ProductMain__logo">
          SM
          <span>ENTERPRISE</span>
        </div>
      )}

      {!activeId && (
        <input
          className="ProductMain__search"
          type="search"
          placeholder="Search products..."
          value={search}
          onChange={(event) =>
            setSearch(event.target.value)
          }
        />
      )}

      {activeId && (
        <div className="ProductMain__topbar-title">
          Product Details
        </div>
      )}

      <button
        type="button"
        className="ProductMain__icon-btn ProductMain__cart-btn"
        onClick={() => {
          if (onCartClick) {
            onCartClick(cart);
          } else {
            setToast(`${cartCount} item(s) in cart`);
          }
        }}
        aria-label="Open cart"
      >
        🛒

        {cartCount > 0 && (
          <b>{cartCount}</b>
        )}
      </button>
    </header>
  );

  /* ---------------- PRODUCT DETAILS PAGE ---------------- */

  if (activeId) {
    if (!activeProduct) {
      return (
        <section className="ProductMain">
          {topbar}

          <div className="ProductMain__empty">
            Product not found.

            <button
              type="button"
              className="ProductMain__btn is-solid"
              onClick={goBack}
            >
              Back to Products
            </button>
          </div>
        </section>
      );
    }

    const inStock = activeProduct.stock > 0;

    const galleryImages =
      activeProduct.images?.length
        ? activeProduct.images
        : [FALLBACK_IMAGE];

    return (
      <section className="ProductMain">
        {topbar}

        <div className="ProductMain__detail">

          {/* PRODUCT IMAGE GALLERY */}

          <div className="ProductMain__gallery">
            <div
              className="ProductMain__slider"
              onScroll={(event) => {
                const width =
                  event.currentTarget.clientWidth;

                if (width > 0) {
                  setImgIndex(
                    Math.round(
                      event.currentTarget.scrollLeft /
                        width
                    )
                  );
                }
              }}
            >
              {galleryImages.map((src, index) => (
                <div
                  className="ProductMain__slide"
                  key={`${activeProduct.id}-${index}`}
                >
                  <img
                    src={src || FALLBACK_IMAGE}
                    alt={`${activeProduct.name} ${index + 1}`}
                    onError={handleImageError}
                  />
                </div>
              ))}
            </div>

            <div className="ProductMain__dots">
              {galleryImages.map((_, index) => (
                <span
                  key={index}
                  className={
                    index === imgIndex ? "on" : ""
                  }
                />
              ))}
            </div>

            {/* ACTION BUTTONS */}

            <div className="ProductMain__actions">
              <button
                type="button"
                className="ProductMain__btn is-light"
                disabled={!inStock}
                onClick={() =>
                  addToCart(activeProduct, qty)
                }
              >
                🛒 Add to Cart
              </button>

              <button
                type="button"
                className="ProductMain__btn is-solid"
                disabled={!inStock}
                onClick={() =>
                  buyNow(activeProduct, qty)
                }
              >
                ⚡ Buy Now
              </button>
            </div>
          </div>

          {/* PRODUCT INFORMATION */}

          <div className="ProductMain__info">
            <p className="ProductMain__brand">
              SM ENTERPRISE
            </p>

            <h1>{activeProduct.name}</h1>

            <Rating
              value={activeProduct.rating}
              count={activeProduct.ratingCount}
            />

            <Price
              price={activeProduct.price}
              mrp={activeProduct.mrp}
              big
            />

            <p className="ProductMain__tax">
              Inclusive of all taxes
            </p>

            <p
              className={`ProductMain__stock ${
                inStock ? "ok" : "no"
              }`}
            >
              {inStock
                ? activeProduct.stock <= 5
                  ? `Hurry, only ${activeProduct.stock} left`
                  : "In stock"
                : "Out of stock"}
            </p>

            {/* QUANTITY SELECTOR */}

            <div className="ProductMain__qty">
              <span>Quantity</span>

              <div>
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() =>
                    setQty((value) =>
                      Math.max(1, value - 1)
                    )
                  }
                  disabled={qty <= 1}
                >
                  −
                </button>

                <strong>{qty}</strong>

                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() =>
                    setQty((value) =>
                      Math.min(
                        activeProduct.stock,
                        value + 1
                      )
                    )
                  }
                  disabled={qty >= activeProduct.stock}
                >
                  +
                </button>
              </div>
            </div>

            {/* PRODUCT HIGHLIGHTS */}

            <div className="ProductMain__box">
              <h2>Product Highlights</h2>

              <ul>
                {activeProduct.highlights?.map(
                  (item, index) => (
                    <li key={index}>{item}</li>
                  )
                )}
              </ul>
            </div>

            {/* PRODUCT DESCRIPTION */}

            <div className="ProductMain__box">
              <h2>Product Description</h2>

              <p>{activeProduct.description}</p>
            </div>

            {/* PRODUCT SPECIFICATIONS */}

            <div className="ProductMain__box">
              <h2>Specifications</h2>

              <table>
                <tbody>
                  {Object.entries(
                    activeProduct.specs || {}
                  ).map(([key, value]) => (
                    <tr key={key}>
                      <th>{key}</th>
                      <td>{value}</td>
                    </tr>
                  ))}

                  <tr>
                    <th>Warranty</th>
                    <td>{activeProduct.warranty}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* SIMILAR PRODUCTS */}

        {similarProducts.length > 0 && (
          <div className="ProductMain__similar">
            <h2>Similar Products</h2>

            <div className="ProductMain__grid">
              {similarProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpen={openProduct}
                />
              ))}
            </div>
          </div>
        )}

        {toast && (
          <div
            className="ProductMain__toast"
            role="status"
          >
            {toast}
          </div>
        )}
      </section>
    );
  }

  /* ---------------- PRODUCT LIST PAGE ---------------- */

  return (
    <section className="ProductMain">
      {topbar}

      <div className="ProductMain__layout">

        {/* CATEGORY FILTER */}

        <aside className="ProductMain__filters">
          <h2>Categories</h2>

          <div className="ProductMain__cats">
            {categories.map((item) => (
              <button
                type="button"
                key={item.slug}
                className={
                  category === item.slug ? "on" : ""
                }
                onClick={() => setCategory(item.slug)}
              >
                {item.label}
                <em>{countOf(item.slug)}</em>
              </button>
            ))}
          </div>
        </aside>

        {/* PRODUCT RESULTS */}

        <div className="ProductMain__results">
          <div className="ProductMain__bar">
            <span>
              {visibleProducts.length} product
              {visibleProducts.length !== 1 ? "s" : ""}
            </span>

            <select
              value={sort}
              onChange={(event) =>
                setSort(event.target.value)
              }
              aria-label="Sort products"
            >
              <option value="relevance">
                Sort: Relevance
              </option>

              <option value="price-asc">
                Price: Low to High
              </option>

              <option value="price-desc">
                Price: High to Low
              </option>

              <option value="rating">
                Rating
              </option>
            </select>
          </div>

          {visibleProducts.length === 0 ? (
            <div className="ProductMain__empty">
              No products found.
            </div>
          ) : (
            <div className="ProductMain__grid">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpen={openProduct}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {toast && (
        <div
          className="ProductMain__toast"
          role="status"
        >
          {toast}
        </div>
      )}
    </section>
  );
}