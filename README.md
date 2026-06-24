# User Analytics Application

A full-stack analytics platform that tracks user interactions on a webpage and visualizes user behavior through session analytics and heatmap visualization.

## Live Demo

### Frontend

https://user-analytics-app-pi.vercel.app/

### Backend API

https://user-analytics-app-bl7a.onrender.com

### GitHub Repository

https://github.com/Saifurrahman21/user_analytics_app

---

## Project Overview

This application tracks user activity on a webpage using a lightweight JavaScript tracking script. Events are sent to a backend service, stored in MongoDB, and displayed through an analytics dashboard.

The dashboard provides:

* Session tracking
* Event analytics
* Click heatmap visualization
* Page-wise user interaction analysis

---

## Features

### Event Tracking

* Track page views
* Track click events
* Automatic session identification
* Timestamp recording

### Session Analytics

* View all active sessions
* Event count per session
* Session-based event grouping

### Heatmap Visualization

* Visualize click positions
* Filter by page URL
* Display user interaction patterns

### Data Storage

* MongoDB integration
* Efficient event management
* REST API architecture

---

## Tech Stack

### Frontend

* React.js
* Vite
* Axios
* CSS

### Backend

* Node.js
* Express.js

### Database

* MongoDB Atlas
* Mongoose

### Deployment

* Vercel (Frontend)
* Render (Backend)

---

## Project Structure

```text
Analytics_App_Assignment
│
├── backend
│   ├── config
│   ├── controllers
│   ├── models
│   ├── routes
│   └── index.js
│
├── dashboard
│   ├── src
│   │   ├── context
│   │   ├── pages
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
│
└── tracker
    ├── demo.html
    └── tracker.js
```

---

## How It Works

### Session Tracking

A unique session ID is generated and stored in the browser using Local Storage.

Example:

```javascript
session_1712345678901_abcd1234
```

### Page View Tracking

Whenever a page is loaded, a `page_view` event is generated and sent to the backend.

### Click Tracking

Whenever a user clicks on the webpage, the application records:

* Session ID
* Page URL
* Timestamp
* X Coordinate
* Y Coordinate

### Heatmap Generation

Click coordinates are fetched from MongoDB and displayed visually on the dashboard as heatmap points.

---

## API Endpoints

### Add Event

```http
POST /api/event/add
```

### Get Sessions

```http
GET /api/event/sessions
```

### Get Heatmap Data

```http
GET /api/event/heatmap?pageUrl=<url>
```

---

## Local Setup

### Clone Repository

```bash
git clone https://github.com/Saifurrahman21/user_analytics_app.git
cd user_analytics_app
```

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
MONGO_URI=your_mongodb_connection_string
PORT=8000
```

Run backend:

```bash
npm start
```

### Dashboard Setup

```bash
cd dashboard
npm install
npm run dev
```

### Tracker Setup

Open:

```text
tracker/demo.html
```

using VS Code Live Server or any static server.

---

## Future Improvements

* Responsive heatmap scaling
* Real-time analytics updates
* Advanced heatmap visualization
* User journey tracking
* Export analytics reports
* Authentication and user management

---

## Author

**Saifurrahman Khan**

* GitHub: https://github.com/Saifurrahman21

---

## License

This project was developed for learning, portfolio, and technical assessment purposes.
