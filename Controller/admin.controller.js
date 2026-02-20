
// //import all service here
// const adminService = require("../Service/admin.service");

// // exports.login = (req, res)=>{
// //     const data = req.body;

// //     console.log(req.body);
    
// //        adminService.login(data, (err, isValid)=>{
// //            if(err){
// //                res.json({message:"error"});
// //            }
// //            if(isValid){
// //                res.json({message:"User login successfull...."});
// //            }else{
// //                res.status(401).json({message:"login failed..."});
// //            }
// //        })
// // }
// exports.login = (req, res) => {
//      console.log("🔥 LOGIN API HIT");
//     console.log("🔥 BODY 👉", req.body);
//     adminService.login(req.body, (err, result) => {
//         if (err) {
//             return res.status(500).json(err);
//         }

//         if (result.success) {
//             res.status(200).json({
//                 message: "Login successful",
//                 token: result.token
//             });
//         } else {
//             res.status(401).json({
//                 message: result.message
//             });
//         }
//     });
// };

// exports.registerAdmin = (req, res)=>{
//     console.log(req.body);
//     const admin = req.body;
//     console.log(admin)

//     adminService.registerAdmin(admin, (err, result)=>{
//         if(err){
//             res.send("error....")
//         }else{
//             res.send("Admin Created Successflly....");
//         }
//     })
// }

// exports.addProduct = (req, res)=>{
//     const product = req.body;
//     console.log(product);

//     adminService.addProduct(product, (err, result)=>{
//         if(err){
//             res.json({message:"DB error..."});
//         }
//         else{
//             res.json({message:"product added....."});
//         }
//     })

// }

// exports.getProducts = (req, res)=>{
//     console.log("request came....");

//     adminService.getProducts((err, result)=>{
//         if(err){
//             res.json({message:"Products not available...."});
//         }else{
//             console.log(result);
//             res.json({result});
//         }
//     })

// }

// exports.deleteProduct = (req, res)=>{
//     const product = req.body;
//     adminService.deleteProduct(product, (err, result)=>{
//         if(err){
//             res.send("error....")
//         }else{
//             res.status(200).send("Product deleted....");
//         }
//     })
// }


const adminService = require("../Service/admin.service");
const jwt = require("jsonwebtoken");
const db = require("../database.config");

exports.login = (req, res) => {
   

    adminService.login(req.body, (err, result) => {
        const user = req.body;

        if (err) {
            return res.status(500).json(err);
        }

        if (result.success) {

        const token = jwt.sign(
                { 
                    email:user.email, 
                },
                 process.env.JWT_SECRET,
                { expiresIn: "1h" }
            );

            return res.status(200).json({
                message: "Login successful",
                token
            });
        } else {
            return res.status(401).json({
                message: result.message
            });
        }
    });
};

exports.registerAdmin = (req, res) => {
    adminService.registerAdmin(req.body, (err) => {
        if (err) return res.status(500).send("Error");
        res.send("Admin Created Successfully");
    });
};


exports.addProduct = (req, res) => {
    adminService.addProduct(req.body, (err) => {
        if (err) return res.status(500).json({ message: "DB error" });
        res.json({ message: "Product added" });
    });
};

exports.getProducts = (req, res) => {
    adminService.getProducts((err, result) => {
        if (err) return res.status(500).json({ message: "Error" });
        res.json(result);
    });
};

exports.deleteProduct = (req, res) => {
    adminService.deleteProduct(req.body, (err) => {
        if (err) return res.status(500).send("Error");
        res.send("Product deleted");
    });
};
