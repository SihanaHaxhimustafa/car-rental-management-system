
const db = require('../config/database');


// Merr të gjitha rentalet dhe të dhënat e veturave dhe klientëve.
const getAllRentals = async () => {

    const [rows] = await db.query(`
        SELECT
            rentals.*,
            cars.brand,
            cars.model,
            cars.license_plate,
            customers.first_name,
            customers.last_name,
            customers.email
        FROM rentals
        JOIN cars
            ON rentals.car_id = cars.id
        JOIN customers
            ON rentals.customer_id = customers.id
        ORDER BY rentals.id DESC
    `);

    return rows;
};


// Merr një rental sipas ID-së.
const getRentalById = async (id) => {

    const [rows] = await db.query(
        'SELECT * FROM rentals WHERE id = ?',
        [id]
    );

    return rows[0];
};


// Merr rezervimet e një klienti specifik.
const getRentalsByCustomerId = async (customerId) => {

    const [rows] = await db.query(`
        SELECT
            rentals.*,
            cars.brand,
            cars.model,
            cars.license_plate
        FROM rentals
        JOIN cars
            ON rentals.car_id = cars.id
        WHERE rentals.customer_id = ?
        ORDER BY rentals.id DESC
    `, [customerId]);

    return rows;
};


// Anulon vetëm rezervimin që i përket klientit.
const cancelCustomerRental = async (rentalId, customerId) => {

    const [result] = await db.query(
        `
        UPDATE rentals
        SET status = 'Cancelled'
        WHERE id = ?
        AND customer_id = ?
        AND status = 'Active'
        `,
        [rentalId, customerId]
    );

    return result.affectedRows;
};


// Merr veturat e disponueshme.
const getCars = async () => {

    const [rows] = await db.query(`
        SELECT
            id,
            brand,
            model,
            price_per_day,
            status
        FROM cars
        WHERE status = 'Available'
        ORDER BY brand, model
    `);

    return rows;
};


// Merr të gjithë klientët.
const getCustomers = async () => {

    const [rows] = await db.query(`
        SELECT
            id,
            first_name,
            last_name,
            email
        FROM customers
        ORDER BY first_name, last_name
    `);

    return rows;
};


// Krijon një rental të ri.
const createRental = async (rental) => {

    const {
        car_id,
        customer_id,
        start_date,
        end_date,
        total_price,
        status
    } = rental;

    const [result] = await db.query(
        `
        INSERT INTO rentals (
            car_id,
            customer_id,
            start_date,
            end_date,
            total_price,
            status
        )
        VALUES (?, ?, ?, ?, ?, ?)
        `,
        [
            car_id,
            customer_id,
            start_date,
            end_date,
            total_price,
            status
        ]
    );

    return result.insertId;
};


// Përditëson një rental ekzistues.
const updateRental = async (id, rental) => {

    const {
        car_id,
        customer_id,
        start_date,
        end_date,
        total_price,
        status
    } = rental;

    await db.query(
        `
        UPDATE rentals
        SET
            car_id = ?,
            customer_id = ?,
            start_date = ?,
            end_date = ?,
            total_price = ?,
            status = ?
        WHERE id = ?
        `,
        [
            car_id,
            customer_id,
            start_date,
            end_date,
            total_price,
            status,
            id
        ]
    );
};


// Fshin një rental sipas ID-së.
const deleteRental = async (id) => {

    await db.query(
        'DELETE FROM rentals WHERE id = ?',
        [id]
    );
};


// Eksporton funksionet për përdorim në Controller.
module.exports = {
    getAllRentals,
    getRentalById,
    getRentalsByCustomerId,
    cancelCustomerRental,
    getCars,
    getCustomers,
    createRental,
    updateRental,
};
