const express = require("express");
const router = express.Router();
const {
  home,
  register,
  login,
  user,
} = require("../controller/auth-controller");
const validate = require("../middleware/validate-middleware");
const { signupSchema, loginSchema } = require("../validators/auth-validators");
const authMiddleware = require("../middleware/auth-middleware");

router.route("/").get(home);

router.route("/register").post(validate(signupSchema), register);
router.route("/login").post(validate(loginSchema), login);
router.route("/user").get(authMiddleware, user);

module.exports = router;
