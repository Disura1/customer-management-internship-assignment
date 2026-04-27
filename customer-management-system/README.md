# Customer Management System

A full-stack application built for bulk customer processing and management.

## Tech Stack

- **Backend**: Java 8, Spring Boot, Maven, J Unit
- **Frontend**: React JS, Axios
- **Database**: MariaDB

## Key Features

- **Bulk Operations**: Create and update customers via Excel upload.
- **High Performance**: Optimized batch processing for files with up to 1,000,000 records.
- **Complexity Support**: Handles multiple addresses, multiple mobile numbers, and family relationships.
- **Master Data**: Cities and Countries are managed via background master tables.

## Setup Instructions

1. **Database**: Run the scripts in `database_schema.sql` and `data_seed.sql` in your MariaDB instance.
2. **Backend**:
   - Navigate to `/customer-management`.
   - Run `mvn clean install` then `mvn spring-boot:run`.
   - Ensure `application.properties` has the correct DB credentials and `hibernate.jdbc.batch_size=100`.
3. **Frontend**:
   - Navigate to the react folder.
   - Run `npm install` and `npm start`.

## Performance Considerations

To handle 1,000,000 records without memory overflow:

- The system uses JDBC batching.
- The EntityManager is cleared every 500 records to free JVM memory.
- Minimal DB calls are ensured by batch-saving customers.
