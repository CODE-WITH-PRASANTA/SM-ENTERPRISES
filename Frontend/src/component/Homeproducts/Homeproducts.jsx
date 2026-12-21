
import React from "react";
import {
  ArrowRight,
  Droplets,
  ShieldCheck,
  MapPin,
} from "lucide-react";

import "./Homeproducts.css";

const products = [
  {
    id: 1,
    category: "RO + UV + UF",
    badge: "Advanced purification",
    name: "Domestic RO Water Purifier",
    description:
      "Advanced multi-stage water purification for everyday drinking water. A practical choice for modern homes.",
    image: 'https://pub-a83a6456d1134798942ebd4e4b6d0fb5.r2.dev/assets/Product1_SM_Enterprises.webp',
    alt: "Domestic RO UV UF water purifier by SM Enterprises",
    slug: "domestic-ro-water-purifier",
  },
  {
    id: 2,
    category: "COPPER RO",
    badge: "Copper technology",
    name: "Copper RO Water Purifier",
    description:
      "A modern copper RO purification system designed for households looking for an advanced water purification solution.",
    image: 'https://pub-a83a6456d1134798942ebd4e4b6d0fb5.r2.dev/assets/Product2_SM_Enterprises.webp',
    alt: "Copper RO water purifier by SM Enterprises",
    slug: "copper-ro-water-purifier",
  },
  {
    id: 3,
    category: "ALKALINE RO",
    badge: "Advanced technology",
    name: "Alkaline RO Water Purifier",
    description:
      "An advanced RO purification system with alkaline filtration technology for everyday household water needs.",
    image: 'https://pub-a83a6456d1134798942ebd4e4b6d0fb5.r2.dev/assets/Product3_SM_Enterprises.webp',
    alt: "Alkaline RO water purifier by SM Enterprises",
    slug: "alkaline-ro-water-purifier",
  },
  {
    id: 4,
    category: "UV INLINE",
    badge: "Space saving",
    name: "UV Inline Water Purifier",
    description:
      "A compact inline water purification solution designed for convenient installation and everyday use.",
    image: 'https://pub-a83a6456d1134798942ebd4e4b6d0fb5.r2.dev/assets/Product4_SM_Enterprises.webp',
    alt: "UV inline water purification system by SM Enterprises",
    slug: "uv-inline-water-purifier",
  },
  {
    id: 5,
    category: "GRAVITY · NON-ELECTRIC",
    badge: "No electricity needed",
    name: "Gravity Water Purifier",
    description:
      "A convenient non-electric water purification option for homes looking for a simple and accessible solution.",
    image: 'https://pub-a83a6456d1134798942ebd4e4b6d0fb5.r2.dev/assets/Product5_SM_Enterprises.webp',
    alt: "SM Enterprises gravity non-electric water purifier with transparent blue tank",
    slug: "gravity-water-purifier",
  },
  {
    id: 6,
    category: "COMMERCIAL RO",
    badge: "Commercial solution",
    name: "Commercial RO Plant",
    description:
      "Industrial and commercial RO water treatment solutions for offices, institutions, businesses and other facilities.",
    image: 'https://pub-a83a6456d1134798942ebd4e4b6d0fb5.r2.dev/assets/Product6_SM_Enterprises.webp',
    alt: "SM Enterprises commercial industrial RO water purification plant",
    slug: "commercial-ro-plant",
  },
];

const Homeproducts = () => {
  return (
    <section
      className="sm-products-section"
      aria-labelledby="sm-products-heading"
    >
      <div className="sm-products-container">

        {/* SECTION HEADER */}
        <div className="sm-products-header">

          <div className="sm-products-heading-content">
            <span className="sm-eyebrow">
              <Droplets size={16} />
              OUR WATER PURIFICATION RANGE
            </span>

            <h2 id="sm-products-heading">
              Find the Right Water Purifier
              <span> for Your Home & Business</span>
            </h2>

            <p>
              Explore reliable domestic and commercial RO water
              purifiers from SM Enterprises. Discover water
              purification solutions for homes, offices and
              businesses across Odisha.
            </p>
          </div>

          <a href="/products" className="sm-compare-link">
            Explore All Products
            <ArrowRight size={18} />
          </a>

        </div>

        {/* PRODUCT GRID */}
        <div className="sm-products-grid">

          {products.map((product) => (
            <article
              className="sm-product-card"
              key={product.id}
            >
              <div className="sm-product-image-wrapper">

                <img
                  src={product.image}
                  alt={product.alt}
                  className="sm-product-image"
                  loading={product.id <= 3 ? "eager" : "lazy"}
                  decoding="async"
                  width="600"
                  height="450"
                />

                <span className="sm-product-badge">
                  <ShieldCheck size={13} />
                  {product.badge}
                </span>

              </div>

              <div className="sm-product-content">

                <span className="sm-product-category">
                  {product.category}
                </span>

                <h3>{product.name}</h3>

                <p className="sm-product-description">
                  {product.description}
                </p>

                <div className="sm-product-divider" />

                <div className="sm-product-footer">

                  <div className="sm-product-location">
                    <MapPin size={14} />
                    <span>Serving Odisha</span>
                  </div>

                  <a
                    href={`/contact?product=${product.slug}`}
                    className="sm-product-details"
                    aria-label={`Enquire about ${product.name}`}
                  >
                    Enquire Now
                    <ArrowRight size={16} />
                  </a>

                </div>

              </div>
            </article>
          ))}

        </div>

        {/* BOTTOM CTA */}
        <div className="sm-products-bottom">

          <div className="sm-bottom-icon">
            <Droplets size={25} />
          </div>

          <div className="sm-bottom-text">
            <h3>Looking for the right water purification solution?</h3>
            <p>
              Contact SM Enterprises for product information
              and commercial water treatment enquiries.
            </p>
          </div>

          <a href="/contact" className="sm-bottom-button">
            Contact Us
            <ArrowRight size={17} />
          </a>

        </div>

      </div>
    </section>
  );
};

export default Homeproducts;
