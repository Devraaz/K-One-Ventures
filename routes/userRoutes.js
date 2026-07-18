const express = require("express");

const router = express.Router();

const userController = require("../controllers/userControllers");

router.get("/", userController.getUsers);
router.post("/", userController.createUsers);

module.exports = router;
