//create users function
const db = require("../models/userModel");

const createFactory = (table) => {
  return async function (req, res) {
    try {
      const data = req.body;

      if (!data) {
        return res.status(400).json({ error: "All fields are required" });
      }

      const keys = Object.keys(data).join(", ")
      const placeHolders = Object.keys(data).map(() => "?").join(", ")

      const query = `
        INSERT INTO ${table} (${keys}) VALUES (${placeHolders});
      `;

      const dbResponse = await new Promise((resolve, reject) => {
        db.run(query, Object.values(data), function (err) {
          if (err) {
            return reject(err);
          }
          resolve(this.lastID);
        });
      });

      res.status(201).json({
        message: "data created successfully",
        dataId: dbResponse
      });

    } catch (err) {
      if (err.code === 'SQLITE_CONSTRAINT') {
        return res.status(409).json({ error: "user already exists" });
      }
      res.status(500).json({ error: err.message });
    }
  };
};

//get all users funtion

const getallFactory = (table) => {
  return async function (req, res) {
    try {
      const query = `SELECT * FROM ${table};`;

      const allUsers = await new Promise((resolve, reject) => {
        db.all(query, [], (err, rows) => {
          if (err) return reject(err);
          resolve(rows);
        });
      });

      res.status(200).json({ users: allUsers });

    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };
};




const getFactoryById = (table) => {
  return async function (req, res) {
    try {
     const {id} = req.params

      const query = `
      SELECT * from ${table} where user_id = ${id}
    `
      const dbResponse = await new Promise((resolve, reject) => {
        db.get(query, [], (err, row) => {
          if (err) {
            return reject(err)
          }
          resolve(row)

        });
      });

      res.status(200).json({
        user: dbResponse
      })
    }
    catch(err){
      res.status(400).json({
        error : err.message
      })
    }
  }
}


const deleteFactoryById = (table) => {
  return async function (req, res) {
    try {
     const payload = req.body;
     const keys = Object.keys(payload)
     console.log(keys)
       const conditions = keys.map(key => `${key} = ?`).join(" OR ");
         const values = keys.map(key => payload[key]);



      const query = `
      DELETE FROM ${table} where ${conditions}
    `
      const dbResponse = await new Promise((resolve, reject) => {
        db.run(query, values, (err, row) => {
          if (err) {
            return reject(err)
          }
          resolve()

        });
      });

      res.status(200).json({
        msg : `data deleted sucessfully`
      })
    }
    catch(err){
      res.status(400).json({
        error : err.message
      })
    }
  }
}


/*onst updateDataFactory = (table)=>{
  return async function(req,res){
    try{
      const {id} = req.params
      const payload = req.body;
      const keys = Object.keys(payload);

      
      const setClause = keys.map(key => `${key} = ?`).join(", ");

      const values = Object.values(payload);

      const query = `UPDATE ${table} SET ${setClause} WHERE user_id = ?;
      `
     const dbResponse = await new Promise((resolve,reject) =>{
       db.run(query,[...values,id],(err,row) =>{
         if (err){
          return  reject(err)
         }
        resolve(row)
       })
     })

     res.status(200).json({
      msg : 'Data updated Sucessfully',
      user : dbResponse
     })
    }catch(err){
      res.status(404).json({
        error  : "Failed to updating data"
      })
    }
  }
}*/

const updateDataFactory = (table) => {
  return async function (req, res) {
    try {
      const { id } = req.params;
      const payload = req.body;

       const keys = Object.keys(payload); 
      const values = Object.values(payload);

      if (keys.length === 0) {
        return res.status(400).json({ error: "No fields to update" });
      }

     const setClause = Object.keys(payload).map(key => `${key} = ?`).join(", ");
      const query = `UPDATE ${table} SET ${setClause} WHERE user_id =?`;

      const dbResponse = await new Promise((resolve, reject) => {
        db.run(query, [...values, id], function (err) {
          if (err) return reject(err);
          resolve({ changes: this.changes });
        });
      });

      if (dbResponse.changes === 0) {
        return res.status(404).json({ error: "No matching record found to update" });
      }

      res.status(200).json({
        msg: "Data updated successfully",
        result: dbResponse
      });
    } catch (err) {
      res.status(500).json({
        error: "Failed to update data",
        details: err.message
      });
    }
  };
};



module.exports = { createFactory, getallFactory,getFactoryById ,deleteFactoryById,updateDataFactory};