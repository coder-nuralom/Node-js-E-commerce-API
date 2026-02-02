import express from "express";
import {
  addProduct,
  deleteProudctById,
  getAllProducts,
  getProductById,
  updateProductById,
} from "../controllers/product.controller.js";
const router = express.Router();

//add product
//@api method:- post
//@api endPoint:- api/product/add
router.post("/add", addProduct);

// All Products
//@api method:- get
//@api endPoint:- api/product/
router.get("/all", getAllProducts);

//get product by id
//@api method:- get
//@api endPoint:- api/product/:id
router.get("/:id", getProductById);

//update product by id
//@api method:- put
//@api endPoint:- api/product/:id
router.put("/:id", updateProductById);

//delete product by id
//@api method:- delete
//@api endPoint:- api/product/:id
router.delete("/:id", deleteProudctById);

export default router;
