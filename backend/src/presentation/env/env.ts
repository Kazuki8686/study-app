export function findEnv(name: string): string {
  if (process.env[name]) {
    return process.env[name];
  } else {
    throw new Error(`Env: ${name} is undefined`);
  }
}
