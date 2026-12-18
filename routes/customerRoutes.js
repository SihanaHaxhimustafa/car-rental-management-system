
 // Importojmë Express.
const express = require('express');

// Krijojmë router-in e Express.
const router = express.Router();

// Importojmë customerController.
const customerController =
    require('../controllers/customerController');

// Importojmë middleware për kontrollin e roleve.
const {
    requireAuth,
    requireAdmin,
    requireEmployee
} = require('../middleware/authMiddleware');


// READ
// Shfaq të gjithë klientët.
// Lejohet për Admin dhe Employee.

router.get(
    '/',
    requireAuth,
    requireEmployee,
    customerController.getCustomers
);


// CREATE
// Shfaq formularin për shtimin e klientit.
// Lejohet për Admin dhe Employee.

router.get(
    '/create',
    requireAuth,
    requireEmployee,
    customerController.showCreateForm
);


// CREATE
// Regjistron klientin e ri.
// Lejohet për Admin dhe Employee.

router.post(
    '/',
    requireAuth,
    requireEmployee,
    customerController.createCustomer
);


// UPDATE
// Shfaq formularin për editimin e klientit.
// Lejohet vetëm për Admin.

router.get(
    '/edit/:id',
    requireAuth,
    requireAdmin,
    customerController.showEditForm
);


// UPDATE
// Përditëson të dhënat e klientit.
// Lejohet vetëm për Admin.

router.post(
    '/update/:id',
    requireAuth,
    requireAdmin,
    customerController.updateCustomer
);


// DELETE
// Fshin klientin.
// Lejohet vetëm për Admin.

router.post(
    '/delete/:id',
    requireAuth,
    requireAdmin,
    customerController.deleteCustomer
);


// Eksportojmë router-in.
module.exports = router;

// Ky Router menaxhon CRUD-in e klientëve
// sipas privilegjeve të përdoruesve.
