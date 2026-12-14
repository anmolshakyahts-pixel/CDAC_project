import { useState } from "react";
import FlightSearchView from "../views/FlightSearchView";
import "../styles/auth.css";

const SPECIAL_FARES = [
  { id: "student", label: "Student", note: "Extra baggage / discounts" },
  { id: "senior", label: "Senior Citizen", note: "Special senior fare" },
  { id: "armed_forces", label: "Armed Forces", note: "Defence personnel fare" },
  { id: "doctor_nurse", label: "Doctor & Nurse", note: "Healthcare staff fare" },
];

const TRAVEL_CLASSES = [
  "Economy",
  "Premium Economy",
  "Business",
  "First Class",
];

export default function FlightSearchPage({ onSearchFlights }) {
  const [tripType, setTripType] = useState("oneWay"); // "oneWay" | "roundTrip"
  const [fromCity, setFromCity] = useState("New Delhi (DEL)");
  const [toCity, setToCity] = useState("Mumbai (BOM)");
  const [departDate, setDepartDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [travelClass, setTravelClass] = useState("Economy");
  const [specialFare, setSpecialFare] = useState(""); // Optional single selection
  const [freeCancellation, setFreeCancellation] = useState(false); // Always starts OFF
  const [error, setError] = useState("");

  const handleTripTypeChange = (type) => {
    setTripType(type);
    setError("");
    if (type === "oneWay") {
      setReturnDate("");
    }
  };

  const handleSpecialFareToggle = (fareId) => {
    setSpecialFare((prev) => (prev === fareId ? "" : fareId));
  };

  const handleSwapCities = () => {
    setFromCity(toCity);
    setToCity(fromCity);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!fromCity.trim() || !toCity.trim()) {
      setError("From aur To dono cities bharna zaroori hai.");
      return;
    }

    if (fromCity.trim().toLowerCase() === toCity.trim().toLowerCase()) {
      setError("Source aur destination city alag honi chahiye.");
      return;
    }

    if (!departDate) {
      setError("Departure date chunni zaroori hai.");
      return;
    }

    if (tripType === "roundTrip" && !returnDate) {
      setError("Round trip ke liye return date bharna zaroori hai.");
      return;
    }

    if (tripType === "roundTrip" && returnDate < departDate) {
      setError("Return date departure date se pehle ki nahi ho sakti.");
      return;
    }

    const searchPayload = {
      tripType,
      from: fromCity.trim(),
      to: toCity.trim(),
      departDate,
      returnDate: tripType === "roundTrip" ? returnDate : null,
      travelClass,
      specialFare: specialFare || null,
      freeCancellation,
    };

    if (onSearchFlights) {
      onSearchFlights(searchPayload);
    }
  };

  return (
    <FlightSearchView
      tripType={tripType}
      fromCity={fromCity}
      toCity={toCity}
      departDate={departDate}
      returnDate={returnDate}
      travelClass={travelClass}
      travelClasses={TRAVEL_CLASSES}
      specialFares={SPECIAL_FARES}
      specialFare={specialFare}
      freeCancellation={freeCancellation}
      error={error}
      onTripTypeChange={handleTripTypeChange}
      onFromChange={(e) => setFromCity(e.target.value)}
      onToChange={(e) => setToCity(e.target.value)}
      onSwapCities={handleSwapCities}
      onDepartDateChange={(e) => setDepartDate(e.target.value)}
      onReturnDateChange={(e) => setReturnDate(e.target.value)}
      onTravelClassChange={(e) => setTravelClass(e.target.value)}
      onSpecialFareToggle={handleSpecialFareToggle}
      onFreeCancellationChange={(e) => setFreeCancellation(e.target.checked)}
      onSubmit={handleSubmit}
    />
  );
}
