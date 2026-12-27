export interface PasswordService {
  Compare(password: string, hashed: string): Promise<void>;
  Hash(password: string): Promise<string>;
}
