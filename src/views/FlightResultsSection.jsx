import { formatFlightDuration, formatFlightTime } from "../hooks/useFlightSearch";

export default function FlightResultsSection({
  sectionRef,
  cabin,
  passengers,
  tripType,
  returnDate,
  specialFare,
  freeCancellation,
  corporateFare,
  onlyNonStop,
  setOnlyNonStop,
  sortBy,
  setSortBy,
  loading,
  error,
  searched,
  visibleFlights,
  onSelectFlight,
}) {
  if (!searched && !loading && !error) {
    return null;
  }

  return (
    <section ref={sectionRef} className="skyline-results-section">
      {loading && (
        <div className="flight-loading">Flights load ho rahi hain...</div>
      )}

      {error && (
        <div className="flight-error" role="alert">
          <strong>Connection Error:</strong> {error} — Check karo ki backend 8080 par chal raha hai ya nahi.
        </div>
      )}

      {!loading && !error && searched && visibleFlights.length === 0 && (
        <p className="flight-empty">Is filter/route ke liye koi flight nahi mili.</p>
      )}

      {!loading && !error && visibleFlights.length > 0 && (
        <>
          <div className="flight-toolbar">
            <div className="flight-toolbar-left">
              <span className="flight-count">{visibleFlights.length} Flights found</span>
              <label>
                <input
                  type="checkbox"
                  checked={onlyNonStop}
                  onChange={(e) => setOnlyNonStop(e.target.checked)}
                />
                Non-stop only
              </label>
            </div>

            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="PRICE_ASC">Price: Low to High</option>
              <option value="DURATION_ASC">Fastest: Shortest First</option>
              <option value="DEPARTURE_ASC">Departure: Earliest First</option>
            </select>
          </div>

          <div className="flight-results-list">
            {visibleFlights.map((flight) => {
              const rawFare =
                cabin === "BUSINESS" && flight.fareBusiness != null
                  ? flight.fareBusiness
                  : flight.fareEconomy;
              const fare = Number(rawFare) || 0;
              const totalFare =
                tripType === "ROUND_TRIP" && flight.roundTripTotalFare != null
                  ? Number(flight.roundTripTotalFare) || fare * passengers
                  : fare * passengers;

              return (
                <div key={flight.id} className="flight-result-card">
                  <div className="flight-card-main">
                    <div className="flight-airline-col">
                      <strong>{flight.airlineName}</strong>
                      <span className="flight-meta">{flight.flightCode}</span>
                    </div>

                    <div className="flight-schedule-col">
                      <div className="flight-time-block">
                        <span className="flight-time">{formatFlightTime(flight.departureTime)}</span>
                        <span className="flight-meta">{flight.originCode}</span>
                      </div>

                      <div className="flight-duration-block">
                        <span className="flight-meta">
                          {formatFlightDuration(flight.durationMinutes)}
                        </span>
                        <span className="flight-route-line">──────────✈</span>
                        <span className="flight-meta">
                          {flight.stops === 0 ? "Non-stop" : `${flight.stops} stop(s)`}
                        </span>
                      </div>

                      <div className="flight-time-block">
                        <span className="flight-time">{formatFlightTime(flight.arrivalTime)}</span>
                        <span className="flight-meta">{flight.destinationCode}</span>
                      </div>
                    </div>

                    <div className="flight-meta">
                      {flight.availableSeats} seats left
                      {flight.returnFlightCode && (
                        <div>Return: {flight.returnFlightCode}</div>
                      )}
                    </div>
                  </div>

                  <div className="flight-result-actions">
                    <div>
                      <div className="flight-price">
                        ₹{totalFare.toLocaleString("en-IN")}
                      </div>
                      <div className="flight-meta">
                        ₹{fare.toLocaleString("en-IN")} / passenger
                      </div>
                    </div>
                    <button
                      type="button"
                      className="select-flight-btn"
                      onClick={() =>
                        onSelectFlight?.({
                          ...flight,
                          tripType,
                          returnDate: tripType === "ROUND_TRIP" ? returnDate : null,
                          specialFare: specialFare || null,
                          freeCancellation,
                          corporateFare,
                          cabin,
                          passengers,
                          unitFare: fare,
                        })
                      }
                    >
                      Select Flight
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
