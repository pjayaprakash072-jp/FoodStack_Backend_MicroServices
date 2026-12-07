const express = require('express')
const router = express.Router();
const upload = require('../middleware/upload')
const verifyToken = require('../middleware/verifyToken')
const authorizeRoles = require('../middleware/authorizeRoles')
<<<<<<< HEAD
const {createUser,updateUser, getOneUser} = require("../controllers/userController")
router.post("/create",upload.single("profileImg"),createUser)
=======
const {updateUser, getOneUser} = require("../controllers/userController")
>>>>>>> 330e5fb970e9ccd36e814d66034e9e03b2467d1d
router.get("/get",verifyToken,getOneUser);
router.put("/update",upload.single("profileImg"),verifyToken,authorizeRoles("user"),updateUser)
module.exports= router;