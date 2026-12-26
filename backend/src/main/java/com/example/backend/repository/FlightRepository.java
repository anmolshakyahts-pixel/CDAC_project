package com.example.backend.repository;

import com.example.backend.model.Flight;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;

public interface FlightRepository extends JpaRepository<Flight, Long> {

    @Query("""
        SELECT f
        FROM Flight f
        JOIN AirlineCompany c ON f.companyId = c.id
        WHERE f.originCode = :origin
          AND f.destinationCode = :destination
          AND f.departureTime >= :startOfDay
          AND f.departureTime < :endOfDay
          AND f.availableSeats >= :passengers
          AND f.status = 'SCHEDULED'
        ORDER BY f.fareEconomy ASC
        """)
    List<Flight> searchFlights(
            @Param("origin") String origin,
            @Param("destination") String destination,
            @Param("startOfDay") LocalDateTime startOfDay,
            @Param("endOfDay") LocalDateTime endOfDay,
            @Param("passengers") int passengers
    );
}
