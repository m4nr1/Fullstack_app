const Contact = require('../Models/Contact');
const asyncHandler = require('express-async-handler');

const getContacts = asyncHandler(async(req, res) => {
    const contacts = await Contact.find();
    res.status(200).json(contacts);
});

const createContact = asyncHandler(async(req, res) => {
    //res.status(201).json({message: "Create new contact"});
    //try{
    const {name, email, phone, designation} = req.body;
    if(!name || !email || !phone || !designation){
        throw new Error("All fields are required");
    }

    const contact = await Contact.create({
        name,
        email,
        phone,
        designation
    });

    res.status(201).json({contact});
    //} catch(error){
    //    res.status(500).json({error:error.message});
    //}
});

const getContact = asyncHandler(async(req, res) => {
    const contact = await Contact.findById(req.params.id);

    if(!contact){
        res.status(404);
        throw new Error("Contact not found");
    }

    res.status(200).json({contact});
});

//update de actualizar y eliminar//

const updateContact = asyncHandler(async(req, res) => {
    const contact = await Contact.findById(req.params.id);

    if(!contact){
        res.status(404);
        throw new Error("Contact not found");
    }

    const updatedContact = await Contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.status(200).json({updatedContact});
});

const deleteContact = asyncHandler(async(req, res) => {
    const contact = await Contact.findById(req.params.id);

    if(!contact){
        res.status(404);
        throw new Error("Contact not found");
    }

    await Contact.findByIdAndDelete(req.params.id);

    res.status(200).json({
        message: "Contact deleted successfully"
    });
});

module.exports = {
    getContacts,
    createContact,
    getContact,
    updateContact,
    deleteContact
};