import { useEffect, useMemo, useRef, useState } from "react";
import "../styles/flightSearch.css";
import FlightResultsSection from "./FlightResultsSection";

const SPECIAL_FARES = [
  "Student",
  "Senior Citizen",
  "Armed Forces",
  "Doctors & Nurses",
];

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function parseIsoDate(iso) {
  if (!iso) return null;
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return null;
  return new Date(y, m - 1, d);
}

function toIsoDate(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatDisplayDate(iso) {
  const dt = parseIsoDate(iso);
  if (!dt) return "";
  return `${WEEKDAYS[dt.getDay()]}, ${String(dt.getDate()).padStart(2, "0")} ${MONTHS[dt.getMonth()]}`;
}

function DatePickerPopover({ value, minDate, onSelect, onClose }) {
  const initial = parseIsoDate(value) || parseIsoDate(minDate) || new Date();
  const [viewMonth, setViewMonth] = useState(
    new Date(initial.getFullYear(), initial.getMonth(), 1)
  );

  const minObj = parseIsoDate(minDate);
  if (minObj) minObj.setHours(0, 0, 0, 0);

  const cells = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    const list = [];
    for (let i = 0; i < firstDay; i += 1) list.push(null);
    for (let day = 1; day <= totalDays; day += 1) {
      list.push(new Date(year, month, day));
    }
    return list;
  }, [viewMonth]);

  return (
    <div className="skyline-calendar-popover" onClick={(e) => e.stopPropagation()}>
      <div className="skyline-cal-header">
        <button
          type="button"
          onClick={() =>
            setViewMonth((m) => new Date(m.getFullYear(), m.getMonth() - 1, 1))
          }
        >
          ‹
        </button>
        <span>
          {MONTHS[viewMonth.getMonth()]} {viewMonth.getFullYear()}
        </span>
        <button
          type="button"
          onClick={() =>
            setViewMonth((m) => new Date(m.getFullYear(), m.getMonth() + 1, 1))
          }
        >
          ›
        </button>
      </div>

      <div className="skyline-cal-weekdays">
        {WEEKDAYS.map((w) => (
          <span key={w}>{w}</span>
        ))}
      </div>

      <div className="skyline-cal-grid">
        {cells.map((dt, idx) => {
          if (!dt) return <span key={`empty-${idx}`} />;
          const iso = toIsoDate(dt);
          const disabled = minObj ? dt < minObj : false;
          const active = iso === value;

          return (
            <button
              key={iso}
              type="button"
              disabled={disabled}
              className={`skyline-cal-day ${active ? "active" : ""}`}
              onClick={() => {
                onSelect(iso);
                onClose();
              }}
            >
              {dt.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function AirportDropdown({ airports, query, onSelect }) {
  const q = (query || "").trim().toLowerCase();
  const filtered = (airports || []).filter(
    (a) =>
      !q ||
      a.code?.toLowerCase().includes(q) ||
      a.city?.toLowerCase().includes(q)
  );

  if (filtered.length === 0) return null;

  return (
    <div className="skyline-popover" onClick={(e) => e.stopPropagation()}>
      {filtered.map((a) => (
        <button
          key={a.code}
          type="button"
          className="skyline-airport-option"
          onClick={() => onSelect(a.code)}
        >
          <strong>{a.code}</strong>
          <span>{a.city}</span>
        </button>
      ))}
    </div>
  );
}

export default function FlightSearchView({
  airports,
  from,
  setFrom,
  to,
  setTo,
  date,
  setDate,
  passengers,
  setPassengers,
  cabin,
  setCabin,
  onlyNonStop,
  setOnlyNonStop,
  sortBy,
  setSortBy,
  loading,
  error,
  searched,
  visibleFlights,
  swapRoute,
  handleSearch,
  onSelectFlight,
}) {
  const [tripType, setTripType] = useState("ONE_WAY");
  const [returnDate, setReturnDate] = useState("");
  const [specialFare, setSpecialFare] = useState("");
  const [freeCancellation, setFreeCancellation] = useState(false);
  const [corporateFare, setCorporateFare] = useState(false);

  const [openPopup, setOpenPopup] = useState(null); // "from" | "to" | "depart" | "return" | "traveller" | null
  const searchBarRef = useRef(null);
  const resultsRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(e) {
      if (searchBarRef.current && !searchBarRef.current.contains(e.target)) {
        setOpenPopup(null);
      }
    }

    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setOpenPopup(null);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (searched || loading || error) {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [searched, loading, error]);

  function toggleSpecialFare(fare) {
    setSpecialFare((prev) => (prev === fare ? "" : fare));
  }

  function onFormSubmit(e) {
    setOpenPopup(null);
    handleSearch(e);
  }

  return (
    <section className="skyline-search-wrap">
      <div className="skyline-top-row">
        <div className="skyline-trip-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tripType === "ONE_WAY"}
            className={`skyline-tab-btn ${tripType === "ONE_WAY" ? "active" : ""}`}
            onClick={() => {
              setTripType("ONE_WAY");
              setReturnDate("");
              if (openPopup === "return") setOpenPopup(null);
            }}
          >
            One Way
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tripType === "ROUND_TRIP"}
            className={`skyline-tab-btn ${tripType === "ROUND_TRIP" ? "active" : ""}`}
            onClick={() => setTripType("ROUND_TRIP")}
          >
            Round Trip
          </button>
        </div>

        <div className="skyline-support">24x7 Customer Support</div>
      </div>

      <form ref={searchBarRef} className="skyline-bar" onSubmit={onFormSubmit}>
        <div className="skyline-field">
          <span className="skyline-label">From</span>
          <input
            className="skyline-input"
            autoComplete="off"
            value={from}
            onFocus={() => setOpenPopup("from")}
            onChange={(e) => {
              setFrom(e.target.value);
              setOpenPopup("from");
            }}
            placeholder="DEL - New Delhi"
            maxLength={12}
            required
          />
          {openPopup === "from" && (
            <AirportDropdown
              airports={airports}
              query={from}
              onSelect={(code) => {
                setFrom(code);
                setOpenPopup(null);
              }}
            />
          )}
          <button
            type="button"
            className="skyline-swap-btn"
            onClick={swapRoute}
            title="Swap origin and destination"
          >
            ⇄
          </button>
        </div>

        <div className="skyline-field">
          <span className="skyline-label">To</span>
          <input
            className="skyline-input"
            autoComplete="off"
            value={to}
            onFocus={() => setOpenPopup("to")}
            onChange={(e) => {
              setTo(e.target.value);
              setOpenPopup("to");
            }}
            placeholder="BOM - Mumbai"
            maxLength={12}
            required
          />
          {openPopup === "to" && (
            <AirportDropdown
              airports={airports}
              query={to}
              onSelect={(code) => {
                setTo(code);
                setOpenPopup(null);
              }}
            />
          )}
        </div>

        <div className="skyline-field">
          <span className="skyline-label">Departure</span>
          <button
            type="button"
            className="skyline-date-btn"
            onClick={() => setOpenPopup((p) => (p === "depart" ? null : "depart"))}
          >
            {formatDisplayDate(date) || "Select date"}
          </button>
          {openPopup === "depart" && (
            <DatePickerPopover
              value={date}
              minDate="2026-01-01"
              onSelect={(iso) => {
                setDate(iso);
                if (returnDate && returnDate < iso) setReturnDate("");
              }}
              onClose={() => setOpenPopup(null)}
            />
          )}
        </div>

        <div className={`skyline-field ${tripType === "ONE_WAY" ? "disabled" : ""}`}>
          <span className="skyline-label">Return</span>
          <button
            type="button"
            className="skyline-date-btn"
            disabled={tripType === "ONE_WAY"}
            onClick={() => setOpenPopup((p) => (p === "return" ? null : "return"))}
          >
            {returnDate ? formatDisplayDate(returnDate) : "Select return"}
          </button>
          {openPopup === "return" && tripType === "ROUND_TRIP" && (
            <DatePickerPopover
              value={returnDate}
              minDate={date}
              onSelect={setReturnDate}
              onClose={() => setOpenPopup(null)}
            />
          )}
        </div>

        <div className="skyline-field">
          <span className="skyline-label">Travellers &amp; Class</span>
          <button
            type="button"
            className="skyline-date-btn"
            onClick={() => setOpenPopup((p) => (p === "traveller" ? null : "traveller"))}
          >
            {passengers} {passengers === 1 ? "Traveller" : "Travellers"},{" "}
            {cabin === "BUSINESS" ? "Business" : "Economy"}
          </button>

          {openPopup === "traveller" && (
            <div className="skyline-popover" onClick={(e) => e.stopPropagation()}>
              <div className="skyline-popover-row">
                <span>Travellers</span>
                <div className="skyline-stepper">
                  <button
                    type="button"
                    onClick={() => setPassengers((p) => Math.max(1, p - 1))}
                  >
                    −
                  </button>
                  <span>{passengers}</span>
                  <button
                    type="button"
                    onClick={() => setPassengers((p) => Math.min(9, p + 1))}
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="skyline-popover-row">
                <span>Cabin</span>
                <select value={cabin} onChange={(e) => setCabin(e.target.value)}>
                  <option value="ECONOMY">Economy</option>
                  <option value="BUSINESS">Business</option>
                </select>
              </div>

              <button
                type="button"
                className="skyline-done-btn"
                onClick={() => setOpenPopup(null)}
              >
                Done
              </button>
            </div>
          )}
        </div>

        <button type="submit" className="skyline-search-btn" disabled={loading}>
          {loading ? "Searching..." : "Search >"}
        </button>
      </form>

      <div className="skyline-fares-row">
        <span className="skyline-fares-title">
          Special Fares <span className="skyline-fares-opt">(Optional)</span> :
        </span>
        {SPECIAL_FARES.map((fareLabel) => (
          <button
            key={fareLabel}
            type="button"
            className={`skyline-fare-pill ${specialFare === fareLabel ? "active" : ""}`}
            onClick={() => toggleSpecialFare(fareLabel)}
          >
            {fareLabel}
          </button>
        ))}
      </div>

      <div className="skyline-extras-grid">
        <label className="skyline-cancel-box">
          <div className="skyline-cancel-left">
            <input
              type="checkbox"
              checked={freeCancellation}
              onChange={(e) => setFreeCancellation(e.target.checked)}
            />
            <div>
              <div className="skyline-cancel-title">Always opt for Free Cancellation</div>
              <div className="skyline-cancel-sub">
                ₹0 cancellation fee • No-questions-asked instant refunds • Priority customer service
              </div>
            </div>
          </div>
          <span className="skyline-shield" aria-hidden="true">🛡️</span>
        </label>

        <div className="skyline-work-box">
          <div>
            <div className="skyline-work-title">Skyline for Work</div>
            <div className="skyline-work-sub">Special Corporate Fares</div>
          </div>
          <label className="skyline-switch">
            <input
              type="checkbox"
              checked={corporateFare}
              onChange={(e) => setCorporateFare(e.target.checked)}
            />
            <span className="skyline-slider" />
          </label>
        </div>
      </div>

      <FlightResultsSection
        sectionRef={resultsRef}
        cabin={cabin}
        passengers={passengers}
        tripType={tripType}
        returnDate={returnDate}
        specialFare={specialFare}
        freeCancellation={freeCancellation}
        corporateFare={corporateFare}
        onlyNonStop={onlyNonStop}
        setOnlyNonStop={setOnlyNonStop}
        sortBy={sortBy}
        setSortBy={setSortBy}
        loading={loading}
        error={error}
        searched={searched}
        visibleFlights={visibleFlights}
        onSelectFlight={onSelectFlight}
      />
    </section>
  );
}
