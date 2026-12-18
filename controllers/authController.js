
const db = require('../config/database');
const bcrypt = require('bcrypt');


// SHFAQ FAQEN LOGIN.
const showLogin = (req, res) => {

    if (req.session?.user) {
        return res.redirect('/dashboard');
    }

    res.render('auth/login');
};


// SHFAQ FAQEN REGISTER.
const showRegister = (req, res) => {

    if (req.session?.user) {
        return res.redirect('/dashboard');
    }

    res.render('auth/register');
};


// REGJISTRIMI I KLIENTIT.
const registerUser = async (req, res) => {

    const {
        username,
        first_name,
        last_name,
        email,
        phone,
        driver_license,
        address,
        password
    } = req.body;

    if (
        !username ||
        !first_name ||
        !last_name ||
        !email ||
        !phone ||
        !driver_license ||
        !address ||
        !password
    ) {
        return res.status(400).send(
            'Ju lutem plotësoni të gjitha fushat.'
        );
    }

    if (
        password.length < 8 ||
        Buffer.byteLength(password, 'utf8') > 72
    ) {
        return res.status(400).send(
            'Password duhet të ketë 8-72 karaktere.'
        );
    }

    const normalizedEmail = email.trim().toLowerCase();

    let connection;

    try {

        connection = await db.getConnection();

        await connection.beginTransaction();

        // KONTROLLO EMAIL-IN.
        const [existingUser] = await connection.query(
            'SELECT id FROM users WHERE email = ?',
            [normalizedEmail]
        );

        if (existingUser.length > 0) {

            await connection.rollback();

            return res.status(400).send(
                'Ky email ekziston tashmë.'
            );
        }

        // KONTROLLO PATENTËN.
        const [existingLicense] = await connection.query(
            'SELECT id FROM customers WHERE driver_license = ?',
            [driver_license.trim()]
        );

        if (existingLicense.length > 0) {

            await connection.rollback();

            return res.status(400).send(
                'Kjo patentë shoferi ekziston tashmë.'
            );
        }

        // HASH PASSWORD.
        const hashedPassword = await bcrypt.hash(
            password,
            10
        );

        // KRIJO CUSTOMER.
        const [customerResult] = await connection.query(
            `INSERT INTO customers
            (
                first_name,
                last_name,
                email,
                phone,
                driver_license,
                address
            )
            VALUES (?, ?, ?, ?, ?, ?)`,
            [
                first_name.trim(),
                last_name.trim(),
                normalizedEmail,
                phone.trim(),
                driver_license.trim(),
                address.trim()
            ]
        );

        const customerId = customerResult.insertId;

        // KRIJO USER.
        await connection.query(
            `INSERT INTO users
            (
                username,
                email,
                password,
                role,
                customer_id
            )
            VALUES (?, ?, ?, ?, ?)`,
            [
                username.trim(),
                normalizedEmail,
                hashedPassword,
                'customer',
                customerId
            ]
        );

        await connection.commit();

        res.redirect('/login');

    } catch (error) {

        if (connection) {
            await connection.rollback();
        }

        console.error(
            'Gabim gjatë regjistrimit:',
            error
        );

        res.status(500).send(
            'Ndodhi një gabim gjatë regjistrimit.'
        );

    } finally {

        if (connection) {
            connection.release();
        }
    }
};


// LOGIN.
const loginUser = async (req, res) => {

    try {

        const { email, password, role } = req.body;

        if (!email || !password || !role) {
            return res.status(400).send(
                'Ju lutem plotësoni të gjitha fushat.'
            );
        }

        const allowedRoles = [
            'admin',
            'employee',
            'customer'
        ];

        if (!allowedRoles.includes(role)) {
            return res.status(400).send(
                'Roli i zgjedhur nuk është valid.'
            );
        }

        // GJEJ USER NË DATABAZË.
        const [users] = await db.query(
            'SELECT * FROM users WHERE email = ?',
            [email.trim().toLowerCase()]
        );

        if (users.length === 0) {
            return res.status(401).send(
                'Email ose password gabim.'
            );
        }

        const user = users[0];

        // KONTROLLO PASSWORD.
        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return res.status(401).send(
                'Email ose password gabim.'
            );
        }

        // KONTROLLO ROLE.
        if (user.role !== role) {
            return res.status(403).send(
                'Roli i zgjedhur nuk përputhet me llogarinë tuaj.'
            );
        }

        // KONTROLLO CUSTOMER ID.
        if (
            user.role === 'customer' &&
            !user.customer_id
        ) {
            return res.status(403).send(
                'Llogaria nuk ka profil të lidhur me klientin.'
            );
        }

        // KRIJO SESSION TË RI.
        req.session.regenerate((error) => {

            if (error) {
                console.error(error);

                return res.status(500).send(
                    'Gabim gjatë krijimit të session.'
                );
            }

            req.session.user = {
                id: user.id,
                username: user.username,
                email: user.email,
                role: user.role,
                customer_id: user.customer_id || null
            };

            // RUAJ SESSION.
            req.session.save((error) => {

                if (error) {
                    console.error(error);

                    return res.status(500).send(
                        'Gabim gjatë ruajtjes së session.'
                    );
                }

                // REDIRECT NË DASHBOARD.
                res.redirect('/dashboard');

            });

        });

    } catch (error) {

        console.error(
            'Gabim gjatë login:',
            error
        );

        res.status(500).send(
            'Ndodhi një gabim gjatë hyrjes.'
        );
    }
};


// LOGOUT.
const logoutUser = (req, res) => {

    req.session.destroy((error) => {

        if (error) {
            return res.status(500).send(
                'Nuk mund të dilni nga llogaria.'
            );
        }

        // KTHEHU NË HOME PAGE.
        res.redirect('/');
    });
};


// EKSPORTIMI.
module.exports = {
    showLogin,
    showRegister,
    registerUser,
    loginUser,
    logoutUser
};
