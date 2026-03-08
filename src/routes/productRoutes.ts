import { Router } from "express";
import {
  getProducts,
  createProduct,
  updateProduct,
  removeProduct,
} from "../controllers/productController";

const router = Router();

router.get("/", getProducts);
router.post("/", createProduct);
router.put("/", updateProduct);
router.delete("/", removeProduct);

export default router;
