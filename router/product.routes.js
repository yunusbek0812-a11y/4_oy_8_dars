const { Router } = require("express")
const { getAllProducts, getOneproduct, addProduct, updateProduct, deleteProduct } = require("../controller/product.controller")
const authorization = require("../middleware/authorization")

const productRouter = Router()

productRouter.get("/get_all_products",getAllProducts)
productRouter.get("/get_one_product/:id",getOneproduct)
productRouter.post("/add_product",authorization,addProduct)
productRouter.patch("/update_product/:id",authorization,updateProduct)
productRouter.delete("/delete_products",authorization,deleteProduct)

module.exports = productRouter 