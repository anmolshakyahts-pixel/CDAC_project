import { useEffect, useMemo, useState } from "react";
import { fetchAirports, searchFlights } from "../services/flightApi";

export function formatFlightTime(iso) {
  if (!iso) return "--:--";
  return new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function formatFlightDuration(mins) {
  if (mins == null) return "";
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${h}h ${m}m`;
}

export function useFlightSearch() {
  const [airports, setAirports] = useState([]);
  const [from, setFrom] = useState("DEL");
  const [to, setTo] = useState("BOM");
  const [date, setDate] = useState("2026-12-28");
  const [passengers, setPassengers] = useState(1);
  const [cabin, setCabin] = useState("ECONOMY");

  const [flights, setFlights] = useState([]);
  const [onlyNonStop, setOnlyNonStop] = useState(false);
  const [sortBy, setSortBy] = useState("PRICE_ASC");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    let active = true;
    fetchAirports()
      .then((data) => {
        if (active && Array.isArray(data)) setAirports(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  function swapRoute() {
    setFrom(to);
    setTo(from);
  }

  async function handleSearch(eOrOptions, maybeOptions = {}) {
    if (eOrOptions && typeof eOrOptions.preventDefault === "function") {
      eOrOptions.preventDefault();
    }

    const filters =
      eOrOptions && typeof eOrOptions.preventDefault === "function"
        ? maybeOptions
        : eOrOptions || {};

    const origin = from.trim().toUpperCase();
    const destination = to.trim().toUpperCase();

    if (!origin || !destination) {
      setError("Origin aur destination dono enter karo.");
      return;
    }

    if (origin === destination) {
      setError("Origin aur destination alag hone chahiye.");
      return;
    }

    const effectiveCabin = filters.cabin || cabin;
    const effectiveTripType = filters.tripType || "ONE_WAY";

    if (effectiveTripType === "ROUND_TRIP" && filters.returnDate && filters.returnDate < date) {
      setError("Return date departure date se pehle nahi ho sakti.");
      return;
    }

    setLoading(true);
    setError("");
    setSearched(true);

    try {
      const data = await searchFlights({
        from: origin,
        to: destination,
        date,
        passengers,
        cabin: effectiveCabin,
        tripType: effectiveTripType,
        returnDate: effectiveTripType === "ROUND_TRIP" ? filters.returnDate || "" : "",
        specialFare: filters.specialFare || "",
        freeCancellation: Boolean(filters.freeCancellation),
        corporateFare: Boolean(filters.corporateFare),
      });
      setFlights(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err?.message || "Flights load nahi ho payi.");
      setFlights([]);
    } finally {
      setLoading(false);
    }
  }

  const visibleFlights = useMemo(() => {
    const getFare = (f) => {
      if (f.roundTripTotalFare != null) return Number(f.roundTripTotalFare);
      return cabin === "BUSINESS" && f.fareBusiness != null
        ? Number(f.fareBusiness)
        : Number(f.fareEconomy);
    };

    const filtered = onlyNonStop ? flights.filter((f) => f.stops === 0) : flights;

    return [...filtered].sort((a, b) => {
      if (sortBy === "DURATION_ASC") return (a.durationMinutes ?? 0) - (b.durationMinutes ?? 0);
      if (sortBy === "DEPARTURE_ASC") return new Date(a.departureTime) - new Date(b.departureTime);
      return getFare(a) - getFare(b);
    });
  }, [flights, onlyNonStop, sortBy, cabin]);

  return {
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
    runSearch: (filters) => handleSearch(null, filters),
  };
}
