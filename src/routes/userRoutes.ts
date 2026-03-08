import { Router } from "express";
import {
  getUsers,
  createUser,
  updateUser,
  removeUser,
} from "../controllers/userController";

const router = Router();

/*  #swagger.tags = ['Users'] */

router.get("/", getUsers);
router.post("/", createUser);
router.put("/", updateUser);
router.delete("/", removeUser);

export default router;
