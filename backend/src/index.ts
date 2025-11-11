import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import userRoutes from "./routes/user.routes";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Main route
app.get("/", (req, res) => {
  res.send("API funcionando 🚀");
});

// API routes
app.use("/api/users", userRoutes);

// Legacy test routes (can be removed later)
app.get("/api/teste", (req, res) => {
  res.json({ 
    message: "Teste de API",
    timestamp: new Date(),
    status: "success"
  });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));