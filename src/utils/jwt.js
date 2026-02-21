const jwt = require("jsonwebtoken");

function signToken(user) {
    return jwt.sign(
        { userId: user._id, username: user.username, email: user.email },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );
}

module.exports = { signToken };