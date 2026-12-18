// Importojmë modelin carModel nga folderi models.
const carModel = require('../models/carModel');

// Krijojmë funksionin asinkron getCars për të shfaqur të gjitha veturat.
const getCars = async (req, res) => {
    // Fillojmë bllokun try për të kapur gabimet.
    try {
        // Marrim të gjitha veturat nga databaza përmes modelit.
        const cars = await carModel.getAllCars();

        // Shfaqim faqen cars/index dhe i dërgojmë listën e veturave.
        res.render('cars/index', {
            // Dërgojmë veturat te view me emrin cars.
            cars: cars
        });

    // Nëse ndodh ndonjë gabim gjatë marrjes së veturave.
    } catch (error) {
        // Shfaqim gabimin në console.
        console.error('Error getting cars:', error);
        // Kthejmë statusin HTTP 500 dhe mesazhin e gabimit.
        res.status(500).send('Error loading cars');
    }
};

// Krijojmë funksionin për të shfaqur formularin e krijimit të veturës.
const showCreateForm = (req, res) => {
    // Shfaqim faqen cars/create.
    res.render('cars/create');
};

// Krijojmë funksionin asinkron për shtimin e një veture të re.
const createCar = async (req, res) => {
    // Fillojmë bllokun try për të kapur gabimet.
    try {

        // Krijojmë objektin car me të dhënat që vijnë nga formulari.
        const car = {
            // Kopjojmë të gjitha të dhënat nga req.body në objektin car.
            ...req.body,

            // Nëse është zgjedhur foto,
            // ruajmë emrin e saj
            // Kontrollojmë nëse ekziston një file i ngarkuar.
            image: req.file
                // Nëse ekziston file, ruajmë emrin e file-it.
                ? req.file.filename
                // Nëse nuk ekziston file, vendosim null.
                : null
        };

        // Dërgojmë objektin car te modeli për ta ruajtur në databazë.
        await carModel.createCar(car);

        // Pas ruajtjes me sukses, ridrejtojmë përdoruesin te lista e veturave.
        res.redirect('/cars');

    // Nëse ndodh ndonjë gabim gjatë krijimit të veturës.
    } catch (error) {

        // Shfaqim gabimin në console.
        console.error('Error creating car:', error);

        // Kthejmë statusin HTTP 500 dhe mesazhin e gabimit.
        res.status(500).send('Error creating car');
    }
};

// Krijojmë funksionin asinkron për të shfaqur formularin e editimit.
const showEditForm = async (req, res) => {
    // Fillojmë bllokun try për të kapur gabimet.
    try {

        // Marrim veturën nga databaza duke përdorur ID-në nga URL.
        const car = await carModel.getCarById(req.params.id);

        // Kontrollojmë nëse vetura nuk ekziston.
        if (!car) {
            // Nëse vetura nuk gjendet, kthejmë statusin 404.
            return res.status(404).send('Car not found');
        }

        // Shfaqim faqen cars/edit dhe i dërgojmë të dhënat e veturës.
        res.render('cars/edit', {
            // Dërgojmë veturën te view me emrin car.
            car: car
        });

    // Nëse ndodh ndonjë gabim gjatë ngarkimit të formularit.
    } catch (error) {

        // Shfaqim gabimin në console.
        console.error('Error loading edit form:', error);

        // Kthejmë statusin HTTP 500 dhe mesazhin e gabimit.
        res.status(500).send('Error loading car');
    }
};


// Krijojmë funksionin asinkron për përditësimin e veturës. ---------------------- 3
const updateCar = async (req, res) => {
    // Fillojmë bllokun try për të kapur gabimet.
    try {

        // Marrim veturën ekzistuese
        // Marrim veturën ekzistuese nga databaza duke përdorur ID-në.
        const existingCar =
            // Thërrasim funksionin getCarById nga modeli.
            await carModel.getCarById(req.params.id);

        // Kontrollojmë nëse vetura ekzistuese nuk është gjetur.
        if (!existingCar) {
            // Nëse nuk ekziston, kthejmë statusin 404.
            return res.status(404).send('Car not found');
        }


        // Nëse përdoruesi zgjedh foto të re,
        // përdorim foton e re.
        //
        // Nëse nuk zgjedh foto,
        // mbajmë foton e vjetër.

        // Kontrollojmë nëse përdoruesi ka ngarkuar një foto të re.
        const image = req.file
            // Nëse ka foto të re, përdorim emrin e saj.
            ? req.file.filename
            // Nëse nuk ka foto të re, përdorim foton ekzistuese.
            : existingCar.image;


        // Krijojmë objektin car me të dhënat e reja.
        const car = {
            // Kopjojmë të gjitha të dhënat nga formulari.
            ...req.body,
            // Vendosim foton e re ose foton e vjetër.
            image: image
        };


        // Thërrasim funksionin updateCar nga modeli.
        await carModel.updateCar(
            // I dërgojmë ID-në e veturës që duhet përditësuar.
            req.params.id,
            // I dërgojmë të dhënat e reja të veturës.
            car
        );


        // Pas përditësimit me sukses, ridrejtojmë përdoruesin te lista e veturave.
        res.redirect('/cars');

    // Nëse ndodh ndonjë gabim gjatë përditësimit.
    } catch (error) {

        // Shfaqim gabimin në console.
        console.error('Error updating car:', error);

        // Kthejmë statusin HTTP 500 dhe mesazhin e gabimit.
        res.status(500).send('Error updating car');
    }
};

// Krijojmë funksionin asinkron për fshirjen e veturës.
const deleteCar = async (req, res) => {
    // Fillojmë bllokun try për të kapur gabimet.
    try {

        // Fshijmë veturën nga databaza duke përdorur ID-në.
        await carModel.deleteCar(req.params.id);

        // Pas fshirjes me sukses, ridrejtojmë përdoruesin te lista e veturave.
        res.redirect('/cars');

    // Nëse ndodh ndonjë gabim gjatë fshirjes.
    } catch (error) {

        // Shfaqim gabimin në console.
        console.error('Error deleting car:', error);

        // Kthejmë statusin HTTP 500 dhe mesazhin e gabimit.
        res.status(500).send('Error deleting car');
    }
};


// Eksportojmë funksionet në mënyrë që të mund të përdoren në file të tjera.
module.exports = {
    // Eksportojmë funksionin getCars.
    getCars,
    // Eksportojmë funksionin showCreateForm.
    showCreateForm,
    // Eksportojmë funksionin createCar.
    createCar,
    // Eksportojmë funksionin showEditForm.
    showEditForm,
    // Eksportojmë funksionin updateCar.
    updateCar,
    // Eksportojmë funksionin deleteCar.
    deleteCar
};
// Ky Controller menaxhon CRUD-in e veturave dhe komunikon me carModel
// për marrjen, shtimin, përditësimin dhe fshirjen e veturave, si dhe për menaxhimin e fotografive të tyre.
// Controlleri i merr kerkesat nga perdoruesi pastaj kjo shkon te Modeli si dhe pastaj vendoset se cka do te shfaqet ne view 
