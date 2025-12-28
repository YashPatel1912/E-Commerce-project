const User = require("../model/user-model");
const Contact = require("../model/contact-model");

//get All users Data
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select({ password: 0 });

    if (!users || users.length === 0) {
      return res.status(404).json({ message: "No users found" });
    }
    return res.status(200).json(users);
  } catch (error) {
    next(error);
  }
};

//*  Delete user data
const DeleteUser = async (req, res) => {
  try {
    const id = req.params.id;
    await User.deleteOne({ _id: id });
    return res.status(200).json({ message: "User Deleted SuccessFully" });
  } catch (error) {
    next(error);
  }
};

//*  Edit users data
const EditUsers = async (req, res) => {
  try {
    const id = req.params.id;
    const data = await User.findOne({ _id: id }, { password: 0 });
    return res.status(200).json(data);
  } catch (error) {
    next(error);
  }
};

//* Update users Data
const UpdateUserSData = async (req, res) => {
  try {
    const id = req.params.id;
    const UpdateUserSData = req.body;
    const UpdatedData = await updateOne({ _id: id }, { $set: UpdateUserSData });
    return res.status(200).json(UpdatedData);
  } catch (error) {
    next(error);
  }
};

//getAll Contact Data
const getAllContact = async (req, res) => {
  try {
    const contact = await Contact.find();

    if (!contact || contact.length === 0) {
      return res.status(404).json({ message: "No contacts Found" });
    }
    return res.status(200).json(contact);
  } catch (error) {
    next(error);
  }
};

//Delete contact Data
const deleteContacts = async (req, res) => {
  try {
    const id = req.params.id;
    await Contact.deleteOne({ _id: id });
    res.status(200).json({ message: "Contact Deleted Successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllUsers,
  getAllContact,
  DeleteUser,
  EditUsers,
  UpdateUserSData,
  deleteContacts,
};
