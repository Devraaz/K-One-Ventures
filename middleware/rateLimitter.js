const rateLimit = require("express-rate-limit");

const rateLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 15 minutes

  max: 5,

  message: {
    message: "Too many requests. Please try again later.",
  },

  standardHeaders: true,

  legacyHeaders: false,
});

module.exports = rateLimiter;
