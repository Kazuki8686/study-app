function findEnv(name: string): string {
  if (process.env[name]) {
    return process.env[name];
  } else {
    throw new Error(`Env: ${name} is undefined`);
  }
}
export const PORT = findEnv("PORT");
export const PASSWORD = findEnv("PASSWORD");
export const JWT_KEY = findEnv("JWT_KEY");
export const DATABASE_URL = findEnv("DATABASE_URL");
