# LeatherCo — Full-Stack Leather Products Website

A full-stack leather products showcase and inquiry-management application built with Node.js, Express, EJS, and MongoDB. The project includes public-facing product and contact pages alongside an administrator area for managing products and customer inquiries.

## Overview

LeatherCo combines server-rendered pages with database-backed content management. Express handles routing and sessions, EJS renders the views, and Mongoose provides MongoDB data models. Multer is included for handling product image uploads, while Nodemailer is included for email-related functionality.

## Features

### Public website
- Home and product presentation pages.
- Product catalogue views.
- Contact/inquiry form interface.
- Shared EJS header, footer, flash-message, and product-card partials.
- Custom front-end styling and scripts.

### Administration
- Admin login and session-based access control.
- Dashboard view.
- Product management views and product form.
- Inquiry management view.
- Product image upload configuration.

### Backend
- Express application and route modules.
- MongoDB models for products, inquiries, and admin users.
- Session and flash-message support.
- Password hashing dependency.
- Optional email functionality through Nodemailer.

## Technology

- Node.js
- Express 4
- EJS
- MongoDB with Mongoose
- express-session
- bcryptjs
- Multer
- connect-flash
- dotenv
- Nodemailer

## Project architecture

```text
Ecommerce-Leather-Full-Stack/
├── server.js             # Express application entry point
├── seed.js               # Database seeding script
├── package.json          # Dependencies and scripts
├── models/               # Product, inquiry, and admin models
├── routes/               # Public and admin route handlers
├── middleware/           # Authentication middleware
├── config/               # Upload configuration
├── views/                # EJS page templates
│   ├── partials/         # Shared page components
│   └── admin/            # Admin interface templates
└── public/               # CSS, JavaScript, and public assets
```

## Prerequisites

- Node.js 18 or later
- npm
- MongoDB locally or a MongoDB Atlas connection

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/abdullahweb79/Ecommerce-Leather-Full-Stack.git
   cd Ecommerce-Leather-Full-Stack
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a local `.env` file using the variables required by the application. Do not commit the real file:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://127.0.0.1:27017/leatherco
   SESSION_SECRET=replace_with_a_long_random_secret
   ```
4. Start MongoDB.
5. Start the application:
   ```bash
   npm start
   ```
6. Open the configured local port in your browser.

For development with automatic restart:
```bash
npm run dev
```

## Available scripts

| Command | Purpose |
|---|---|
| `npm start` | Starts the Express server |
| `npm run dev` | Starts the server with Nodemon |
| `npm run seed` | Runs the database seeding script |

Review `seed.js` before running it against any database containing real data.

## Environment configuration

The application uses environment-based configuration. Confirm the exact variable names in the current server/configuration code before deployment. Typical settings include the server port, MongoDB connection string, and session secret.

Never commit database credentials, email passwords, session secrets, or administrator credentials.

## Live demo and deployment

**Status:** No verified public demo URL is currently recorded.

This project requires a Node.js hosting provider and a reachable MongoDB database. Static hosting such as GitHub Pages cannot run the Express server.

Before publishing:
- Configure production environment variables.
- Use a managed MongoDB database with restricted credentials.
- Set a strong session secret.
- Configure secure cookies and HTTPS.
- Review admin account creation and seeding behavior.
- Configure persistent storage or a suitable object-storage service for uploaded product images.
- Verify public pages, admin authentication, product CRUD, inquiry handling, and email behavior.

## Testing checklist

- Confirm the server connects to MongoDB.
- Verify public pages render.
- Test product listing and product detail behavior.
- Test admin login and protected routes.
- Test product create/update/delete workflows.
- Test image upload and image persistence.
- Test inquiry submission and admin visibility.
- Verify email behavior if configured.

No automated test command is declared in the current package scripts.

## Security considerations

- Keep `.env` out of Git.
- Use strong, unique production secrets.
- Do not expose seeded/default administrator credentials.
- Validate and restrict uploaded file types and sizes.
- Review session cookie settings for production.
- Restrict database network access and credentials.
- Ensure uploaded files are stored persistently when deployed.

## Future improvements

Potential improvements include automated route/model tests, stronger upload validation, production logging, centralized error handling, and object storage for product media.

## Author

**Muhammad Abdullah** — [GitHub](https://github.com/abdullahweb79)

## Repository

[View Ecommerce-Leather-Full-Stack on GitHub](https://github.com/abdullahweb79/Ecommerce-Leather-Full-Stack)
