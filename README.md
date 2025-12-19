# MERN Stack Application

A full-stack web application built with MongoDB, Express, React, and Node.js.

## Project Structure

```
lynkit/
├── backend/
│   ├── server.js          # Express server
│   ├── package.json       # Backend dependencies
│   └── .env              # Environment variables
├── frontend/
│   ├── public/
│   │   └── index.html     # HTML template
│   ├── src/
│   │   ├── App.js         # Main React component
│   │   ├── index.js       # React entry point
│   │   ├── App.css        # App styles
│   │   └── index.css      # Global styles
│   └── package.json       # Frontend dependencies
├── .gitignore            # Git ignore file
└── README.md             # This file
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (installed locally or MongoDB Atlas account)
- npm or yarn

## Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd lynkit
```

### 2. Install Backend Dependencies
```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

### 4. Environment Setup

Create a `.env` file in the `backend` directory with the following:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mernapp
```

If using MongoDB Atlas, replace the `MONGODB_URI` with your Atlas connection string.

## Running the Application

### Option 1: Run Both Servers Separately

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

### Option 2: Using Concurrently (Optional)

Install concurrently in the root directory:
```bash
npm install concurrently --save-dev
```

Add to root package.json scripts:
```json
{
  "scripts": {
    "start": "concurrently \"npm run server\" \"npm run client\"",
    "server": "cd backend && npm run dev",
    "client": "cd frontend && npm start"
  }
}
```

Then run:
```bash
npm start
```

## Accessing the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- API Test Endpoint: http://localhost:5000/api/test

## Features

- ✅ React frontend with modern hooks
- ✅ Express.js backend with REST API
- ✅ MongoDB database integration
- ✅ CORS enabled for cross-origin requests
- ✅ Environment variable configuration
- ✅ Development server with hot reload

## API Endpoints

- `GET /` - Welcome message
- `GET /api/test` - Test API endpoint

## Scripts

### Backend
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

### Frontend
- `npm start` - Start React development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

## Technologies Used

### Frontend
- React 18
- React DOM
- Axios for API calls
- Create React App

### Backend
- Node.js
- Express.js
- Mongoose (MongoDB ODM)
- CORS
- dotenv
- Nodemon (development)

### Database
- MongoDB

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Commit and push
5. Create a Pull Request

## License

This project is licensed under the ISC License.
