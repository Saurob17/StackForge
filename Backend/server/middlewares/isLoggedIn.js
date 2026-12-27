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

module.exports = isLoggedIn;

