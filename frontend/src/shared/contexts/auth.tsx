import Cookies from "js-cookie";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { LoginApi, VerifyToken } from "../api/api";

type ErrorHandler = (msg: string) => void;

interface TokenStatus {
  token: string;
  status: "loading" | "unexist" | "exsist"
}

interface AuthContextValue {
  tokenState: TokenStatus;
  isAuthorized: boolean | null;
  login: (password: string, handler: ErrorHandler) => Promise<boolean>;
  logout: () => void;
  verify: (handler: ErrorHandler) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("Auth Context is undefined");
  return ctx;
}

export function AuthContextProvider({ children }: { children: ReactNode }) {
  const [tokenState, setTokenState] = useState<TokenStatus>({
    token: "",
    status: "loading",
  });
  const [isAuthorized, setAuthorized] = useState<boolean | null>(null);

  useEffect(() => {
    const t = Cookies.get("token");
    if (!t || t === "") {
      setTokenState({ token: "", status: "unexist" });
      setAuthorized(false);
      return;
    }
    setTokenState({ token: t, status: "exsist" });
    setAuthorized(null);
  }, []);

  const login = useCallback(async (password: string, handler: ErrorHandler): Promise<boolean> => {
    try {
      const t = await LoginApi(password);
      Cookies.set("token", t, {
        expires: 7,
        secure: true,
        sameSite: "lax",
      });
      setTokenState({ token: t, status: "exsist" });
      setAuthorized(true);
      return true;
    } catch (err) {
      setTokenState({ token: "", status: "unexist" });
      setAuthorized(false);
      handler((err as Error).message);
      return false;
    }
  }, []);

  const logout = useCallback(() => {
    Cookies.remove("token");
    setTokenState({ token: "", status: "unexist" });
    setAuthorized(false);
  }, []);

  const verify = useCallback(async (handler: ErrorHandler) => {
    if (isAuthorized) return;
    if (tokenState.status === "unexist") {
      handler("ログインしてください");
      return;
    }
    if (tokenState.status === "loading") return;
    try {
      const authorized = await VerifyToken(tokenState.token);
      setAuthorized(authorized);
      if (!authorized) {
        handler("認証に失敗しました");
      }
    } catch (err) {
      setAuthorized(false);
      handler((err as Error).message);
    }
  }, [tokenState, isAuthorized]);

  return <AuthContext.Provider value={{ tokenState, isAuthorized, verify, logout, login }}>{children}</AuthContext.Provider>
}
