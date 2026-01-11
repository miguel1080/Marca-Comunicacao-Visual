import { Router } from "express";
import { UserController } from "../controllers/UserController.js";
import { IAController } from "../controllers/IAController.js";

const router = Router();

router.post("/cadastro", UserController.create);

router.post("/login", UserController.login);

router.post("/ChatIA", IAController.textPrompt);


router.post("/reset-senha", UserController.resetPassword);

router.get("/", UserController.getAll);

router.delete("/", UserController.deleteAll);



export default router;
