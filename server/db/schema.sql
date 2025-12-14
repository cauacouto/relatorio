CREATE TABLE vehicle_reports (
    id SERIAL PRIMARY KEY,
    driver VARCHAR(100) NOT NULL,
    license_plate VARCHAR(20) NOT NULL,
    company VARCHAR(100) NOT NULL,
    entry_time TIMESTAMP NOT NULL,
    exit_time TIMESTAMP NOT NULL
);