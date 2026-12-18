
const rentalModel = require('../models/rentalModel');


// READ - Shfaq të gjitha rentalet për Admin dhe Employee.
const getRentals = async (req, res) => {
    try {
        const rentals = await rentalModel.getAllRentals();

        res.render('rentals/index', {
            rentals: rentals,
            user: req.session.user
        });

    } catch (error) {
        console.error('Error getting rentals:', error);
        res.status(500).send('Error loading rentals');
    }
};


// READ - Shfaq rezervimet e Customer.
const getMyRentals = async (req, res) => {
    try {

        // Marrim customer_id nga session.
        const customerId = req.session.user.customer_id;

        if (!customerId) {
            return res.status(403).send(
                'Customer profile not found.'
            );
        }

        // Marrim vetëm rezervimet e klientit aktual.
        const rentals =
            await rentalModel.getRentalsByCustomerId(customerId);

        // Shfaqim rezervimet e klientit.
        res.render('rentals/my-rentals', {
            rentals: rentals,
            user: req.session.user
        });

    } catch (error) {
        console.error('Error getting customer rentals:', error);
        res.status(500).send('Error loading your rentals');
    }
};


// CREATE - Shfaq formularin për Admin dhe Employee.
const showCreateForm = async (req, res) => {
    try {
        const cars = await rentalModel.getCars();
        const customers = await rentalModel.getCustomers();

        res.render('rentals/create', {
            cars: cars,
            customers: customers,
            user: req.session.user
        });

    } catch (error) {
        console.error('Error loading rental form:', error);
        res.status(500).send('Error loading rental form');
    }
};


// CREATE - Krijon rental të ri për Admin dhe Employee.
const createRental = async (req, res) => {
    try {
        const {
            car_id,
            customer_id,
            start_date,
            end_date,
            total_price,
            status
        } = req.body;

        // Kontrollojmë fushat e detyrueshme.
        if (
            !car_id ||
            !customer_id ||
            !start_date ||
            !end_date ||
            !total_price
        ) {
            return res.status(400).send(
                'Please complete all required fields.'
            );
        }

        // Kontrollojmë vlefshmërinë e datave.
        if (new Date(end_date) < new Date(start_date)) {
            return res.status(400).send(
                'End date cannot be before start date.'
            );
        }

        await rentalModel.createRental({
            car_id,
            customer_id,
            start_date,
            end_date,
            total_price,
            status: status || 'Active'
        });

        res.redirect('/rentals');

    } catch (error) {
        console.error('Error creating rental:', error);
        res.status(500).send('Error creating rental');
    }
};


// CUSTOMER - Anulon vetëm rezervimin e vet.
const cancelMyRental = async (req, res) => {
    try {

        // Marrim ID e klientit nga session.
        const customerId = req.session.user.customer_id;

        const rentalId = req.params.id;

        if (!customerId) {
            return res.status(403).send(
                'Customer profile not found.'
            );
        }

        // Anulojmë vetëm rezervimin që i përket klientit.
        const affectedRows =
            await rentalModel.cancelCustomerRental(
                rentalId,
                customerId
            );

        if (affectedRows === 0) {
            return res.status(404).send(
                'Rental not found or cannot be cancelled.'
            );
        }

        res.redirect('/rentals/my-rentals');

    } catch (error) {
        console.error('Error cancelling rental:', error);
        res.status(500).send('Error cancelling rental');
    }
};


// UPDATE - Shfaq formularin e editimit.
const showEditForm = async (req, res) => {
    try {
        const rental =
            await rentalModel.getRentalById(req.params.id);

        if (!rental) {
            return res.status(404).send('Rental not found');
        }

        const cars = await rentalModel.getCars();
        const customers = await rentalModel.getCustomers();

        res.render('rentals/edit', {
            rental: rental,
            cars: cars,
            customers: customers,
            user: req.session.user
        });

    } catch (error) {
        console.error('Error loading rental:', error);
        res.status(500).send('Error loading rental');
    }
};


// UPDATE - Përditëson rentalin.
const updateRental = async (req, res) => {
    try {
        const {
            car_id,
            customer_id,
            start_date,
            end_date,
            total_price,
            status
        } = req.body;

        await rentalModel.updateRental(
            req.params.id,
            {
                car_id,
                customer_id,
                start_date,
                end_date,
                total_price,
                status
            }
        );

        res.redirect('/rentals');

    } catch (error) {
        console.error('Error updating rental:', error);
        res.status(500).send('Error updating rental');
    }
};


// DELETE - Fshin rentalin.
const deleteRental = async (req, res) => {
    try {
        await rentalModel.deleteRental(req.params.id);

        res.redirect('/rentals');

    } catch (error) {
        console.error('Error deleting rental:', error);
        res.status(500).send('Error deleting rental');
    }
};


// Eksportojmë funksionet.
module.exports = {
    getRentals,
    getMyRentals,
    showCreateForm,
    createRental,
    cancelMyRental,
    showEditForm,
    updateRental,
    deleteRental
};
