const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth.middleware")

const userController = require("../Controller/user.controller");


router.post("/register", userController.registerUser);
router.post("/login", userController.loginUser);

router.post("/add-product", authMiddleware, userController.addProduct);
router.delete("/delete-product/:id", authMiddleware, userController.deleteProduct);

router.get("/users",userController.getAll);

router.post("/add/cart", authMiddleware, userController.addToCart);
router.get("/profile",authMiddleware,userController.profile);
router.get("/cart",authMiddleware, userController.getCart);


module.exports=router;



