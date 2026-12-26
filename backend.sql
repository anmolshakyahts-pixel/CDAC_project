CREATE DATABASE IF NOT EXISTS airline_db;
USE airline_db;

CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);
USE skyline_auth;

USE skyline_auth;

INSERT INTO users (email, password)
VALUES (
    'abcd@gmail.com',
    '$2a$10$OU/AvssIPsqQkC.UAXITJeDn9V5Wrj3/gfaLZwaDTP5MxyXD7Z3YO'
);
-- Agar backend airline_db use kar raha hai:
USE airline_db;
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);
INSERT IGNORE INTO users (email, password)
VALUES (
    'abcd@gmail.com',
    '$2a$10$OU/AvssIPsqQkC.UAXITJeDn9V5Wrj3/gfaLZwaDTP5MxyXD7Z3YO'
);
SELECT * FROM users;
SELECT id, email, LENGTH(password) AS len, password
FROM users
WHERE email = 'abcd@gmail.com';



TRUNCATE TABLE users;
USE skyline_auth;

INSERT INTO users (email, password)
VALUES (
    'abcd@gmail.com',
    '$2a$10$OU/AvssIPsqQkC.UAXITJeDn9V5Wrj3/gfaLZwaDTP5MxyXD7Z3YO'
)
ON DUPLICATE KEY UPDATE
    password = VALUES(password);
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

