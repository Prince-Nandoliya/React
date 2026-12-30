import { Link } from "react-router-dom";
import { FaLocationDot, FaClock, FaStar, FaArrowRight } from "react-icons/fa6";
import defaultFallback from "../../assets/images/trip-fallback.svg";

const formatPrice = (price) => {
  const num = Number(price);
  if (Number.isNaN(num)) return price;
  return `₹${num.toLocaleString("en-IN")}`;
};

const TripCard = ({ trip, fallbackImage = defaultFallback }) => {
  if (!trip) return null;

  const detailPath = `/trips/${trip._id}`;
  const mainImage =
    Array.isArray(trip.images) && trip.images[0]
      ? trip.images[0]
      : fallbackImage;

  return (
    <article className="tn-trip-card">
      <div className="tn-trip-card__media">
        <img
          src={mainImage}
          alt={`${trip.name} — ${trip.destination || "Destination"}`}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="tn-trip-card__img"
          onError={(e) => {
            e.currentTarget.onerror = null;
            if (fallbackImage && e.currentTarget.src !== fallbackImage) {
              e.currentTarget.src = fallbackImage;
            }
          }}
        />
        <div className="tn-trip-card__badge-top">
          {trip.destination && (
            <span className="tn-glass-badge">
              <FaLocationDot className="text-sky-bright" size={12} aria-hidden="true" />
              {trip.destination}
            </span>
          )}
          {trip.rating && (
            <span className="tn-glass-badge">
              <FaStar className="text-gold-light" size={12} aria-hidden="true" />
              {trip.rating}
            </span>
          )}
        </div>
      </div>

      <div className="p-4 d-flex flex-column flex-grow-1">
        {trip.duration && (
          <div className="d-flex align-items-center gap-2 text-tn-muted small fw-semibold mb-2">
            <FaClock className="text-sky" size={13} aria-hidden="true" />
            <span>{trip.duration}</span>
            {trip.difficulty && (
              <>
                <span aria-hidden="true">•</span>
                <span>{trip.difficulty}</span>
              </>
            )}
          </div>
        )}

        <h3 className="font-display fw-bold h5 text-navy mb-2">
          <Link to={detailPath} className="tn-card-link">
            {trip.name}
          </Link>
        </h3>

        <p className="text-tn-muted small mb-4 tn-line-clamp-2" style={{ lineHeight: 1.65 }}>
          {trip.overview || "Discover an unforgettable curated journey designed for comfort and wonder."}
        </p>

        <footer className="mt-auto pt-3 border-top d-flex align-items-center justify-content-between gap-2">
          <div>
            <span className="d-block text-tn-muted" style={{ fontSize: "0.72rem", letterSpacing: "0.06em", textTransform: "uppercase" }}>
              Starting from
            </span>
            <span className="fw-bold fs-5 text-navy">{formatPrice(trip.price)}</span>
          </div>

          <Link
            to={detailPath}
            className="btn btn-tn-navy btn-sm rounded-pill px-3 py-2 d-inline-flex align-items-center gap-2"
          >
            View Details
            <FaArrowRight size={12} aria-hidden="true" />
          </Link>
        </footer>
      </div>
    </article>
  );
};

export default TripCard;
