-- Initialize database
CREATE DATABASE IF NOT EXISTS magooltech CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Create user if not exists
CREATE USER IF NOT EXISTS 'magooltech'@'%' IDENTIFIED BY 'magooltech_password';
GRANT ALL PRIVILEGES ON magooltech.* TO 'magooltech'@'%';
FLUSH PRIVILEGES;

-- Use the database
USE magooltech;
