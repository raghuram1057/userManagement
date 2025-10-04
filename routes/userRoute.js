const express = require("express");
const userRouter = express.Router();
const {createUserHandler,getallUsersHandler,getDataByIdHandler, deleteDataByIdHandler, updateDataHandler} = require("../controllers/userController");

const checkInput = (req,res,next)=>{
    if (req.method == "POST"){
        const userDetails = req.body
        const isEmpty = Object.keys(userDetails).length === 0;
        if (isEmpty){
            res.status(400).json({
                status:"failure",
                message:"user Details are empty"
            })
        }else{
            next()
        }

    }
}

userRouter.post("/create",checkInput,createUserHandler);
userRouter.get("/",getallUsersHandler);
userRouter.get("/:id",getDataByIdHandler);
userRouter.delete("/delete",deleteDataByIdHandler);
userRouter.put("update/:id",updateDataHandler)
module.exports = userRouter;