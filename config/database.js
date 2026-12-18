// Importon mysql2 me mbështetje për Promise.
// Kjo na lejon të përdorim "async/await" kur bëjmë queries në databazë.
const mysql = require('mysql2/promise');

// Lexon variablat që ruhen në file-in ".env".
// Këto variabla përdoren për të ruajtur të dhënat e databazës.
require('dotenv').config();

// Krijon një connection pool për lidhjen me MySQL.
// Pool-i mundëson që aplikacioni të përdorë dhe menaxhojë
// disa lidhje me databazën.
const db = mysql.createPool({

    // Merr emrin e host-it nga file-i ".env".
    host: process.env.DB_HOST,

    // Merr username-in e databazës nga ".env".
    user: process.env.DB_USER,

    // Merr password-in e databazës nga ".env".
    password: process.env.DB_PASSWORD,

    // Merr emrin e databazës nga ".env".
    database: process.env.DB_NAME,

    // Merr portin e databazës nga ".env".
    // Nëse DB_PORT nuk ekziston, përdor portin 3306.
    port: process.env.DB_PORT || 3306
});

// E eksporton connection pool "db".
// Kjo na mundëson që file-t e tjera të projektit,
// si models ose app.js, ta përdorin këtë lidhje me databazën.
module.exports = db;

//Ky file është përgjegjës për lidhjen e aplikacionit me MySQL. 