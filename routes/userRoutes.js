const express = require("express");

const router = express.Router();

const userController = require("../controllers/userControllers");
const authController = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const rateLimiter = require("../middleware/rateLimitter");

router.post("/createUser", rateLimiter, authController.createUsers);
router.post("/login", rateLimiter, authController.loginUser);
router.post("/logout", authController.logout);
router.post("/refresh-token", authController.refreshToken);
router.patch("/change-password", authMiddleware, userController.changePassword);

router.get("/getprofile", authMiddleware, userController.getProfile);
router.patch("/updateprofile", authMiddleware, userController.updateProfile);

router.get(
  "/users",
  authMiddleware,
  roleMiddleware("ADMIN"),
  userController.getAllUsers,
);
router.patch(
  "/users/:id/role",
  authMiddleware,
  roleMiddleware("ADMIN"),
  userController.updateUserRole,
);
router.delete(
  "/users/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  userController.deleteUser,
);

module.exports = router;
