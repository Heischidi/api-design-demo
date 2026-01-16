const AppError = require('../utils/AppError');

const validate = (schema) => (req, res, next) => {
    try {
        schema.parse({
            body: req.body,
            query: req.query,
            params: req.params
        });
        next();
    } catch (err) {
        // Check if it's a ZodError
        if (err.name === 'ZodError' || err.errors || err.issues) {
            const issues = err.issues || err.errors;
            const errorMessage = issues ? issues.map((e) => e.message).join(', ') : err.message;
            return next(new AppError(`Validation Error: ${errorMessage}`, 400));
        }
        next(err);
    }
};

module.exports = validate;
