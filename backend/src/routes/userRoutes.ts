import { Router } from "express";
import { UserController } from "../controllers/userController";

const router = Router();

router.post("/login", UserController.login);

// Registrar nuevo usuario
router.post("/register", UserController.register);

// Obtener todos los usuarios
router.get("/users", UserController.getAllUsers);

// Adicionados 
router.get('/me', UserController.getMe)
router.post('/add-score', UserController.addScore)

export default router;