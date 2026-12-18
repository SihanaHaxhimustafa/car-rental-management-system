// Importojmë lidhjen me databazën.
const db = require('../config/database');

// Merr të gjithë klientët
// Funksioni merr të gjithë klientët nga databaza.
const getAllCustomers = async () => {
    // Ekzekutojmë query-n për të marrë të gjithë klientët dhe i renditim sipas ID-së në rend zbritës.
    const [rows] = await db.query(
        'SELECT * FROM customers ORDER BY id DESC'
    );

    // Kthejmë listën e klientëve.
    return rows;
};


// Merr një klient sipas ID-së
// Funksioni merr një klient specifik duke përdorur ID-në.
const getCustomerById = async (id) => {
    // Ekzekutojmë query-n për të gjetur klientin sipas ID-së.
    const [rows] = await db.query(
        'SELECT * FROM customers WHERE id = ?',
        [id]
    );

    // Kthejmë klientin e parë nga rezultatet.
    return rows[0];
};


// Shto klient të ri
// Funksioni shton një klient të ri në databazë.
const createCustomer = async (customer) => {

    // Marrim të dhënat e klientit nga objekti customer.
    const {
        first_name,
        last_name,
        email,
        phone,
        driver_license,
        address
    } = customer;

    // Ekzekutojmë query-n INSERT për të shtuar klientin.
    const [result] = await db.query(
        // Përcaktojmë kolonat ku do të ruhen të dhënat e klientit.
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
        // Dërgojmë vlerat për kolonat përkatëse.
        [
            first_name,
            last_name,
            email,
            phone,
            driver_license,
            address
        ]
    );

    // Kthejmë ID-në e klientit të sapo krijuar.
    return result.insertId;
};


// Përditëso klient
// Funksioni përditëson të dhënat e një klienti ekzistues.
const updateCustomer = async (id, customer) => {

    // Marrim të dhënat e klientit nga objekti customer.
    const {
        first_name,
        last_name,
        email,
        phone,
        driver_license,
        address
    } = customer;

    // Ekzekutojmë query-n UPDATE për të përditësuar klientin.
    await db.query(
        // Përditësojmë të dhënat e klientit sipas ID-së.
        `UPDATE customers SET
            first_name = ?,
            last_name = ?,
            email = ?,
            phone = ?,
            driver_license = ?,
            address = ?
        WHERE id = ?`,
        // Dërgojmë të dhënat e reja dhe ID-në e klientit.
        [
            first_name,
            last_name,
            email,
            phone,
            driver_license,
            address,
            id
        ]
    );
};


// Fshi klient
// Funksioni fshin një klient nga databaza.
const deleteCustomer = async (id) => {

    // Ekzekutojmë query-n DELETE për klientin sipas ID-së.
    await db.query(
        'DELETE FROM customers WHERE id = ?',
        [id]
    );
};


// Eksportojmë të gjitha funksionet që të përdoren në controller.
module.exports = {
    // Eksportojmë funksionin për marrjen e të gjithë klientëve.
    getAllCustomers,
    // Eksportojmë funksionin për marrjen e një klienti sipas ID-së.
    getCustomerById,
    // Eksportojmë funksionin për shtimin e klientit.
    createCustomer,
    // Eksportojmë funksionin për përditësimin e klientit.
    updateCustomer,
    // Eksportojmë funksionin për fshirjen e klientit.
    deleteCustomer
};
// Ky Model menaxhon CRUD-in e klientëve dhe komunikon me databazën.
