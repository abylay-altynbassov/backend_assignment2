function isText(value) {
    return typeof value === 'string' && value.trim() !== '';
}

function validateProfile(req, res, next) {
    const { name, email, professionalTitle, biography } = req.body ?? {};

    if (!isText(name) || !isText(email) ||
        !isText(professionalTitle) || !isText(biography)) {

        return res.status(400).json({
            error: 'All profile fields are required'
        });
    }

    const [user, domain, extra] = email.split('@');
    const [host, suffix] = (domain ?? '').split('.');

    if (!user || !host || !suffix ||
        extra !== undefined || email.includes(' ')) {

        return res.status(400).json({
            error: 'Invalid email'
        });
    }

    next();
}

function validateSkill(req, res, next) {
    const { name } = req.body ?? {};

    if (!isText(name)) {
        return res.status(400).json({
            error: 'Skill name is required'
        });
    }

    next();
}

module.exports = {
    validateProfile,
    validateSkill
};