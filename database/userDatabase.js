const sqlite3 = require("sqlite3").verbose()
const db = new sqlite3.Database("./user.db",err =>{
    try{
        console.log("connected useDB");
    }
    catch(err){
        console.log(err.message)
    }
})
module.exports = db;