const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

export async function searchFlights({
  from,
  to,
  date,
  passengers = 1,
  cabin = "ECONOMY",
  tripType = "ONE_WAY",
  returnDate = "",
  specialFare = "",
  freeCancellation = false,
  corporateFare = false,
}) {
  const params = new URLSearchParams({
    from: from.trim().toUpperCase(),
    to: to.trim().toUpperCase(),
    date,
    passengers: String(passengers),
    cabin,
    tripType,
    freeCancellation: String(freeCancellation),
    corporateFare: String(corporateFare),
  });

  if (tripType === "ROUND_TRIP" && returnDate) {
    params.set("returnDate", returnDate);
  }
  if (specialFare) {
    params.set("specialFare", specialFare);
  }

  const response = await fetch(`${BASE_URL}/api/flights/search?${params.toString()}`);
  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `Search failed (${response.status})`);
  }
  return response.json();
}

export async function fetchAirports() {
  const fallback = [
    { code: "DEL", city: "New Delhi" },
    { code: "BOM", city: "Mumbai" },
    { code: "BLR", city: "Bengaluru" },
    { code: "HYD", city: "Hyderabad" },
    { code: "CCU", city: "Kolkata" },
  ];

  try {
    const res = await fetch(`${BASE_URL}/api/airports`);
    if (!res.ok) return fallback;
    const data = await res.json();
    return Array.isArray(data) && data.length ? data : fallback;
  } catch {
    return fallback;
  }
}
