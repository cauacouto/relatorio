# Vehicle Report Project

This project is designed to collect and store vehicle report information, including details about the driver, license plate, company, entry time, and exit time. The application consists of a front-end form for data entry and a back-end server for processing and storing the data in a database.

## Project Structure

```
vehicle-report
├── src
│   ├── index.html          # HTML structure for the vehicle report form
│   ├── css
│   │   └── styles.css      # Styles for the HTML elements
│   └── js
│       └── main.js         # Client-side logic for form handling
├── server
│   ├── app.js              # Entry point for the server application
│   ├── routes
│   │   └── reports.js      # Routes for handling vehicle report submissions
│   ├── controllers
│   │   └── reportsController.js # Logic for creating and retrieving reports
│   ├── models
│   │   └── reportModel.js   # Defines the Report model for the database
│   └── db
│       └── schema.sql      # SQL schema for the database
├── .env                     # Environment variables for configuration
├── .gitignore               # Files and directories to ignore by Git
├── package.json             # npm configuration file
└── README.md                # Documentation for the project
```

## Setup Instructions

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd vehicle-report
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Set up the database:**
   - Create a database and run the SQL commands in `server/db/schema.sql` to set up the necessary tables.

4. **Configure environment variables:**
   - Create a `.env` file in the root directory and add your database connection string and any other necessary environment variables.

5. **Run the server:**
   ```
   node server/app.js
   ```

6. **Access the application:**
   - Open your web browser and navigate to `http://localhost:3000` (or the port specified in your server configuration).

## Usage Guidelines

- Fill out the vehicle report form with the required information.
- Submit the form to save the report to the database.
- The server will handle the submission and respond accordingly.

## Contributing

Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.