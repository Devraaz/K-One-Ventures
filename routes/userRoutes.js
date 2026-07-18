const express = require("express");

const router = express.Router();

const userController = require("../controllers/userControllers");
const authController = require("../controllers/authController");

router.get("/", userController.getUsers);
router.post("/createUser", authController.createUsers);
router.post("/login", authController.loginUser);

module.exports = router;
