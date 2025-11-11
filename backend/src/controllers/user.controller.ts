import { Request, Response } from "express";
import { UserService } from "../services/user.service";
import { CreateUserDTO, UpdateUserDTO, LoginDTO } from "../models/user.model";

export class UserController {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  async getAll(req: Request, res: Response): Promise<void> {
    try {
      const users = await this.userService.getAllUsers();
      res.json(users);
    } catch (error) {
      res.status(500).json({ 
        message: "Error fetching users", 
        error: error instanceof Error ? error.message : "Unknown error" 
      });
    }
  }

  async getById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const user = await this.userService.getUserById(id);
      
      if (!user) {
        res.status(404).json({ message: "User not found" });
        return;
      }

      res.json(user);
    } catch (error) {
      res.status(500).json({ 
        message: "Error fetching user", 
        error: error instanceof Error ? error.message : "Unknown error" 
      });
    }
  }

  async create(req: Request, res: Response): Promise<void> {
    try {
      const userData: CreateUserDTO = req.body;
      
      if (!userData.name || !userData.email || !userData.password) {
        res.status(400).json({ message: "Name, email and password are required" });
        return;
      }

      const user = await this.userService.createUser(userData);
      res.status(201).json(user);
    } catch (error) {
      if (error instanceof Error && error.message === "Email already exists") {
        res.status(409).json({ message: error.message });
        return;
      }
      res.status(500).json({ 
        message: "Error creating user", 
        error: error instanceof Error ? error.message : "Unknown error" 
      });
    }
  }

  async update(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const userData: UpdateUserDTO = req.body;
      
      const user = await this.userService.updateUser(id, userData);
      res.json(user);
    } catch (error) {
      if (error instanceof Error && error.message === "User not found") {
        res.status(404).json({ message: error.message });
        return;
      }
      res.status(500).json({ 
        message: "Error updating user", 
        error: error instanceof Error ? error.message : "Unknown error" 
      });
    }
  }

  async delete(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      await this.userService.deleteUser(id);
      res.status(204).send();
    } catch (error) {
      if (error instanceof Error && error.message === "User not found") {
        res.status(404).json({ message: error.message });
        return;
      }
      res.status(500).json({ 
        message: "Error deleting user", 
        error: error instanceof Error ? error.message : "Unknown error" 
      });
    }
  }

  async login(req: Request, res: Response): Promise<void> {
    try {
      const loginData: LoginDTO = req.body;
      
      if (!loginData.email || !loginData.password) {
        res.status(400).json({ message: "Email and password are required" });
        return;
      }

      const authResponse = await this.userService.login(loginData);
      res.json(authResponse);
    } catch (error) {
      if (error instanceof Error && error.message === "Invalid credentials") {
        res.status(401).json({ message: error.message });
        return;
      }
      res.status(500).json({ 
        message: "Error during login", 
        error: error instanceof Error ? error.message : "Unknown error" 
      });
    }
  }
}
