// Importojmë customerModel nga folderi models për të komunikuar me databazën.
const customerModel = require('../models/customerModel');

// Krijojmë funksionin asinkron për të shfaqur të gjithë klientët.
const getCustomers = async (req, res) => {
    // Fillojmë bllokun try për të kapur gabimet.
    try {

        // Marrim të gjithë klientët nga databaza përmes customerModel.
        const customers =
            await customerModel.getAllCustomers();

        // Shfaqim faqen customers/index dhe i dërgojmë klientët.
        res.render('customers/index', {
            // Dërgojmë listën e klientëve te view me emrin customers.
            customers: customers
        });

    // Nëse ndodh ndonjë gabim gjatë marrjes së klientëve.
    } catch (error) {

        // Shfaqim gabimin në console.
        console.error('Error getting customers:', error);

        // Kthejmë statusin HTTP 500 dhe mesazhin e gabimit.
        res.status(500).send(
            'Error loading customers'
        );
    }
};

// Krijojmë funksionin për të shfaqur formularin e krijimit të klientit.
const showCreateForm = (req, res) => {

    // Shfaqim faqen customers/create.
    res.render('customers/create');

};

// Krijojmë funksionin asinkron për krijimin e një klienti të ri.
const createCustomer = async (req, res) => {

    // Fillojmë bllokun try për të kapur gabimet.
    try {

        // Krijojmë objektin customer me të dhënat që vijnë nga formulari.
        const customer = {
            // Marrim emrin e klientit nga formulari.
            first_name: req.body.first_name,
            // Marrim mbiemrin e klientit nga formulari.
            last_name: req.body.last_name,
            // Marrim email-in e klientit nga formulari.
            email: req.body.email,
            // Marrim numrin e telefonit nga formulari.
            phone: req.body.phone,
            // Marrim numrin e patentës nga formulari.
            driver_license: req.body.driver_license,
            // Marrim adresën e klientit nga formulari.
            address: req.body.address
        };


        // Dërgojmë objektin customer te modeli për ta ruajtur në databazë.
        await customerModel.createCustomer(
            customer
        );


        // Pas krijimit me sukses, ridrejtojmë përdoruesin te lista e klientëve.
        res.redirect('/customers');

    // Nëse ndodh ndonjë gabim gjatë krijimit të klientit.
    } catch (error) {

        // Shfaqim gabimin në console.
        console.error(
            'Error creating customer:',
            error
        );

        // Kthejmë statusin HTTP 500 dhe mesazhin e gabimit.
        res.status(500).send(
            'Error creating customer'
        );
    }
};

// Krijojmë funksionin asinkron për të shfaqur formularin e editimit.
const showEditForm = async (req, res) => {

    // Fillojmë bllokun try për të kapur gabimet.
    try {

        // Marrim klientin nga databaza duke përdorur ID-në.
        const customer =
            await customerModel.getCustomerById(
                req.params.id
            );


        // Kontrollojmë nëse klienti nuk ekziston.
        if (!customer) {

            // Nëse klienti nuk gjendet, kthejmë statusin 404.
            return res.status(404).send(
                'Customer not found'
            );
        }


        // Shfaqim faqen customers/edit dhe i dërgojmë të dhënat e klientit.
        res.render('customers/edit', {
            // Dërgojmë klientin te view me emrin customer.
            customer: customer
        });

    // Nëse ndodh ndonjë gabim gjatë ngarkimit të klientit.
    } catch (error) {

        // Shfaqim gabimin në console.
        console.error(
            'Error loading customer:',
            error
        );

        // Kthejmë statusin HTTP 500 dhe mesazhin e gabimit.
        res.status(500).send(
            'Error loading customer'
        );
    }
};

// Krijojmë funksionin asinkron për përditësimin e klientit.
const updateCustomer = async (req, res) => {

    // Fillojmë bllokun try për të kapur gabimet.
    try {

        // Marrim klientin ekzistues nga databaza duke përdorur ID-në.
        const customer =
            await customerModel.getCustomerById(
                req.params.id
            );


        // Kontrollojmë nëse klienti nuk ekziston.
        if (!customer) {

            // Nëse klienti nuk gjendet, kthejmë statusin 404.
            return res.status(404).send(
                'Customer not found'
            );
        }


        // Krijojmë objektin me të dhënat e reja të klientit.
        const updatedCustomer = {
            // Marrim emrin e ri nga formulari.
            first_name: req.body.first_name,
            // Marrim mbiemrin e ri nga formulari.
            last_name: req.body.last_name,
            // Marrim email-in e ri nga formulari.
            email: req.body.email,
            // Marrim numrin e ri të telefonit nga formulari.
            phone: req.body.phone,
            // Marrim numrin e ri të patentës nga formulari.
            driver_license: req.body.driver_license,
            // Marrim adresën e re nga formulari.
            address: req.body.address
        };


        // Thërrasim funksionin updateCustomer nga modeli.
        await customerModel.updateCustomer(
            // Dërgojmë ID-në e klientit që duhet përditësuar.
            req.params.id,
            // Dërgojmë të dhënat e reja të klientit.
            updatedCustomer
        );


        // Pas përditësimit me sukses, ridrejtojmë përdoruesin te lista e klientëve.
        res.redirect('/customers');

    // Nëse ndodh ndonjë gabim gjatë përditësimit.
    } catch (error) {

        // Shfaqim gabimin në console.
        console.error(
            'Error updating customer:',
            error
        );

        // Kthejmë statusin HTTP 500 dhe mesazhin e gabimit.
        res.status(500).send(
            'Error updating customer'
        );
    }
};

// Krijojmë funksionin asinkron për fshirjen e klientit.
const deleteCustomer = async (req, res) => {

    // Fillojmë bllokun try për të kapur gabimet.
    try {

        // Fshijmë klientin nga databaza duke përdorur ID-në.
        await customerModel.deleteCustomer(
            req.params.id
        );


        // Pas fshirjes me sukses, ridrejtojmë përdoruesin te lista e klientëve.
        res.redirect('/customers');

    // Nëse ndodh ndonjë gabim gjatë fshirjes.
    } catch (error) {

        // Shfaqim gabimin në console.
        console.error(
            'Error deleting customer:',
            error
        );

        // Kthejmë statusin HTTP 500 dhe mesazhin e gabimit.
        res.status(500).send(
            'Error deleting customer'
        );
    }
};

// Eksportojmë të gjitha funksionet që të mund të përdoren në routes.
module.exports = {
    // Eksportojmë funksionin për shfaqjen e klientëve.
    getCustomers,
    // Eksportojmë funksionin për shfaqjen e formularit të krijimit.
    showCreateForm,
    // Eksportojmë funksionin për krijimin e klientit.
    createCustomer,
    // Eksportojmë funksionin për shfaqjen e formularit të editimit.
    showEditForm,
    // Eksportojmë funksionin për përditësimin e klientit.
    updateCustomer,
    // Eksportojmë funksionin për fshirjen e klientit.
    deleteCustomer
};

// Ky Controller menaxhon CRUD-in e klientëve përmes customerModel.
