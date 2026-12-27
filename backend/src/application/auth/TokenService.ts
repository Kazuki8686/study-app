export interface TokenService {
  Sign(): Promise<string>;
  Verify(token: string): Promise<void>;
}
