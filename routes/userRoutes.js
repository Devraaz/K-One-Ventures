const express = require("express");

const router = express.Router();

const userController = require("../controllers/userControllers");
const authController = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/", userController.getUsers);
router.post("/createUser", authController.createUsers);
router.post("/login", authController.loginUser);
router.post("/logout", authController.logout);
router.post("/refresh-token", authController.refreshToken);
router.patch("/change-password", authMiddleware, userController.changePassword);

router.get("/getprofile", authMiddleware, userController.getProfile);
router.patch("/updateprofile", authMiddleware, userController.updateProfile);

module.exports = router;
