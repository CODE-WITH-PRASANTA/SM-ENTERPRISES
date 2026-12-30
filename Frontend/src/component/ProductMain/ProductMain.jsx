import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Heart,
  Search,
  ShieldCheck,
  ShoppingCart,
  X,
  Zap,
} from "lucide-react";
import { useShop } from "../../context/ShopContext";
import "./ProductMain.css";

/* ---------------- API CONFIGURATION ---------------- */

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5002";

const resolveImageUrl = (url = "") => {
  if (!url) return "";
  if (url.startsWith("/uploads/")) return `${API_BASE}${url}`;
  return url;
};

const toSlug = (value = "") =>
  String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

const stripHtml = (html = "") =>
  String(html)
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const normalizeApiProduct = (doc) => {
  const mrp = Number(doc.price || 0);
  const price =
    doc.finalPrice !== undefined && doc.finalPrice !== null
      ? Number(doc.finalPrice)
      : mrp;
  const images = Array.isArray(doc.images) && doc.images.length > 0
    ? doc.images.filter(Boolean).map(resolveImageUrl)
    : [FALLBACK_IMAGE];

  const rawSpecs = doc.specifications || {};
  const specs = {};
  if (rawSpecs.power) specs.Power = rawSpecs.power;
  if (rawSpecs.capacity) specs.Capacity = rawSpecs.capacity;
  if (rawSpecs.technology) specs.Technology = rawSpecs.technology;
  if (rawSpecs.mounting) specs.Mounting = rawSpecs.mounting;

  const name = doc.title || doc.name || "";
  return {
    id: String(doc._id || doc.id),
    slug: toSlug(name) || String(doc._id || doc.id),
    name,
    company: doc.company || "",
    category: doc.categorySlug || toSlug(doc.category || ""),
    categoryName: doc.category || "",
    price,
    mrp: mrp >= price ? mrp : price,
    rating: Number(doc.rating || 4.5),
    ratingCount: Number(doc.ratingCount || 0),
    stock: Number(doc.quantity ?? doc.stock ?? 0),
    images,
    highlights: Array.isArray(doc.highlights) ? doc.highlights.filter(Boolean) : [],
    specs,
    warranty: rawSpecs.warranty || "1 Year Manufacturer Warranty",
    description: stripHtml(doc.description || ""),
  };
};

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

