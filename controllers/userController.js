const db = require("../models/userModel");

const { createFactory, getallFactory,getFactoryById, deleteFactoryById, updateDataFactory} = require("../utility/crudFactory")

const createUserHandler = createFactory("users");
const getallUsersHandler = getallFactory("users");
const getDataByIdHandler = getFactoryById("users");
const deleteDataByIdHandler = deleteFactoryById("users");
const updateDataHandler = updateDataFactory("users");

module.exports = {createUserHandler,getallUsersHandler,getDataByIdHandler,deleteDataByIdHandler,updateDataHandler};