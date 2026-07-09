import express from 'express';
import {
  createProduct,
  getAllProducts,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

const router = express.Router();

// route to create product
router.post("/add", createProduct);

//route to get all products
router.get("/", getAllProducts);

//route to update product
router.put("/update/:id", updateProduct);

//router to delete product
router.delete("/delete/:id", deleteProduct);

export default router;