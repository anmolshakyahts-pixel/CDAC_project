package com.example.backend.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record FlightSearchResponse(
        Long id,
        String flightCode,
        String airlineName,
        String originCode,
        String destinationCode,
        LocalDateTime departureTime,
        LocalDateTime arrivalTime,
        Integer durationMinutes,
        Integer stops,
        BigDecimal fareEconomy,
        BigDecimal fareBusiness,
        Integer availableSeats,
        String status,
        Long returnFlightId,
        String returnFlightCode,
        LocalDateTime returnDepartureTime,
        LocalDateTime returnArrivalTime,
        BigDecimal roundTripTotalFare
) {
    public static FlightSearchResponse oneWay(
            Long id,
            String flightCode,
            String airlineName,
            String originCode,
            String destinationCode,
            LocalDateTime departureTime,
            LocalDateTime arrivalTime,
            Integer durationMinutes,
            Integer stops,
            BigDecimal fareEconomy,
            BigDecimal fareBusiness,
            Integer availableSeats,
            String status
    ) {
        return new FlightSearchResponse(
                id,
                flightCode,
                airlineName,
                originCode,
                destinationCode,
                departureTime,
                arrivalTime,
                durationMinutes,
                stops,
                fareEconomy,
                fareBusiness,
                availableSeats,
                status,
                null,
                null,
                null,
                null,
                null
        );
    }
}
