const router = require('express').Router();
const {
    createUserAuth,
    loginUser,
    verifyUserEmail,
    updateUserAuth
} = require('../controllers/userAuthController');
const verifyCaptcha = require("../middleware/verifyCaptcha");
const verifyTokenAuth = require('../middleware/verifyTokenAuth');
<<<<<<< HEAD
router.post("/create",verifyCaptcha,createUserAuth);
=======
router.post("/create",createUserAuth);
>>>>>>> e30c8ce6f73e60e8d2d8cf0c4703ca13874f7866
router.post("/login", loginUser);
router.get("/verify-email/:verificationToken", verifyUserEmail)
router.post('/update',verifyTokenAuth,updateUserAuth)
module.exports = router;