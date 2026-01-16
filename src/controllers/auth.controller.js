const authService = require('../services/auth.service');
const AppError = require('../utils/AppError');

const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // Service handles validation of creds
        const { user, token } = await authService.login(email, password);

        res.status(200).json({
            status: 'success',
            data: {
                user,
                token
            }
        });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    login
};