function ProductCard({
  product,
  onOpen,
  inCartQty = 0,
  wishlisted = false,
  onAddToCart,
  onUpdateQty,
  onToggleWishlist,
}) {
  const saved = discount(product.price, product.mrp);
  const inStock = product.stock > 0;

  return (
    <article
      className="ProductMain__card"
      onClick={() => onOpen(product.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(product.id);
        }
      }}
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

        <button
          type="button"
          className={`ProductMain__card-wish ${wishlisted ? "is-active" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          title={wishlisted ? "Saved in wishlist" : "Save to wishlist"}
        >
          <Heart size={15} fill={wishlisted ? "currentColor" : "none"} />
        </button>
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

        <div
          className="ProductMain__card-footer"
          onClick={(e) => e.stopPropagation()}
        >
          {inCartQty > 0 ? (
            <div className="ProductMain__card-counter" aria-label="Cart quantity">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => onUpdateQty(product, inCartQty - 1)}
              >
                −
              </button>
              <strong>{inCartQty}</strong>
              <button
                type="button"
                aria-label="Increase quantity"
                disabled={inCartQty >= product.stock}
                onClick={() => onUpdateQty(product, inCartQty + 1)}
              >
                +
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="ProductMain__card-cart-btn"
              disabled={!inStock}
              onClick={() => onAddToCart(product, 1)}
            >
              <ShoppingCart size={14} />
              <span>{inStock ? "Add to Cart" : "Out of Stock"}</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

/* ---------------- MAIN COMPONENT ---------------- */

export default function ProductMain({
  products: productsProp,
  categories: categoriesProp,
  onAddToCart,
  onBuyNow,
  onCartClick,
}) {
  const [products, setProducts] = useState(() => productsProp || []);
  const [categories, setCategories] = useState(
    () => categoriesProp || [{ slug: "all", label: "All Products" }]
  );
  const [loading, setLoading] = useState(!productsProp);

  const navigate = useNavigate();
  const { slug: routeSlug } = useParams();
  const {
    cart,
    addToCart: addItemToCart,
    updateCartQty: setItemCartQty,
    toggleWishlist,
    isWishlisted,
  } = useShop();

  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("relevance");

  const [toast, setToast] = useState("");
  const [imgIndex, setImgIndex] = useState(0);
  const [galleryPaused, setGalleryPaused] = useState(false);

  const activeId = routeSlug || null;

  /* ---------------- FETCH LIVE DATA FROM DB ---------------- */

  useEffect(() => {
    if (productsProp && categoriesProp) {
      setProducts(productsProp);
      setCategories(categoriesProp);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const fetchCatalog = async () => {
      try {
        setLoading(true);
        const [catRes, prodRes] = await Promise.all([
          fetch(`${API_BASE}/api/categories?status=Active`, {
            signal: controller.signal,
          }),
          fetch(`${API_BASE}/api/products?status=Active&limit=100`, {
            signal: controller.signal,
          }),
        ]);

        if (catRes.ok) {
          const catJson = await catRes.json();
          const apiCats = Array.isArray(catJson.data) ? catJson.data : [];
          // Include all published categories even if they have 0 products
          setCategories([
            { slug: "all", label: "All Products" },
            ...apiCats.map((c) => ({
              slug: c.slug || toSlug(c.name),
              label: c.name,
            })),
          ]);
        }

        if (prodRes.ok) {
          const prodJson = await prodRes.json();
          const rawProds = Array.isArray(prodJson.data)
            ? prodJson.data
            : Array.isArray(prodJson.data?.items)
            ? prodJson.data.items
            : [];
          setProducts(rawProds.map(normalizeApiProduct));
        }
      } catch (err) {
        if (err.name === "AbortError") return;
        console.error("Failed to fetch catalog:", err);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    fetchCatalog();
    return () => controller.abort();
  }, [productsProp, categoriesProp]);

  /* ---------------- AUTO-SLIDE GALLERY IMAGES ---------------- */

  const activeGalleryLen = routeSlug
    ? products.find((p) => {
        const decoded = decodeURIComponent(routeSlug).toLowerCase();
        return (
          (p.slug || toSlug(p.name)).toLowerCase() === decoded ||
          String(p.id).toLowerCase() === decoded
        );
      })?.images?.length || 0
    : 0;

  useEffect(() => {
    if (!routeSlug || activeGalleryLen <= 1 || galleryPaused) return;
    const timer = window.setInterval(() => {
      setImgIndex((prev) => (prev + 1) % activeGalleryLen);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [routeSlug, activeGalleryLen, galleryPaused]);

  /* ---------------- ROUTE RESET ON SLUG CHANGE ---------------- */

  useEffect(() => {
    setImgIndex(0);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [routeSlug]);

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
    const found = products.find((p) => String(p.id) === String(id));
    const targetSlug = found ? (found.slug || toSlug(found.name) || found.id) : String(id);
    navigate(`/product/${encodeURIComponent(targetSlug)}`);
  };

  /* ---------------- BACK TO PRODUCTS ---------------- */

  const goBack = () => {
    navigate("/products");
  };

  /* ---------------- CART ---------------- */

  const cartCount = cart.reduce(
    (total, item) => total + item.qty,
    0
  );

  const addToCart = (product, quantity = 1) => {
    addItemToCart(product, quantity);
    setToast("Product added to cart");

    if (onAddToCart) {
      onAddToCart(product, quantity);
    }
  };

  const updateCartQty = (product, nextQty) => {
    setItemCartQty(product.id, nextQty);
    if (nextQty <= 0) {
      setToast("Removed from cart");
    }
  };

  const handleToggleWishlist = (product) => {
    const added = toggleWishlist(product);
    setToast(added ? "Added to wishlist" : "Removed from wishlist");
  };

  /* ---------------- BUY NOW ---------------- */

  const buyNow = (product, quantity = 1) => {
    if (onBuyNow) {
      onBuyNow(product, quantity);
    } else {
      if (!cart.some((i) => i.id === String(product.id))) {
        addItemToCart(product, quantity);
      }
      navigate("/cart");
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

  const activeProduct = routeSlug
    ? products.find((product) => {
        const decoded = decodeURIComponent(routeSlug).toLowerCase();
        return (
          (product.slug || toSlug(product.name)).toLowerCase() === decoded ||
          String(product.id).toLowerCase() === decoded
        );
      })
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

  /* ---------------- PRODUCT DETAILS PAGE ---------------- */

  if (activeId) {
    if (loading) {
      return (
        <section className="ProductMain">
          <div className="ProductMain__empty">Loading product details...</div>
        </section>
      );
    }

    if (!activeProduct) {
      return (
        <section className="ProductMain">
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

    const currentImg = galleryImages[imgIndex] || galleryImages[0];
    const cartEntry = cart.find((item) => item.id === String(activeProduct.id));
    const inCartQty = cartEntry?.qty || 0;
    const wishlisted = isWishlisted(activeProduct.id);

    return (
      <section className="ProductMain ProductMain--detail-page">
        <div className="ProductMain__crumb-bar">
          <button
            type="button"
            className="ProductMain__back-link"
            onClick={goBack}
          >
            <ArrowLeft size={15} />
            <span>Back to Products</span>
          </button>

          <nav className="ProductMain__crumbs" aria-label="Breadcrumb">
            <Link to="/products">Products</Link>
            <span>/</span>
            <strong>{activeProduct.name}</strong>
          </nav>
        </div>

        <div className="ProductMain__detail">

          {/* PRODUCT IMAGE GALLERY */}

          <div
            className="ProductMain__gallery"
            onMouseEnter={() => setGalleryPaused(true)}
            onMouseLeave={() => setGalleryPaused(false)}
          >
            <div className="ProductMain__main-img">
              <button
                type="button"
                className={`ProductMain__wish-btn ${wishlisted ? "is-active" : ""}`}
                onClick={() => handleToggleWishlist(activeProduct)}
                aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
                title={wishlisted ? "Saved in wishlist" : "Save to wishlist"}
              >
                <Heart size={18} fill={wishlisted ? "currentColor" : "none"} />
              </button>
              <div
                className="ProductMain__slide-track"
                style={{ transform: `translateX(-${imgIndex * 100}%)` }}
              >
                {galleryImages.map((src, index) => (
                  <img
                    key={`${activeProduct.id}-slide-${index}`}
                    src={src || FALLBACK_IMAGE}
                    alt={`${activeProduct.name} ${index + 1}`}
                    className="ProductMain__slide-img"
                    onError={handleImageError}
                  />
                ))}
              </div>
              {galleryImages.length > 1 && (
                <div className="ProductMain__slide-dots">
                  {galleryImages.map((_, index) => (
                    <button
                      type="button"
                      key={index}
                      className={index === imgIndex ? "on" : ""}
                      onClick={() => setImgIndex(index)}
                      aria-label={`Go to image ${index + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>

            {galleryImages.length > 1 && (
              <div className="ProductMain__thumbs">
                {galleryImages.map((src, index) => (
                  <button
                    type="button"
                    key={`${activeProduct.id}-thumb-${index}`}
                    className={`ProductMain__thumb ${
                      index === imgIndex ? "is-active" : ""
                    }`}
                    onClick={() => setImgIndex(index)}
                    aria-label={`View image ${index + 1}`}
                  >
                    <img
                      src={src || FALLBACK_IMAGE}
                      alt={`${activeProduct.name} thumbnail ${index + 1}`}
                      onError={handleImageError}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* PRODUCT INFORMATION */}

          <div className="ProductMain__info">
            <div className="ProductMain__meta-row">
              <p className="ProductMain__brand">
                {activeProduct.company || "SM ENTERPRISE"}
              </p>
              {activeProduct.categoryName && (
                <span className="ProductMain__cat-chip">
                  {activeProduct.categoryName}
                </span>
              )}
            </div>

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
              Inclusive of all taxes • {activeProduct.warranty}
            </p>

            <p
              className={`ProductMain__stock ${
                inStock ? "ok" : "no"
              }`}
            >
              {inStock
                ? activeProduct.stock <= 5
                  ? `Hurry, only ${activeProduct.stock} left in stock`
                  : "In stock & ready to ship"
                : "Currently out of stock"}
            </p>

            {/* ACTION BUTTONS (RIGHT SIDE WITH INLINE CART COUNTER) */}

            <div className="ProductMain__actions ProductMain__actions--right">
              {inCartQty > 0 ? (
                <div className="ProductMain__inline-counter" aria-label="Cart quantity">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => updateCartQty(activeProduct, inCartQty - 1)}
                  >
                    −
                  </button>
                  <strong>{inCartQty}</strong>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    disabled={inCartQty >= activeProduct.stock}
                    onClick={() => updateCartQty(activeProduct, inCartQty + 1)}
                  >
                    +
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  className="ProductMain__btn is-light"
                  disabled={!inStock}
                  onClick={() => addToCart(activeProduct, 1)}
                >
                  <ShoppingCart size={16} />
                  <span>Add to Cart</span>
                </button>
              )}

              <button
                type="button"
                className="ProductMain__btn is-solid"
                disabled={!inStock}
                onClick={() => buyNow(activeProduct, inCartQty || 1)}
              >
                <Zap size={16} />
                <span>Buy Now</span>
              </button>
            </div>

            {/* ASSURANCE STRIP */}
            <div className="ProductMain__trust">
              <ShieldCheck size={16} />
              <span>Genuine product with doorstep installation &amp; service support</span>
            </div>

            {/* PRODUCT HIGHLIGHTS */}

            {activeProduct.highlights?.length > 0 && (
              <div className="ProductMain__box">
                <h2>Product Highlights</h2>

                <ul className="ProductMain__highlight-list">
                  {activeProduct.highlights.map((item, index) => (
                    <li key={index}>
                      <CheckCircle2 size={15} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* PRODUCT DESCRIPTION */}

            {activeProduct.description && (
              <div className="ProductMain__box">
                <h2>Product Description</h2>

                <p>{activeProduct.description}</p>
              </div>
            )}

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
      <div className="ProductMain__layout">

        {/* CATEGORY FILTER */}

        <aside className="ProductMain__filters">
          <h2>Categories</h2>

          <div className="ProductMain__cats">
            {categories
              .filter((item) => item.slug === "all" || countOf(item.slug) > 0)
              .map((item) => (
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
            <div className="ProductMain__bar-search">
              <Search size={16} className="ProductMain__bar-search-icon" aria-hidden="true" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search products..."
                aria-label="Search products"
              />
              {search && (
                <button
                  type="button"
                  className="ProductMain__bar-search-clear"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>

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

          {loading ? (
            <div className="ProductMain__empty">
              Loading products...
            </div>
          ) : visibleProducts.length === 0 ? (
            <div className="ProductMain__empty">
              No products found{category !== "all" ? " in this category" : ""}.
            </div>
          ) : (
            <div className="ProductMain__grid">
              {visibleProducts.map((product) => {
                const entry = cart.find((item) => item.id === String(product.id));
                return (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onOpen={openProduct}
                    inCartQty={entry?.qty || 0}
                    wishlisted={isWishlisted(product.id)}
                    onAddToCart={addToCart}
                    onUpdateQty={updateCartQty}
                    onToggleWishlist={handleToggleWishlist}
                  />
                );
              })}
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