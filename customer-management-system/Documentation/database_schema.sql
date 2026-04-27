-- 1. Create Database
CREATE DATABASE IF NOT EXISTS customer_db;
USE customer_db;

-- 2. Master Data: Countries 
CREATE TABLE countries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

-- 3. Master Data: Cities 
CREATE TABLE cities (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    country_id INT,
    FOREIGN KEY (country_id) REFERENCES countries(id)
);

-- 4. Main Customer Table 
CREATE TABLE customers (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,          
    dob DATE NOT NULL,                    
    nic VARCHAR(20) NOT NULL UNIQUE,    
    parent_customer_id BIGINT,            
    FOREIGN KEY (parent_customer_id) REFERENCES customers(id)
);

-- 5. Multiple Mobile Numbers 
CREATE TABLE customer_mobiles (
    customer_id BIGINT,
    mobile_number VARCHAR(15),
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
);

-- 6. Multiple Addresses 
CREATE TABLE customer_addresses (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    customer_id BIGINT,
    address_line_1 VARCHAR(255),           
    address_line_2 VARCHAR(255),        
    city_id INT,                         
    country_id INT,                      
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE,
    FOREIGN KEY (city_id) REFERENCES cities(id),
    FOREIGN KEY (country_id) REFERENCES countries(id)
);