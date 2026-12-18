import bcrypt from "bcrypt"
import { BCRYPT_HASH_SALT } from "../shared/constants/constants.js"
import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Password: ", async (password: string) => {
  const hashed = await bcrypt.hash(password, BCRYPT_HASH_SALT);
  console.log(hashed);
  rl.close();
})
