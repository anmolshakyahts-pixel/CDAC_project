package com.example.backend.service;

import com.example.backend.dto.FlightSearchResponse;
import com.example.backend.model.AirlineCompany;
import com.example.backend.model.Flight;
import com.example.backend.repository.FlightRepository;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class FlightService {

    private final FlightRepository flightRepository;

    @PersistenceContext
    private final EntityManager entityManager;

    public FlightService(FlightRepository flightRepository, EntityManager entityManager) {
        this.flightRepository = flightRepository;
        this.entityManager = entityManager;
    }

    public List<FlightSearchResponse> search(String from, String to, LocalDate date, int passengers) {
        return search(from, to, date, passengers, "ECONOMY", "ONE_WAY", null, false, false, null);
    }

    public List<FlightSearchResponse> search(
            String from,
            String to,
            LocalDate date,
            int passengers,
            String cabin,
            String tripType,
            String specialFare,
            boolean freeCancellation,
            boolean corporateFare,
            LocalDate returnDate
    ) {
        int safePassengers = Math.max(1, passengers);
        String origin = from.trim().toUpperCase();
        String destination = to.trim().toUpperCase();
        boolean isRoundTrip = "ROUND_TRIP".equalsIgnoreCase(tripType);
        boolean isBusiness = "BUSINESS".equalsIgnoreCase(cabin);

        LocalDateTime startOfDay = date.atStartOfDay();
        LocalDateTime endOfDay = date.plusDays(1).atStartOfDay();

        List<Flight> outboundFlights = flightRepository.searchFlights(
                origin,
                destination,
                startOfDay,
                endOfDay,
                safePassengers
        );

        List<Flight> returnFlights = List.of();
        if (isRoundTrip && returnDate != null) {
            returnFlights = flightRepository.searchFlights(
                    destination,
                    origin,
                    returnDate.atStartOfDay(),
                    returnDate.plusDays(1).atStartOfDay(),
                    safePassengers
            );
        }

        Map<Long, String> airlineNames = entityManager
                .createQuery("SELECT c FROM AirlineCompany c", AirlineCompany.class)
                .getResultList()
                .stream()
                .collect(Collectors.toMap(
                        AirlineCompany::getId,
                        AirlineCompany::getName,
                        (first, second) -> first
                ));

        final BigDecimal discountMultiplier = calculateDiscountMultiplier(specialFare, corporateFare);
        final BigDecimal cancelAddonPerLeg = freeCancellation ? new BigDecimal("499.00") : BigDecimal.ZERO;
        final BigDecimal legMultiplier = BigDecimal.valueOf(isRoundTrip ? 2 : 1);
        final Flight matchedReturn = returnFlights.isEmpty() ? null : returnFlights.get(0);

        return outboundFlights.stream().map(flight -> {
            BigDecimal economyFare = flight.getFareEconomy();
            BigDecimal businessFare = flight.getFareBusiness();

            if (!isBusiness && economyFare != null) {
                economyFare = economyFare
                        .multiply(discountMultiplier)
                        .add(cancelAddonPerLeg)
                        .multiply(legMultiplier)
                        .setScale(2, RoundingMode.HALF_UP);
            }

            if (isBusiness && businessFare != null) {
                businessFare = businessFare
                        .multiply(discountMultiplier)
                        .add(cancelAddonPerLeg)
                        .multiply(legMultiplier)
                        .setScale(2, RoundingMode.HALF_UP);
            }

            BigDecimal unitFare = isBusiness ? businessFare : economyFare;
            BigDecimal roundTripTotalFare = (isRoundTrip && unitFare != null)
                    ? unitFare.multiply(BigDecimal.valueOf(safePassengers)).setScale(2, RoundingMode.HALF_UP)
                    : null;

            String airlineName = airlineNames.getOrDefault(flight.getCompanyId(), "");

            return new FlightSearchResponse(
                    flight.getId(),
                    flight.getFlightCode(),
                    airlineName,
                    flight.getOriginCode(),
                    flight.getDestinationCode(),
                    flight.getDepartureTime(),
                    flight.getArrivalTime(),
                    flight.getDurationMinutes(),
                    flight.getStops(),
                    economyFare,
                    businessFare,
                    flight.getAvailableSeats(),
                    flight.getStatus(),
                    matchedReturn != null ? matchedReturn.getId() : null,
                    matchedReturn != null ? matchedReturn.getFlightCode() : null,
                    matchedReturn != null ? matchedReturn.getDepartureTime() : null,
                    matchedReturn != null ? matchedReturn.getArrivalTime() : null,
                    roundTripTotalFare
            );
        }).toList();
    }

    private BigDecimal calculateDiscountMultiplier(String specialFare, boolean corporateFare) {
        BigDecimal multiplier = switch (specialFare == null ? "" : specialFare.trim()) {
            case "Student", "Senior Citizen", "Armed Forces", "Doctors & Nurses" -> new BigDecimal("0.92");
            default -> BigDecimal.ONE;
        };
        if (corporateFare) {
            multiplier = multiplier.multiply(new BigDecimal("0.95"));
        }
        return multiplier;
    }
}
