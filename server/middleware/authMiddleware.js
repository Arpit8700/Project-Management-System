const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {

    console.log("Authorization Header:", req.headers.authorization);
    console.log("JWT_SECRET:", process.env.JWT_SECRET);

    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer ")
    ) {

        token = req.headers.authorization.split(" ")[1];

        console.log("Token:", token);

        try {

            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            console.log("Decoded:", decoded);

            req.user = decoded;

            next();

        } catch (error) {

            console.log("JWT ERROR:", error);

            return res.status(401).json({
                message: "Invalid Token",
                error: error.message
            });

        }

    } else {

        return res.status(401).json({
            message: "No Token Found"
        });

    }

};

module.exports = protect;