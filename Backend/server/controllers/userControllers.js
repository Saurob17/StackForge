const getUsers = (req, res) => {

    console.log(req.user.id);

    res.status(200).json({
        message: "This is user API",
        userId: req.user.id
    });

};

module.exports = { getUsers };