
// Kontrollon nëse përdoruesi është kyçur.
const requireAuth = (req, res, next) => {

    if (!req.session || !req.session.user) {
        return res.redirect('/login');
    }

    next();
};


// Kontrollon nëse përdoruesi është Admin.
const requireAdmin = (req, res, next) => {

    if (!req.session?.user) {
        return res.redirect('/login');
    }

    if (req.session.user.role !== 'admin') {
        return res.status(403).send(
            'Access denied! Admin only.'
        );
    }

    next();
};


// Kontrollon nëse përdoruesi është Admin ose Employee.
const requireEmployee = (req, res, next) => {

    if (!req.session?.user) {
        return res.redirect('/login');
    }

    if (!['admin', 'employee'].includes(
        req.session.user.role
    )) {
        return res.status(403).send(
            'Access denied! Admin or Employee only.'
        );
    }

    next();
};


// Kontrollon nëse përdoruesi është Customer.
const requireCustomer = (req, res, next) => {

    if (!req.session?.user) {
        return res.redirect('/login');
    }

    if (req.session.user.role !== 'customer') {
        return res.status(403).send(
            'Access denied! Customer only.'
        );
    }

    next();
};


// Eksportojmë middleware.
module.exports = {
    requireAuth,
    requireAdmin,
    requireEmployee,
    requireCustomer
};
