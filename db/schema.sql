-- Library Management System: database schema
-- Run:  mysql -u root -p < db/schema.sql

CREATE DATABASE IF NOT EXISTS library_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE library_db;

CREATE TABLE IF NOT EXISTS library_users (
  id         BIGINT       AUTO_INCREMENT PRIMARY KEY,
  full_name  VARCHAR(100) NOT NULL,
  email      VARCHAR(150) NOT NULL UNIQUE,
  username   VARCHAR(50)  NOT NULL UNIQUE,
  password   VARCHAR(255) NOT NULL,          -- BCrypt hash, never plain text
  role       VARCHAR(20)  NOT NULL DEFAULT 'USER',
  created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS books (
  id       INT          AUTO_INCREMENT PRIMARY KEY,
  title    VARCHAR(150) NOT NULL,
  author   VARCHAR(100) NOT NULL,
  year     INT          NOT NULL,
  isbn     VARCHAR(20),
  borrowed BOOLEAN      NOT NULL DEFAULT FALSE
);