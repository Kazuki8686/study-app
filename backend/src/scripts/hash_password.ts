import { BcryptPasswordService } from "@/infrastracture/bcrypt/BcryptPasswordService.js";
import readline from "readline";

const passwordService = new BcryptPasswordService();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Password: ", async (password: string) => {
  const hashed = await passwordService.Hash(password);
  console.log(hashed);
  rl.close();
});
