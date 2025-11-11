import { Router } from "express";
import { UserController } from "../controllers/user.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();
const userController = new UserController();

// Public routes
router.post("/login", (req, res) => userController.login(req, res));
router.post("/register", (req, res) => userController.create(req, res));

// Protected routes (require authentication)
router.get("/", authMiddleware, (req, res) => userController.getAll(req, res));
router.get("/:id", authMiddleware, (req, res) => userController.getById(req, res));
router.put("/:id", authMiddleware, (req, res) => userController.update(req, res));
router.delete("/:id", authMiddleware, (req, res) => userController.delete(req, res));

export default router;
