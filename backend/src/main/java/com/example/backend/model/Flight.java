package com.example.backend.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "flights")
public class Flight {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "company_id", nullable = false)
    private Long companyId;

    @Column(name = "flight_code", nullable = false, unique = true, length = 20)
    private String flightCode;

    @Column(name = "origin_code", nullable = false, length = 10)
    private String originCode;

    @Column(name = "destination_code", nullable = false, length = 10)
    private String destinationCode;

    @Column(name = "departure_time", nullable = false)
    private LocalDateTime departureTime;

    @Column(name = "arrival_time", nullable = false)
    private LocalDateTime arrivalTime;

    @Column(name = "duration_minutes", nullable = false)
    private Integer durationMinutes;

    @Column(nullable = false)
    private Integer stops;

    @Column(name = "fare_economy", nullable = false, precision = 10, scale = 2)
    private BigDecimal fareEconomy;

    @Column(name = "fare_business", precision = 10, scale = 2)
    private BigDecimal fareBusiness;

    @Column(name = "available_seats", nullable = false)
    private Integer availableSeats;

    @Column(nullable = false, length = 20)
    private String status;

    public Long getId() { return id; }
    public Long getCompanyId() { return companyId; }
    public String getFlightCode() { return flightCode; }
    public String getOriginCode() { return originCode; }
    public String getDestinationCode() { return destinationCode; }
    public LocalDateTime getDepartureTime() { return departureTime; }
    public LocalDateTime getArrivalTime() { return arrivalTime; }
    public Integer getDurationMinutes() { return durationMinutes; }
    public Integer getStops() { return stops; }
    public BigDecimal getFareEconomy() { return fareEconomy; }
    public BigDecimal getFareBusiness() { return fareBusiness; }
    public Integer getAvailableSeats() { return availableSeats; }
    public String getStatus() { return status; }
}
