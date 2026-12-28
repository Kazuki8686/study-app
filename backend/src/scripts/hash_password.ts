import { Pbkdf2PasswordService } from "@/infrastracture/pbkdf2/Pbkdf2PasswordService.js";
import readline from "readline";

const passwordService = new Pbkdf2PasswordService();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Password: ", async (password: string) => {
  const hashed = await passwordService.Hash(password);
  console.log(hashed);
  rl.close();
});
