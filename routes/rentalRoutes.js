
// Importojmë Express.
const express = require('express');

// Krijojmë router-in.
const router = express.Router();

// Importojmë rentalController.
const rentalController =
    require('../controllers/rentalController');

// Importojmë middleware.
const {
    requireAuth,
    requireAdmin,
    requireEmployee,
    requireCustomer
} = require('../middleware/authMiddleware');


// ADMIN DHE EMPLOYEE
// Shfaq të gjitha rentalet.

router.get(
    '/',
    requireAuth,
    requireEmployee,
    rentalController.getRentals
);


// ADMIN DHE EMPLOYEE
// Shfaq formularin për krijimin e rentalit.

router.get(
    '/create',
    requireAuth,
    requireEmployee,
    rentalController.showCreateForm
);


// ADMIN DHE EMPLOYEE
// Krijon rental të ri.

router.post(
    '/',
    requireAuth,
    requireEmployee,
    rentalController.createRental
);


// CUSTOMER
// Shfaq vetëm rezervimet e klientit të kyçur.

router.get(
    '/my-rentals',
    requireAuth,
    requireCustomer,
    rentalController.getMyRentals
);


// CUSTOMER
// Anulon vetëm rezervimin e vet.

router.post(
    '/my-rentals/cancel/:id',
    requireAuth,
    requireCustomer,
    rentalController.cancelMyRental
);


// ADMIN
// Shfaq formularin e editimit.

router.get(
    '/edit/:id',
    requireAuth,
    requireAdmin,
    rentalController.showEditForm
);


// ADMIN
// Përditëson rentalin.

router.post(
    '/edit/:id',
    requireAuth,
    requireAdmin,
    rentalController.updateRental
);


// ADMIN
// Fshin rentalin.

router.post(
    '/delete/:id',
    requireAuth,
    requireAdmin,
    rentalController.deleteRental
);


// Eksportojmë router-in.
module.exports = router;
