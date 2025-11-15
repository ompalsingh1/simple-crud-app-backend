const express = require("express");
const Product = require("../models/productmodel.js");
const router = express.Router();
const {getproducts,getproduct,createproducts,updateproduct,deleteproduct} = require('../controllers/product.controller.js');




router.get('/',getproducts);

router.get('/:id',getproduct);

router.post("/", createproducts);

//upate a product 
router.put("/:id",updateproduct),

//delete a product
router.delete("/:id",deleteproduct);






module.exports = router;