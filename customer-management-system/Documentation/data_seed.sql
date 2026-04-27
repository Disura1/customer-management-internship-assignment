-- Insert Countries
INSERT INTO countries (name) VALUES ('Sri Lanka'), ('India'), ('USA');

-- Insert Cities
INSERT INTO cities (name, country_id) VALUES 
('Colombo', 1), ('Kandy', 1), ('Galle', 1),
('Mumbai', 2), ('Delhi', 2),
('New York', 3), ('Los Angeles', 3);