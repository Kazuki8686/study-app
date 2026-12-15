import express from "express";
import { PASSWORD, PORT } from "../utils/env.js";
import bcrypt from "bcrypt";
import { GenerateToken } from "../utils/jwt.js";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cors())

app.get("/health", (_req, res) => {
  return res.send("Study App Is Running");
});

app.post("/login", async (req, res) => {
  const { password } = req.body as { password: string };
  const isMatch = await bcrypt.compare(password, PASSWORD);
  if (isMatch) {
    const token = GenerateToken();
    return res.status(200).json({ token });
  }
  return res.status(401).send("Unauthorized");
});

app.listen(PORT, () => console.log(`Study App Is Running At :${PORT}`));

