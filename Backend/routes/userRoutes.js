const express = require("express");
const { authMiddleware } = require("../middlewares/authMiddleware");
const { registerController, loginController, logoutController, forgotPasswordController, getAllPropertiesController, authController, bookingHandleController, getAllBookingsController } = require("../controllers/userController");


const router = express.Router();

router.post("/register", registerController);

router.post("/login", loginController);

router.post("/logout", logoutController);

router.post("/forgotpassword", forgotPasswordController);

router.get('/getAllProperties', getAllPropertiesController)

router.post("/getuserdata", authMiddleware, authController);

router.post("/bookinghandle/:propertyid", authMiddleware, bookingHandleController);

router.get('/getallbookings', authMiddleware, getAllBookingsController)

module.exports = router;