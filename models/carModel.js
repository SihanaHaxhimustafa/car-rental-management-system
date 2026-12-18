// Importojmë lidhjen me databazën.
const db = require('../config/database');

// Merr të gjitha veturat
// Funksioni merr të gjitha veturat nga tabela cars.
const getAllCars = async () => {
    // Ekzekutojmë query-n SELECT për të marrë të gjitha të dhënat.
    const [rows] = await db.query('SELECT * FROM cars');
    // Kthejmë listën e veturave.
    return rows;
};

// Merr një veturë sipas ID-së
// Funksioni merr një veturë specifike duke përdorur ID-në.
const getCarById = async (id) => {
    // Ekzekutojmë query-n për të gjetur veturën me ID-në e dhënë.
    const [rows] = await db.query(
        // Kërkojmë veturën nga tabela cars sipas ID-së.
        'SELECT * FROM cars WHERE id = ?',
        // Dërgojmë ID-në si vlerë për query-n.
        [id]
    );

    // Kthejmë veturën e parë nga rezultatet.
    return rows[0];
};

// Shto veturë të re
// Funksioni shton një veturë të re në databazë.
const createCar = async (car) => {
    // Marrim të dhënat e veturës nga objekti car.
    const {
        brand,
        model,
        year,
        color,
        license_plate,
        price_per_day,
        status,
        image
    } = car;

    // Ekzekutojmë query-n INSERT për të shtuar veturën.
    const [result] = await db.query(
        // Përcaktojmë kolonat ku do të ruhen të dhënat.
        `INSERT INTO cars
        (brand, model, year, color, license_plate, price_per_day, status, image)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        // Dërgojmë vlerat për kolonat përkatëse.
        [
            brand,
            model,
            year,
            color,
            license_plate,
            price_per_day,
            status,
            image
        ]
    );

    // Kthejmë ID-në e veturës së sapo krijuar.
    return result.insertId;
};

// Përditëso veturë
// Funksioni përditëson të dhënat e një veture ekzistuese. -------------------4 
const updateCar = async (id, car) => {
    // Marrim të dhënat e veturës nga objekti car.
    const {
        brand,
        model,
        year,
        color,
        license_plate,
        price_per_day,
        status,
        image
    } = car;

    // Ekzekutojmë query-n UPDATE për përditësimin e veturës.
    await db.query(
        // Përditësojmë kolonat e veturës sipas ID-së.
        `UPDATE cars SET
        brand = ?,
        model = ?,
        year = ?,
        color = ?,
        license_plate = ?,
        price_per_day = ?,
        status = ?,
        image = ?
        WHERE id = ?`,
        // Dërgojmë vlerat e reja dhe ID-në e veturës.
        [
            brand,
            model,
            year,
            color,
            license_plate,
            price_per_day,
            status,
            image,
            id
        ]
    );
};

// Fshi veturë
// Funksioni fshin një veturë nga databaza.
const deleteCar = async (id) => {
    // Ekzekutojmë query-n DELETE për veturën me ID-në e dhënë.
    await db.query(
        // Fshijmë veturën nga tabela cars sipas ID-së.
        'DELETE FROM cars WHERE id = ?',
        // Dërgojmë ID-në si vlerë për query-n.
        [id]
    );
};

// Eksportojmë të gjitha funksionet që të përdoren në controller.
module.exports = {
    // Eksportojmë funksionin për marrjen e të gjitha veturave.
    getAllCars,
    // Eksportojmë funksionin për marrjen e një veture sipas ID-së.
    getCarById,
    // Eksportojmë funksionin për shtimin e veturës.
    createCar,
    // Eksportojmë funksionin për përditësimin e veturës.
    updateCar,
    // Eksportojmë funksionin për fshirjen e veturës.
    deleteCar
};
// Ky Model menaxhon CRUD-in e veturave dhe komunikon me databazën.
