import express from "express";
import { UserController } from "./user.controller";

const router = express.Router();

router.get("/all-user", UserController.getAllUser);
router.get("/:id", UserController.getSingleUser);
router.post("/create-user", UserController.createUser);
router.post("/login", UserController.loginUser)
router.patch("/:id", UserController.updateSingleUser);
router.delete("/:id", UserController.deleteUser);

export const userRouter = router;
