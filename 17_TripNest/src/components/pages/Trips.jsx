import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  InputGroup,
  Alert,
} from "react-bootstrap";
import { useSearchParams } from "react-router-dom";
import {
  FaMagnifyingGlass,
  FaSliders,
  FaXmark,
  FaCompass,
} from "react-icons/fa6";
import { getAllTrips } from "../api/Trips";
import TripCard from "../ui/TripCard";
import Loading from "../ui/Loding";
import fallbackImg from "../../assets/images/dest_maldives.jpg";

const Trips = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchTerm = searchParams.get("search") || "";

  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [sortBy, setSortBy] = useState("featured");

  const updateSearch = (value) => {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set("search", value);
    } else {
      next.delete("search");
    }
    setSearchParams(next, { replace: true });
  };

  const fetchTrips = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getAllTrips();
      setTrips(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Unable to load trips right now.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    getAllTrips()
      .then((data) => {
        if (active) setTrips(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        if (active) setError(err.message || "Unable to load trips right now.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const difficulties = useMemo(() => {
    const unique = new Set(
      trips.map((t) => t.difficulty).filter((d) => Boolean(d))
    );
    return ["All", ...Array.from(unique)];
  }, [trips]);

  const filteredTrips = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    const filtered = trips.filter((t) => {
      const matchesQuery =
        !query ||
        (t.name || "").toLowerCase().includes(query) ||
        (t.destination || "").toLowerCase().includes(query) ||
        (t.overview || "").toLowerCase().includes(query);

      const matchesDifficulty =
        difficultyFilter === "All" || t.difficulty === difficultyFilter;

      return matchesQuery && matchesDifficulty;
    });

    const sorted = [...filtered];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => Number(a.price || 0) - Number(b.price || 0));
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => Number(b.price || 0) - Number(a.price || 0));
    } else if (sortBy === "rating") {
      sorted.sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0));
    }
    return sorted;
  }, [trips, searchTerm, difficultyFilter, sortBy]);

  const clearFilters = () => {
    setDifficultyFilter("All");
    setSortBy("featured");
    updateSearch("");
  };

  if (loading) {
    return <Loading message="Loading our curated collection of trips..." />;
  }

  return (
    <>
      {/* Page Hero Banner */}
      <section className="tn-page-hero">
        <Container>
          <Row className="align-items-end g-4">
            <Col lg={7}>
              <span className="tn-eyebrow tn-eyebrow--light mb-3 d-inline-flex">
                <FaCompass aria-hidden="true" />
                Curated Collection
              </span>
              <h1 className="font-display fw-bold display-4 text-white mb-3">
                Explore Extra<span className="text-gold-light">ordinary</span> Trips
              </h1>
              <p className="text-white-50 fs-5 mb-0" style={{ maxWidth: "560px" }}>
                Handpicked escapes, scenic adventures, and serene luxury retreats
                tailored for unforgettable memories.
              </p>
            </Col>

            <Col lg={5}>
              <search>
                <Form
                  onSubmit={(e) => e.preventDefault()}
                  className="bg-white rounded-4 p-2 shadow-lg"
                >
                  <InputGroup>
                    <InputGroup.Text className="bg-transparent border-0 text-navy ps-3">
                      <FaMagnifyingGlass aria-hidden="true" />
                    </InputGroup.Text>
                    <Form.Control
                      type="search"
                      aria-label="Search destinations or trips"
                      placeholder="Search destination, trip name..."
                      value={searchTerm}
                      onChange={(e) => updateSearch(e.target.value)}
                      autoCorrect="off"
                      spellCheck={false}
                      className="border-0 shadow-none bg-transparent py-2"
                    />
                    {searchTerm && (
                      <Button
                        type="button"
                        variant="link"
                        className="text-muted px-2"
                        onClick={() => updateSearch("")}
                        aria-label="Clear search"
                      >
                        <FaXmark />
                      </Button>
                    )}
                  </InputGroup>
                </Form>
              </search>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Main Grid Section */}
      <section className="py-5">
        <Container>
          {error && (
            <Alert
              variant="danger"
              className="rounded-4 border-0 shadow-sm d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 p-4 mb-4"
            >
              <div>
                <h6 className="fw-bold mb-1">Could not load trips</h6>
                <p className="mb-0 small">{error}</p>
              </div>
              <Button
                variant="danger"
                className="rounded-pill px-4"
                onClick={fetchTrips}
              >
                Try Again
              </Button>
            </Alert>
          )}

          {/* Filter & Sort Toolbar */}
          {!error && trips.length > 0 && (
            <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4 pb-3 border-bottom">
              <div className="d-flex align-items-center flex-wrap gap-2">
                <span className="text-tn-muted small fw-semibold me-1 d-inline-flex align-items-center gap-1">
                  <FaSliders size={13} aria-hidden="true" />
                  Filter:
                </span>
                {difficulties.map((diff) => {
                  const active = difficultyFilter === diff;
                  return (
                    <Button
                      key={diff}
                      type="button"
                      size="sm"
                      onClick={() => setDifficultyFilter(diff)}
                      className={`rounded-pill px-3 py-1 ${
                        active
                          ? "btn-tn-navy"
                          : "btn-outline-secondary bg-white text-navy border-secondary-subtle"
                      }`}
                    >
                      {diff}
                    </Button>
                  );
                })}
              </div>

              <div className="d-flex align-items-center gap-3">
                <span className="text-tn-muted small">
                  Showing <strong className="text-navy">{filteredTrips.length}</strong>{" "}
                  {filteredTrips.length === 1 ? "trip" : "trips"}
                </span>
                <Form.Select
                  aria-label="Sort trips"
                  size="sm"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-pill px-3 py-2 border-secondary-subtle"
                  style={{ width: "auto", minWidth: "175px" }}
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </Form.Select>
              </div>
            </div>
          )}

          {/* Grid */}
          {!error && filteredTrips.length > 0 ? (
            <Row xs={1} md={2} lg={3} className="g-4">
              {filteredTrips.map((trip) => (
                <Col key={trip._id}>
                  <TripCard trip={trip} fallbackImage={fallbackImg} />
                </Col>
              ))}
            </Row>
          ) : (
            !error && (
              <div className="bg-white rounded-4 shadow-sm border text-center p-5 my-4">
                <FaCompass
                  size={44}
                  className="text-sky mb-3"
                  aria-hidden="true"
                />
                <h3 className="font-display fw-bold text-navy mb-2">
                  No Trips Match Your Search
                </h3>
                <p className="text-tn-muted mb-4">
                  Try adjusting your destination keyword or clearing active filters
                  to view all available journeys.
                </p>
                <Button
                  className="btn-tn-gold rounded-pill px-4 py-2"
                  onClick={clearFilters}
                >
                  View All Trips
                </Button>
              </div>
            )
          )}
        </Container>
      </section>
    </>
  );
};

export default Trips;
