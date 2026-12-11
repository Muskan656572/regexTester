<!-- # Regex Tester

A web-based Regular Expression (Regex) Tester built with React and Vite. It helps users write, test, and understand regular expressions with real-time visual feedback.


## Screenshots

### Home Page
![Home Page] (screenshots/home.png)

### Regex Tester
![Regex Tester] (screenshots/regex-tester.png)


## Features

- **Regex Testing:** Test regular expression patterns against custom text.
- **Regex Flags:** Support for Global (`g`), Case Insensitive (`i`), Multiline (`m`), Dot All (`s`), and Unicode (`u`) flags.
- **Match Highlighting:** Visually highlight matching text.
- **Match Results:** Display matching results.
- **Error Handling:** Show errors for invalid regex patterns.
- **Copy Pattern:** Copy regex patterns easily.
- **Clear Function:** Clear the tester inputs and results.
- **Examples:** Explore predefined regex examples.
- **Tips:** Learn useful regex tips.
- **Responsive Design:** Works across desktop, tablet, and mobile devices.

## Technologies Used

- React
- JavaScript
- CSS
- React Router
- Vite
- Lucide React

## Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project folder

```bash
cd regexTester
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL shown in your terminal.

## Production Build

To create a production build, run:

```bash
npm run build
```

The production files will be generated inside the `dist` folder.

## Project Structure

```text
regexTester/
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Future Improvements

- More regex examples and learning resources.
- Additional match information.
- Further usability improvements.

## Author

Developed as a React project to practice frontend development and regular expressions. -->


# Regex Tester

A full-stack **Regular Expression (Regex) Tester** built with React, Vite, Node.js, Express, and MongoDB. It allows users to write, test, and understand regular expressions with real-time visual feedback. Users can also create an account, save regex patterns, and manage their saved patterns securely.

## Live Demo

**[Visit Regex Tester](https://regex-tester-frontend.onrender.com)**

## Screenshots

### Home Page
![Home Page](screenshots/home.png)

### Regex Tester
![Regex Tester](screenshots/regex-tester.png)

## Features

### Regex Testing
- Test regular expression patterns against custom text.
- Support for Global (`g`), Case Insensitive (`i`), Multiline (`m`), Dot All (`s`), and Unicode (`u`) flags.
- Highlight matching text visually.
- Display matching results.
- Handle invalid regex patterns with error messages.
- Copy regex patterns and clear tester inputs.

### Learning Resources
- Explore predefined regex examples.
- Learn useful regex tips.
- Navigate directly from examples to the Regex Tester.

### User Authentication
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Forgot password and reset password through email.
- Protected pages for authenticated users.
- Logout and account deletion.

### Saved Patterns
- Save regex patterns to your account.
- View all saved patterns.
- Edit and delete saved patterns.
- Use saved patterns directly in the Regex Tester.

### Backend and Security
- REST API built with Node.js and Express.
- MongoDB database integration using Mongoose.
- Input validation and centralized error handling.
- Authentication middleware for protected routes.
- Rate limiting for authentication endpoints.
- CORS configuration.

### Responsive Design
- Responsive layout for desktop, tablet, and mobile devices.

## Technologies Used

### Frontend
- React
- JavaScript
- CSS
- React Router
- Vite
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- Nodemailer
- express-rate-limit
- CORS

### Deployment
- Render (Frontend and Backend)
- MongoDB Atlas (Database)

## Getting Started

Follow these steps to run the project locally.

### Prerequisites
- Node.js and npm installed.
- A MongoDB Atlas account or a local MongoDB database.
- Git installed.

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project folder

```bash
cd regexTester
```

### 3. Install frontend dependencies

```bash
npm install
```

### 4. Configure frontend environment variables

Create a `.env` file in the project root:

```env
VITE_API_URL=http://localhost:5000
```

### 5. Start the frontend

```bash
npm run dev
```

The frontend development server will start at the local URL shown in your terminal.

### 6. Configure the backend

Navigate to the backend folder:

```bash
cd backend
```

Install backend dependencies:

```bash
npm install
```

Create a `.env` file inside the `backend` folder:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_email_address
EMAIL_APP_PASSWORD=your_email_app_password
FRONTEND_URL=http://localhost:5173
```

Replace the placeholder values with your own configuration. Never commit your `.env` files or expose your credentials.

### 7. Start the backend

From the `backend` folder, run:

```bash
npm run dev
```

The backend server will run on port `5000` by default.

Make sure both frontend and backend development servers are running.

## Production Build

To create a production build of the frontend, run:

```bash
npm run build
```

The production files will be generated inside the `dist` folder.

## Project Structure

```text
regexTester/
├── public/
├── screenshots/
├── src/
│   ├── components/
│   ├── pages/
│   ├── App.jsx
│   └── main.jsx
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── index.html
├── package.json
└── README.md
```

## Future Improvements

- Add more regex examples and learning resources.
- Provide additional match information.
- Add automated frontend and backend tests.
- Continue improving usability and accessibility.

## Author

Developed as a full-stack web development project to practice React, Node.js, Express, MongoDB, authentication, REST APIs, and regular expressions.
