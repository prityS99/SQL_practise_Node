const express = require("express");
const ProductController = require("../controller/product");
const product = require("../controller/product");
const authCheck = require("../middleware/authMiddleware");


const router = express.Router();


router.post("/product/create",authCheck, ProductController.createProduct);
router.get("/product", ProductController.getProduct);
router.put("/update/:id",authCheck, ProductController.updateProduct)
router.delete("/delete/:id",authCheck, ProductController.deleteProduct)

module.exports = router;