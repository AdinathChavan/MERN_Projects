
const db = require("../database.config");

const jwt = require("jsonwebtoken");

exports.registerUser = (user, callback)=>{

    const sql = "INSERT INTO users (name, email, password, mobile, gender) VALUES (?, ?, ?, ?, ?)";

    const getId = "select id from users where email=?"

    const createCart = "insert into cart(user_id) values(?)"

    db.query(sql,[user.name, user.email, user.password, user.mobile, user.gender], (err, result)=>{
        if(err){
            callback(err, null);
        }
        
        db.query(getId,[user.email],(err, userid)=>{
            if(err){
                callback(err, null);
            }

            const id= userid[0].id;

            console.log("user id..."+id);

        db.query(createCart, [id], (err, cart)=>{
            if(err){
                 callback(err, null);
            }
        })

         callback(null, result);

        })
    })

}

exports.loginUser = (data, callback)=>{
    
    const sql = "select *from users where email=? and password=?";

    db.query(sql, [data.email, data.password], (err, result)=>{

        if(err){
            callback(err, null);
        }
       else{
        callback(null, result);
       }
    })
}


exports.deleteProduct=(id, callback)=>{
    const sql = "DELETE FROM cart_items WHERE cart_item_id = ?";

    db.query(sql,[id],(err, result)=>{
        if(err){
            callback(err,null);
        }
        else{
            callback(null, result);
        }
    })
}

exports.getAll=(callback)=>{
    const sql = "select *from users";

    db.query(sql, (err, result)=>{
        if(err){
            callback(err, null);
        }else{
            callback(null, result);
        }
    })
}

exports.addToCart = (product, user, callback) => {

    const getUserIdSql = "SELECT id FROM users WHERE email = ?";
    const getCartSql = "SELECT cart_id FROM cart WHERE user_id = ?";
    const insertSql = `
      INSERT INTO cart_items (cart_id, product_id, product_name,price,url)
      VALUES (?, ?, ?, ?, ?)
    `;
    const productsql = "select product_id, url from product where name= ?";

    // 1️⃣ get user id
    db.query(getUserIdSql, [user.email], (err, userResult) => {
        if (err) return callback(err,null);

        if (userResult.length === 0) {
            return callback("User not found");
        }

        const userId = userResult[0].id;

        db.query(productsql,[product.name],(err, productResult)=>{
            if(err){
                return callback(err);
            }
        
        const productid = productResult[0].product_id;
        const url = productResult[0].url;
        

        // 2️⃣ get cart id
        db.query(getCartSql, [userId], (err, cartResult) => {
            if (err) return callback(err);

            if (cartResult.length === 0) {
                return callback("Cart not found");
            }

            const cartId = cartResult[0].cart_id;

            // 3️⃣ insert cart item
            db.query(
                insertSql,
                [
                    cartId,
                    productid,
                    product.name,
                    product.prize,
                    url
                ],
                (err, result) => {
                    if (err) return callback(err,null);
                    callback(null, result);
                }
            );
        });
    });
     });
};


exports.profile=(req, callback)=>{

    const sql = "select *from users where email=?";

    db.query(sql, [req.user.email], (err, result)=>{
        if(err){
            callback(err, null);
        }
        else{
            callback(null, result);
        }
    })
}


exports.getCart = (req, callback)=>{

    const usersql = "select id from users where email=?";
    const cartsql = "select cart_id from cart where user_id=?";
    const itemsql = "select *from cart_items where cart_id=?";

     db.query(usersql, [req.user.email], (err, userResult) => {

        console.log(req.user.email);
        if (err) return callback(err,null);

        if (userResult.length === 0) {
            return callback("User not found");
        }

        const userid= userResult[0].id;

        console.log("user id ..."+userid);

        db.query(cartsql, [userid], (err, cartId)=>{
            if(err) {
                return callback(err, null);
            }

            const cartid = cartId[0].cart_id;

            console.log("cart id ...."+cartid);

        

            db.query(itemsql,[cartid], (err, result)=>{
                if(err){
                    return callback(err, null);
                }else{
                    
                    return callback(null, result);
                }
            })


        })
    })
}
