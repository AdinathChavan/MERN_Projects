const adminRepo = require("../Repository/admin.repo");
const jwt = require("jsonwebtoken");

exports.registerAdmin = (admin, callback)=>{

    adminRepo.registerAdmin(admin, callback);

}

exports.addProduct = (product, callback)=>{
    adminRepo.addProduct(product, callback);
}

exports.deleteProduct = (product, callback)=>{
    adminRepo.deleteProduct(product, callback);
}

exports.getProducts =  (callback)=>{
    adminRepo.getProducts(callback);
}

// exports.login = (data, callback)=>{
//     adminRepo.login(data,(err, result)=>{
//                 if(err){
//                     callback(err, null);
//                 }
//                 if(result.length>0){
//                     callback(null, true);
//                 }
//                 else{
//                     callback(null, false)
//                 }
//             });
// }

exports.login = (data, callback) => {
    console.log("🔵 LOGIN DATA FROM CONTROLLER 👉", data);

    adminRepo.login(data, (err, result) => {

        if (err) {
            console.error("🔴 DB ERROR 👉", err);
            return callback(err, null);
        }

        console.log("🟢 DB RESULT 👉", result);

        if (result && result.length > 0) {
            const admin = result[0];

            console.log("🟢 ADMIN FOUND 👉", admin);
            console.log("🟢 JWT SECRET 👉", process.env.JWT_SECRET);

            const token = jwt.sign(
                {
                    id: admin.id,
                    email: admin.email,
                    role: "admin"
                },
                process.env.JWT_SECRET,
                { expiresIn: "1h" }
            );

            console.log("🟢 JWT TOKEN CREATED 👉", token);

            return callback(null, {
                success: true,
                token
            });

        } else {
            console.warn("🟡 LOGIN FAILED: USER NOT FOUND");
            return callback(null, {
                success: false,
                message: "Invalid email or password"
            });
        }
    });
};