const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");



const userService = require("../Service/user.service");

exports.registerUser = (req, res)=>{
    console.log(req.body);
    const user = req.body;
    console.log(user)

    userService.registerUser(user, (err, result)=>{
        if(err){
            res.json({message:"error...",err});
        }else{
            res.status(200).json({message:"registration successfull...."});
        }
    })
}

exports.loginUser= (req, res)=>{
    const data = req.body;

    console.log(data);
    
    
    userService.loginUser(data, (err, isValid)=>{
        const user = data;
        if(err){
            res.json({message:"error"});
        }
        
        if(isValid){
             const token = jwt.sign(
                            { 
                              email:user.email, 
                              id:user.id
                            },
                             process.env.JWT_SECRET,
                            { expiresIn: "1h" });
            res.json({message:"User login successfull....",token});

        }else{
            res.status(401).json({message:"login failed..."});
        }
    })
}

exports.addProduct= (req, res)=>{
    const data = req.body;

    userService.addProduct(data, (err, result)=>{
        if(err){
            res.send("err");
        }
        else{
            res.status(200).send("Product added to cart...");
        }
    })
}

exports.deleteProduct = (req, res)=>{
    const id = req.params.id;

    userService.deleteProduct(id, (err, result)=>{
        if(err){
            res.send("error...");
        }
        else{
            res.status(200).json({message:"Product deleted from cart...."});
        }
    })
}

exports.getAll = (req, res) => {

    userService.getAll((err, result) => {
        if (err) {
            res.status(500).json({ message: "failed..." });
        } else {
            res.json(result);
        }
    });

};


exports.addToCart = (req, res)=>{

    
    userService.addToCart(req, (err, result)=>{

        console.log(req.body);
        console.log(req.user);

        if(err){
            res.json({message:"DB ERROR....", err});
        }
        else{
            res.status(200).json({message:"product added to cart....", result });
        }
    })
}


exports.profile = (req, res)=>{

    userService.profile(req, (err, result)=>{
        if(err){
            res.json({message: "error..",err})
        }
        else{
            res.json({result});
        }
    })
}

exports.getCart = (req, res)=>{
    userService.getCart( req, (err,result)=>{
        if(err){
            res.json({message:"error...",err});
        }
        else{
            console.log("user cart items.....");
            console.log(result);
            res.json({message:"user cart....",result});
        }
    })
}