
import React from "react";
import { Link } from "react-router-dom";
import "./HomeReview.css";

/* Sample review content for layout demonstration.
   Replace with verified customer reviews before publishing. */

const reviews = [
  {
    id: 1,
    name: "Water Purifier Customer",
    location: "Bhubaneswar, Odisha",
    product: "RO Water Purifier",
    rating: 5,
    review:
      "The team explained the purifier options clearly and helped us choose a suitable system for our home. A smooth overall experience.",
    initials: "WC",
  },
  {
    id: 2,
    name: "Homeowner",
    location: "Cuttack, Odisha",
    product: "RO Service & Maintenance",
    rating: 5,
    review:
      "Good support and a professional approach. The service team understood the issue and guided us through the replacement parts.",
    initials: "HO",
  },
  {
    id: 3,
    name: "Electronics Customer",
    location: "Dhenkanal, Odisha",
    product: "Electronics & Accessories",
    rating: 4,
    review:
      "Helpful product guidance and a good range of everyday electronics. The team was polite and easy to communicate with.",
    initials: "EC",
  },
  {
    id: 4,
    name: "Purifier Customer",
    location: "Puri, Odisha",
    product: "Water Purifier Accessories",
    rating: 5,
    review:
      "I was looking for purifier accessories and received useful guidance about the right components for my unit.",
    initials: "PC",
  },
  {
    id: 5,
    name: "Local Customer",
    location: "Sambalpur, Odisha",
    product: "Water Purification Solutions",
    rating: 5,
    review:
      "A convenient experience from product enquiry to selection. The available options were explained in a simple way.",
    initials: "LC",
  },
  {
    id: 6,
    name: "Home Appliance Customer",
    location: "Angul, Odisha",
    product: "Home Appliances",
    rating: 5,
    review:
      "Appreciated the friendly assistance and product information. It made choosing the right home solution easier.",
    initials: "HA",
  },
];

const StarRating = ({ rating }) => (
  <div
    className="HomeReview__stars"
    aria-label={`${rating} out of 5 stars`}
  >
    {Array.from({ length: 5 }, (_, index) => (
      <span
        className={index < rating ? "is-filled" : "is-empty"}
        key={index}
      >
        ★
      </span>
    ))}
  </div>
);

const ReviewCard = ({ review }) => (
  <article className="HomeReview__card">
    <div className="HomeReview__card-top">
      <StarRating rating={review.rating} />

      <span
        className="HomeReview__quote-mark"
        aria-hidden="true"
      >
        “
      </span>
    </div>

    <p className="HomeReview__review-text">
      {review.review}
    </p>

    <div className="HomeReview__card-divider" />

    <div className="HomeReview__customer">
      <div className="HomeReview__avatar">
        {review.initials}
      </div>

      <div className="HomeReview__customer-info">
        <strong>{review.name}</strong>
        <span>{review.location}</span>
      </div>
    </div>

    <div className="HomeReview__product">
      <span className="HomeReview__product-dot" />
      {review.product}
    </div>
  </article>
);

const HomeReview = () => {
  // Duplicate cards create a seamless continuous marquee.
  const marqueeReviews = [...reviews, ...reviews];

  return (
    <section className="HomeReview">
      <div className="HomeReview__container">

        {/* SECTION HEADING */}

        <div className="HomeReview__heading">
          <div className="HomeReview__heading-content">
            <span className="HomeReview__eyebrow">
              <span className="HomeReview__eyebrow-line" />
              CUSTOMER EXPERIENCES
            </span>

            <h2>
              Trust built on
              <span> better experiences.</span>
            </h2>

            <p>
              Discover feedback from customers across Odisha.
            </p>
          </div>

          <div className="HomeReview__heading-side">
            <div className="HomeReview__rating-box">
              <div className="HomeReview__rating-stars">
                ★★★★★
              </div>
              <span>Every experience matters</span>
            </div>
          </div>
        </div>

        {/* REVIEW MARQUEE */}

        <div className="HomeReview__marquee-wrap">
          <div className="HomeReview__marquee-label">
            <span className="HomeReview__live-dot" />
            CUSTOMER STORIES
            <span className="HomeReview__marquee-line" />
            <span className="HomeReview__marquee-hint">
              Hover to pause
            </span>
          </div>

          <div className="HomeReview__marquee">
            <div className="HomeReview__track">
              {marqueeReviews.map((review, index) => (
                <ReviewCard
                  key={`${review.id}-${index}`}
                  review={review}
                />
              ))}
            </div>
          </div>
        </div>

        {/* BOTTOM STRIP */}

        <div className="HomeReview__bottom">
          <div className="HomeReview__bottom-content">
            <span className="HomeReview__bottom-icon">✦</span>

            <div>
              <strong>Looking for the right solution?</strong>
              <p>
                Explore our water purifier, spare parts and electronics services.
              </p>
            </div>
          </div>

          <Link to="/services" className="HomeReview__button">
            <span>Explore Services</span>
            <span className="HomeReview__button-arrow">↗</span>
          </Link>
        </div>

      </div>
    </section>
  );
};

export default HomeReview;
