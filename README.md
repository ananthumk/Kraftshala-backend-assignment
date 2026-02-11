# Kraftshala Backend

A Node.js/Express backend application for managing users and meetings with authentication and rate limiting.

## Features

- **User Management**: Create users, login with JWT authentication
- **Meeting Management**: Create, read, update, and delete meetings
- **Authentication**: JWT-based authentication with protected routes
- **Rate Limiting**: Request rate limiting for login and API endpoints
- **Database**: PostgreSQL with Sequelize ORM
- **Error Handling**: Centralized error handling middleware

## Project Structure

```
src/
├── config/
│   └── database.js          # Sequelize database configuration
├── middlewares/
│   ├── auth.js              # JWT authentication middleware
│   ├── errorHandler.js      # Centralized error handler
│   └── rateLimit.js         # Rate limiting middleware
├── modules/
│   ├── user/
│   │   ├── dto/             # Data validation
│   │   ├── interface/       # Controllers
│   │   ├── model/           # Sequelize models
│   │   ├── routes/          # Express routes
│   │   ├── service/         # Business logic
│   │   └── index.js
│   └── meeting/
│       ├── dto/
│       ├── interface/
│       ├── model/
│       ├── routes/
│       ├── service/
│       └── index.js
├── utils/
│   └── date.utils.js        # Utility functions
├── app.js                   # Express app setup
└── server.js                # Server entry point
```

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL database
- npm or yarn

## Installation

1. Clone the repository and navigate to the backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the root directory with the following variables:

```env
PORT=3000
DB_URL=postgresql://username:password@localhost:5432/database_name
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
```

## Running the Application

### Development Mode

Start the development server with hot reload using nodemon:

```bash
npm run dev
```

The server will run at `http://localhost:3000`

### Production Mode

```bash
node src/server.js
```

## API Endpoints

### User Routes (`/api/user/`)

- `POST /` - Create a new user
- `POST /login` - User login (returns JWT token)
- `GET /:id` - Get user by ID (requires authentication)

### Meeting Routes (`/api/meeting/`)

- `POST /` - Create a new meeting (requires authentication)
- `GET /` - Get all meetings (requires authentication)
- `GET /:id` - Get meeting by ID (requires authentication)
- `PUT /:id` - Update a meeting (requires authentication)
- `DELETE /:id` - Delete a meeting (requires authentication)

## Authentication

Protected routes require a valid JWT token in the `Authorization` header:

```
Authorization: Bearer <token>
```

## Rate Limiting

- **Login endpoint**: Limited to 5 requests per 15 minutes
- **API endpoints**: Limited to 100 requests per 15 minutes

## Technologies Used

- **Express.js** - Web framework
- **Sequelize** - ORM for PostgreSQL
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-rate-limit** - Rate limiting
- **dotenv** - Environment variables

## Error Handling

All errors are handled by the centralized error handler middleware. Errors are returned in the following format:

```json
{
  "message": "Error message"
}
```

## Development Scripts

- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests (not yet implemented)

## License

ISC

## Author

Kraftshala Team
