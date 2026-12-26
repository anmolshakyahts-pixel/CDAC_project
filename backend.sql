CREATE DATABASE IF NOT EXISTS skyline_auth;
USE skyline_auth;

CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(150),
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

INSERT INTO users (full_name, email, password)
VALUES (
    'Test User',
    'abcd@gmail.com',
    '$2a$10$OU/AvssIPsqQkC.UAXITJeDn9V5Wrj3/gfaLZwaDTP5MxyXD7Z3YO'
)
ON DUPLICATE KEY UPDATE
    password = VALUES(password);
    
CREATE TABLE airports (
  code VARCHAR(10) PRIMARY KEY,       -- 'DEL', 'BOM', 'BLR'
  city VARCHAR(80) NOT NULL,          -- 'New Delhi', 'Mumbai'
  airport_name VARCHAR(150) NOT NULL, -- 'Indira Gandhi International Airport'
  country VARCHAR(80) NOT NULL DEFAULT 'India'
);

CREATE TABLE airline_companies (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  code VARCHAR(10) UNIQUE NOT NULL,   -- 'AN', 'SK'
  name VARCHAR(120) NOT NULL,         -- 'Air Nova Airlines'
  status ENUM('ACTIVE', 'INACTIVE') DEFAULT 'ACTIVE'
);

CREATE TABLE flights (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  company_id BIGINT NOT NULL,
  flight_code VARCHAR(20) UNIQUE NOT NULL, -- 'AN-204'
  origin_code VARCHAR(10) NOT NULL,        -- 'DEL'
  destination_code VARCHAR(10) NOT NULL,   -- 'BOM'
  departure_time DATETIME NOT NULL,
  arrival_time DATETIME NOT NULL,
  duration_minutes INT NOT NULL,           -- 135 (2h 15m)
  stops INT NOT NULL DEFAULT 0,            -- 0 = Non-stop
  fare_economy DECIMAL(10,2) NOT NULL,
  fare_business DECIMAL(10,2) NULL,
  total_seats INT NOT NULL,
  available_seats INT NOT NULL,
  status ENUM('SCHEDULED', 'BOARDING', 'DELAYED', 'CANCELLED') DEFAULT 'SCHEDULED',

  FOREIGN KEY (company_id) REFERENCES airline_companies(id),
  FOREIGN KEY (origin_code) REFERENCES airports(code),
  FOREIGN KEY (destination_code) REFERENCES airports(code),

  -- Index to make flight search very fast
  INDEX idx_flight_search (origin_code, destination_code, departure_time, status)
);

INSERT INTO airports (code, city, airport_name) VALUES
('DEL', 'New Delhi', 'Indira Gandhi International Airport'),
('BOM', 'Mumbai', 'Chhatrapati Shivaji Maharaj International Airport'),
('BLR', 'Bengaluru', 'Kempegowda International Airport'),
('CCU', 'Kolkata', 'Netaji Subhas Chandra Bose International Airport'),
('HYD', 'Hyderabad', 'Rajiv Gandhi International Airport');

INSERT INTO airline_companies (code, name) VALUES
('AN', 'Air Nova'),
('SK', 'Skyline Airways'),
('IN', 'IndiGo Partner');

INSERT INTO flights (
  company_id, flight_code, origin_code, destination_code,
  departure_time, arrival_time, duration_minutes, stops,
  fare_economy, fare_business, total_seats, available_seats, status
) VALUES
(1, 'AN-204', 'DEL', 'BOM', '2026-12-28 13:15:00', '2026-12-28 15:30:00', 135, 0, 5400.00, 12500.00, 180, 32, 'SCHEDULED'),
(2, 'SK-108', 'DEL', 'BOM', '2026-12-28 14:05:00', '2026-12-28 16:25:00', 140, 0, 6100.00, 14000.00, 150, 18, 'SCHEDULED'),
(1, 'AN-311', 'BOM', 'BLR', '2026-12-28 15:45:00', '2026-12-28 18:00:00', 135, 0, 4850.00, 11200.00, 160, 28, 'SCHEDULED');
