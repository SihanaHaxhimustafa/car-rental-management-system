
// Importon Express.
const express = require('express');

// Importon path.
const path = require('path');

// Importon express-session.
const session = require('express-session');

// Importon variablat nga .env.
require('dotenv').config();

// Importon routes për autentifikim.
const authRoutes = require('./routes/authRoutes');

// Importon routes për veturat.
const carRoutes = require('./routes/carRoutes');

// Importon routes për klientët.
const customerRoutes = require('./routes/customerRoutes');

// Importon routes për rental-et.
const rentalRoutes = require('./routes/rentalRoutes');

// Importon middleware për autentikim.
const {
    requireAuth
} = require('./middleware/authMiddleware');

// Importon databazën.
const db = require('./config/database');

// Krijon aplikacionin Express.
const app = express();


// KONFIGURIMI I EJS.
app.set('view engine', 'ejs');

app.set(
    'views',
    path.join(__dirname, 'views')
);


// LEJON LEXIMIN E FORMULARËVE.
app.use(express.urlencoded({
    extended: true
}));

app.use(express.json());


// KONFIGURIMI I SESSION.
app.use(session({

    secret: process.env.SESSION_SECRET,

    resave: false,

    saveUninitialized: false,

    cookie: {
        httpOnly: true,
        secure: false,
        sameSite: 'lax',
        maxAge: 1000 * 60 * 60 * 2
    }

}));


// AKTIVIZON FOLDERIN PUBLIC.
app.use(express.static(
    path.join(__dirname, 'public')
));


// HOME PAGE.
app.get('/', (req, res) => {

    // Nëse përdoruesi është kyçur,
    // ridrejtohet në Dashboard.
    if (req.session?.user) {
        return res.redirect('/dashboard');
    }

    // Nëse nuk është kyçur,
    // shfaqet Home Page.
    res.render('home');

});


// ROUTES PËR AUTENTIFIKIM.
app.use('/', authRoutes);


// ROUTES PËR VETURAT.
app.use('/cars', carRoutes);


// ROUTES PËR KLIENTËT.
app.use('/customers', customerRoutes);


// ROUTES PËR RENTAL-ET.
app.use('/rentals', rentalRoutes);


// DASHBOARD.
app.get('/dashboard', requireAuth, async (req, res) => {

    try {

        // Marrim përdoruesin nga session.
        const user = req.session.user;

        // Variablat për statistikat.
        let totalCars = 0;
        let totalCustomers = 0;
        let totalRentals = 0;
        let totalRevenue = 0;
        let myRentals = 0;


        // STATISTIKAT PËR ADMIN DHE EMPLOYEE.
        if (
            user.role === 'admin' ||
            user.role === 'employee'
        ) {

            // Numri total i veturave.
            const [cars] = await db.query(
                'SELECT COUNT(*) AS total FROM cars'
            );

            // Numri total i klientëve.
            const [customers] = await db.query(
                'SELECT COUNT(*) AS total FROM customers'
            );

            // Numri total i rental-eve.
            const [rentals] = await db.query(
                'SELECT COUNT(*) AS total FROM rentals'
            );

            totalCars = cars[0].total;
            totalCustomers = customers[0].total;
            totalRentals = rentals[0].total;

        }


        // TË ARDHURAT VETËM PËR ADMIN.
        if (user.role === 'admin') {

            const [revenue] = await db.query(`
                SELECT COALESCE(SUM(total_price), 0) AS total
                FROM rentals
                WHERE status != 'Cancelled'
            `);

            totalRevenue = revenue[0].total;

        }


        // STATISTIKAT PËR CUSTOMER.
        if (
            user.role === 'customer' &&
            user.customer_id
        ) {

            const [rentals] = await db.query(
                `SELECT COUNT(*) AS total
                 FROM rentals
                 WHERE customer_id = ?`,
                [user.customer_id]
            );

            myRentals = rentals[0].total;

        }


        // SHFAQ DASHBOARD.
        res.render('dashboard', {

            totalCars,
            totalCustomers,
            totalRentals,
            totalRevenue,
            myRentals,
            user

        });

    } catch (error) {

        console.error(
            'Dashboard error:',
            error
        );

        res.status(500).send(
            'Error loading dashboard'
        );

    }

});


// TESTIMI I DATABAZËS.
app.get('/test-db', async (req, res) => {

    try {

        await db.query('SELECT 1');

        res.send(
            'Database Connected Successfully!'
        );

    } catch (error) {

        console.error(
            'Database error:',
            error
        );

        res.status(500).send(
            'Database connection failed'
        );

    }

});


// FAQET QË NUK EKZISTOJNË.
app.use((req, res) => {

    res.status(404).send(
        'Page not found'
    );

});


// PORTI.
const PORT = 3000;


// STARTON SERVERIN.
app.listen(PORT, () => {

    console.log(
        `Server running on http://localhost:${PORT}`
    );

});
