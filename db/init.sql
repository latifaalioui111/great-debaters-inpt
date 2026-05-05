-- =============================================
-- Great Debaters INPT - Database Initialization
-- =============================================

CREATE DATABASE IF NOT EXISTS great_debaters;
USE great_debaters;

CREATE TABLE IF NOT EXISTS members (
    id INT AUTO_INCREMENT PRIMARY KEY,
    fullName VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
