const express = require("express");
const router = express.Router();
const {
  getAllUsers,
  getAllContact,
  DeleteUser,
  EditUsers,
  UpdateUserSData,
  deleteContacts
} = require("../controller/admin-controller");
const authMiddleware = require("../middleware/auth-middleware");
const adminMiddleware = require("../middleware/admin-middleware");

router.route("/users").get(authMiddleware, adminMiddleware, getAllUsers);
router.route(`/users/:id`).get(authMiddleware, adminMiddleware, EditUsers);
router.route("/users/update/:id").patch(authMiddleware, adminMiddleware, UpdateUserSData)
router
  .route("/users/delete/:id")
  .delete(authMiddleware, adminMiddleware, DeleteUser);

router.route("/contact").get(authMiddleware, adminMiddleware, getAllContact);

router.route("/contacts/delete/:id").delete(authMiddleware, adminMiddleware, deleteContacts)

module.exports = router;
