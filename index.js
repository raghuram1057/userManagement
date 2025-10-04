const express = require("express");
const sqlite3 = require("sqlite3").verbose()

const userRouter = require("./routes/userRoute")

const app = express();
app.use(express.json())
app.use("/users",userRouter)


/*const db = new sqlite3.Database("./user.db",err =>{
    try{
        console.log("connected useDB");
    }
    catch(err){
        console.log(err.message)
    }
})
*/



app.listen(4000,() =>{
    console.log("server runnning at 3000");
});



/*db.run(`CREATE TABLE IF NOT EXISTS user (
  user_id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_name VARCHAR(50),
  phone_num INTEGER,
  email TEXT UNIQUE
)`);


app.post("/users/create",(req,res) =>{
    const {userName,phoneNum,email} = req.body;
    if (!userName || !phoneNum || !email) {
        return res.status(400).json({ error: "All fields are required" });
    }

    const query = `insert into user (user_name,phone_num,email) values(?,?,?)`
    db.run(query, [userName, phoneNum, email], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({ message: "User created", user_id: this.lastID });
    });

})

app.get("/users",(req,res)=>{
    const query = `select * from user`;
    db.all(`SELECT * FROM user`, [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });

})

app.delete("/user/delete",(req,res)=>{
    db.run(`DROP TABLE IF EXISTS user`);
})
*/

