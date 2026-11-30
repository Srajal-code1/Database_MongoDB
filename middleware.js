const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next) {
    const token = req.headers.token;

    let decoded;
    try {
        decoded = jwt.verify(token, "secret123123");
    } catch (err) {
        res.status(403).json({
            message: "Token Invalid or not found"
        })
        return
    }

    if(decoded.userId) {
        req.userId = parseInt(decoded.userId);
        next();
    }
    else {
        res.status(403).json({
            message: "Token Invalid or not found"
        })
    }
}

module.exports = {
    authMiddleware: authMiddleware
}