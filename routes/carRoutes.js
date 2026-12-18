
// Importojmë Express.
const express = require('express');

// Krijojmë router-in e Express.
const router = express.Router();

// Importojmë Multer për ngarkimin e fotografive.
const multer = require('multer');

// Importojmë carController.
const carController = require('../controllers/carController');

// Importojmë middleware për kontrollin e roleve.
const {
    requireAuth,
    requireAdmin
} = require('../middleware/authMiddleware');


// KONFIGURIMI I MULTER

// Përcaktojmë mënyrën se si ruhen fotografitë.
const storage = multer.diskStorage({

    // Folderi ku ruhen fotografitë.
    destination: (req, file, cb) => {

        cb(null, 'public/uploads/');

    },

    // Emri unik i fotografisë.
    filename: (req, file, cb) => {

        const uniqueName =
            Date.now() + '-' + file.originalname;

        cb(null, uniqueName);

    }

});

// Krijojmë konfigurimin e Multer.
const upload = multer({
    storage: storage
});


// READ
// Shfaq të gjitha veturat.
// Lejohet për Admin, Employee dhe Customer.

router.get(
    '/',
    requireAuth,
    carController.getCars
);


// CREATE
// Shfaq formularin për shtimin e veturës.
// Lejohet vetëm për Admin.

router.get(
    '/create',
    requireAuth,
    requireAdmin,
    carController.showCreateForm
);


// CREATE
// Shton veturën dhe fotografinë.
// Lejohet vetëm për Admin.

router.post(
    '/',
    requireAuth,
    requireAdmin,
    upload.single('image'),
    carController.createCar
);


// UPDATE
// Shfaq formularin për editimin e veturës.
// Lejohet vetëm për Admin.

router.get(
    '/edit/:id',
    requireAuth,
    requireAdmin,
    carController.showEditForm
);


// UPDATE
// Përditëson të dhënat e veturës.
// Lejohet vetëm për Admin.

router.post(
    '/update/:id',
    requireAuth,
    requireAdmin,
    upload.single('image'),
    carController.updateCar
);


// DELETE
// Fshin veturën.
// Lejohet vetëm për Admin.

router.post(
    '/delete/:id',
    requireAuth,
    requireAdmin,
    carController.deleteCar
);


// EKSPORTIMI I ROUTER-IT

module.exports = router;

// Ky Router menaxhon CRUD-in e veturave
// dhe ngarkimin e fotografive sipas roleve.
