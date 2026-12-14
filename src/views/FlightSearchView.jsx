export default function FlightSearchView({
  tripType,
  fromCity,
  toCity,
  departDate,
  returnDate,
  travelClass,
  travelClasses,
  specialFares,
  specialFare,
  freeCancellation,
  error,
  onTripTypeChange,
  onFromChange,
  onToChange,
  onSwapCities,
  onDepartDateChange,
  onReturnDateChange,
  onTravelClassChange,
  onSpecialFareToggle,
  onFreeCancellationChange,
  onSubmit,
}) {
  const isRoundTrip = tripType === "roundTrip";

  return (
    <section className="flight-search-section">
      <form className="flight-search-card" onSubmit={onSubmit}>
        {/* Top Row: Trip Type Radio/Tabs */}
        <div className="trip-type-row">
          <label className={`trip-option ${tripType === "oneWay" ? "active" : ""}`}>
            <input
              type="radio"
              name="tripType"
              value="oneWay"
              checked={tripType === "oneWay"}
              onChange={() => onTripTypeChange("oneWay")}
            />
            <span>One Way</span>
          </label>

          <label className={`trip-option ${isRoundTrip ? "active" : ""}`}>
            <input
              type="radio"
              name="tripType"
              value="roundTrip"
              checked={isRoundTrip}
              onChange={() => onTripTypeChange("roundTrip")}
            />
            <span>Round Trip</span>
          </label>
        </div>

        {/* Main Fields Grid */}
        <div className={`search-fields-grid ${isRoundTrip ? "round-trip" : "one-way"}`}>
          <div className="search-box-field">
            <label htmlFor="fromCity">From</label>
            <input
              id="fromCity"
              type="text"
              value={fromCity}
              onChange={onFromChange}
              placeholder="Kahan se"
            />
          </div>

          <button
            type="button"
            className="swap-city-btn"
            onClick={onSwapCities}
            title="Swap From & To"
          >
            ⇄
          </button>

          <div className="search-box-field">
            <label htmlFor="toCity">To</label>
            <input
              id="toCity"
              type="text"
              value={toCity}
              onChange={onToChange}
              placeholder="Kahan tak"
            />
          </div>

          <div className="search-box-field">
            <label htmlFor="departDate">Departure Date</label>
            <input
              id="departDate"
              type="date"
              value={departDate}
              onChange={onDepartDateChange}
            />
          </div>

          {isRoundTrip && (
            <div className="search-box-field">
              <label htmlFor="returnDate">Return Date</label>
              <input
                id="returnDate"
                type="date"
                value={returnDate}
                min={departDate || undefined}
                onChange={onReturnDateChange}
              />
            </div>
          )}

          <div className="search-box-field">
            <label htmlFor="travelClass">Travel Class</label>
            <select
              id="travelClass"
              value={travelClass}
              onChange={onTravelClassChange}
            >
              {travelClasses.map((cls) => (
                <option key={cls} value={cls}>
                  {cls}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Optional Special Fare / Discount Section */}
        <div className="special-fare-row">
          <span className="special-fare-title">Special Fare (Optional):</span>
          <div className="special-fare-options">
            {specialFares.map((item) => {
              const selected = specialFare === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`fare-chip ${selected ? "selected" : ""}`}
                  onClick={() => onSpecialFareToggle(item.id)}
                >
                  <span className="fare-chip-label">{item.label}</span>
                  <span className="fare-chip-note">{item.note}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Row: Free Cancellation Checkbox (Default OFF) + Search Button */}
        <div className="search-bottom-row">
          <label className="free-cancel-label" htmlFor="freeCancellation">
            <input
              id="freeCancellation"
              type="checkbox"
              checked={freeCancellation}
              onChange={onFreeCancellationChange}
            />
            <span>
              <strong>Free Cancellation</strong> — Flight se pehle cancel karne par extra protection (Default Off)
            </span>
          </label>

          <button type="submit" className="search-submit-btn">
            SEARCH FLIGHTS
          </button>
        </div>

        {error && <p className="error-text">{error}</p>}
      </form>
    </section>
  );
}
