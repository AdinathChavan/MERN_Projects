const express = require("express");
const router = express.Router();

//controller import
const adminController = require("../Controller/admin.controller")
const authMiddleware = require("../middleware/auth.middleware");

router.post("/register",adminController.registerAdmin);

router.post("/add",authMiddleware, adminController.addProduct);
router.post("/delete",authMiddleware, adminController.deleteProduct);
router.get("/",adminController.getProducts);
router.post("/login",adminController.login);



module.exports=router;