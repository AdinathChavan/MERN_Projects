const userRepo = require("../Repository/user.repo")

exports.registerUser = (user, callback)=>{

    userRepo.registerUser(user, callback);

}

exports.loginUser = (data, callback)=>{

    userRepo.loginUser(data,(err, result)=>{
        if(err){
            callback(err, null);
        }
        if(result.length>0){
        
            callback(null, true);
        }
        else{
            callback(null, false)
        }
    });
}

exports.addProduct = (data, callback)=>{
    userRepo.addtoCart(data, (err, result)=>{
        if(err){
            callback(err, null);
        }
        else{
            callback(null, result);
        }
    })
}

exports.deleteProduct=(id, callback)=>{
    userRepo.deleteProduct(id, (err, result)=>{
        if(err){
            callback(err, null);
        }else{
            callback(null, result);
        }
    })
}


exports.getAll = (callback)=>{
    userRepo.getAll(callback);
}



exports.addToCart = (req, callback)=>{

   const email = req.user.email;
   const id = req.user.id;


   const user = {email, id};
   const product = req.body;

    userRepo.addToCart(product,user,callback);
}

exports.profile=(req, callback)=>{
    userRepo.profile(req, callback);
}

exports.getCart = (req, callback)=>{
    userRepo.getCart(req, callback);
}