// const validateName = (req, res, next) => {
// };
// module.exports = { validateName };
const validateName = (req, res, next) => {
    const { name } = req.query;
    if (!name || name.trim() === "") {
        return res.status(400).json({
            error: "Name query parameter is required and must be a non-empty string."
        });
    }
    next();
};
module.exports = { validateName };