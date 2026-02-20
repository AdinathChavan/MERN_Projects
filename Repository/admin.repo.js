const db = require("../database.config");

exports.registerAdmin = (admin, callback)=>{

    const sql = "insert into admin values(?,?,?,?,?,?,?)";

    db.query(sql,[admin.id, admin.name, admin.email, admin.password, admin.mobile, admin.gender, admin.address], (err, result)=>{
        if(err){
            callback(err, null);
        }
        else{
            callback(null, result);
        }
    })

}

exports.addProduct = (product, callback)=>{
    
    const sql = "insert into product(name,prize,stock,category,url) values(?,?,?,?,?)";
    console.log("product details in repository.....");
    console.log(product);

    db.query(sql,[product.name,product.prize,product.stock,product.category,product.url], (err, result)=>{
        if(err){
            callback(err, null);
        }else{
            callback(null, result);
        }
    });
}

exports.deleteProduct = (product, callback)=>{
    const sql = "delete from product where name=?";

    db.query(sql,[product.name],(err, result)=>{
        if(err){
            callback(err,null);
        }else{
            callback(null, result);
        }
    })
}

exports.login = (data, callback)=>{
    const sql = "select *from admin where email=? and password=?"

    db.query(sql,[data.email, data.password],(err, result)=>{
        if(err){
            callback(err, null);
        }else{
            callback(null, result);
        }
    })
}

exports.getProducts = (callback)=>{
    const sql = "select *from product";

    db.query(sql,(err, result)=>{
        if(err){
            callback(err, null);
        }
        else{
            callback(null, result);
        }
    })
}