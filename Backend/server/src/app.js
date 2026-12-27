
const express = require("express");
const morgan = require("morgan");
const createError = require("http-errors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const app = express();

// ==================================
// 1. Security Middleware
// ==================================

app.use(helmet());

// ==================================
// 2. Logger Middleware
// ==================================

app.use(morgan("dev"));

// ==================================
// 3. Rate Limiting
// ==================================

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many requests. Please try again later."
    }
});

app.use(limiter);

// ==================================
// 4. Body Parser Middleware
// ==================================

app.use(express.json({ limit: "10kb" }));

app.use(express.urlencoded({
    extended: true,
    limit: "10kb"
}));

// ==================================
// 5. Routes
// ==================================

app.get("/test", (req, res) => {
    res.status(200).json({
        message: "This is a test message for API"
    });
});

// Custom Middleware

const isLoggedIn = (req, res, next) => {

    const login = true;

    if (login) {

        req.user = {
            id: 101
        };

        next();

    } else {

        return res.status(401).json({
            message: "You are not logged in"
        });

    }
};

// User API

app.get("/api/user", isLoggedIn, (req, res) => {

    console.log(req.user.id);

    res.status(200).json({
        message: "This is user API",
        userId: req.user.id
    });

});

// Products API

app.get("/products", (req, res) => {

    res.status(200).json({
        message: "Welcome to the products page"
    });

});

// Home API

app.get("/", (req, res) => {

    res.status(200).json({
        message: "Welcome to the server"
    });

});

// ==================================
// 6. Client Error Handling (404)
// ==================================

app.use((req, res, next) => {

    next(createError(404, "Route not found"));

});

// ==================================
// 7. Server Error Handling
// ==================================

app.use((err, req, res, next) => {

    return res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal Server Error"
    });

});

module.exports = app;
