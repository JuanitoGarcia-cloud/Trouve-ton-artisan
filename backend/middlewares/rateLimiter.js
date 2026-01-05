const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
    windowMs: 120 * 60 * 1000, // 120 min
    max: 500, // max 500 requêtes
    message: "Trop de requêtes, réessayez plus tard."
});

module.exports = limiter;

