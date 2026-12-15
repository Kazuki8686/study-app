import express from "express";
import { PASSWORD, PORT } from "./env";
import bcrypt from "bcrypt";
import { GenerateToken } from "./jwt";

const app = express();

app.use(express.json());

app.get("/health", (_req, res) => {
  return res.send("Study App Is Running");
});

app.post("/login", async (req, res) => {
  const { password } = req.body as { password: string };
  const isMatch = await bcrypt.compare(password, PASSWORD);
  if (isMatch) {
    const token = GenerateToken();
    res.status(200).json({ token });
  }
  res.status(401).send("Unauthorized");
});

app.listen(PORT, () => console.log(`Study App Is Running At :${PORT}`));

