import { Outlet } from "react-router"
import Header from "./Header";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { VerifyToken } from "../api/api";

const MainLayout = () => {
  const [authorized, setAuthorized] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const token = Cookies.get("token");
    if (token === "" || !token) {
      setAuthorized(false);
      return;
    }

    const verify = async (token: string) => {
      setLoading(true);
      try {
        const isAuthorized = await VerifyToken(token);
        setAuthorized(isAuthorized);
      } catch (err) {
        setAuthorized(false);
      } finally {
        setLoading(false);
      }
    };

    verify(token);
  }, []);

  return (
    <>
      <Header />
      <main>
        {
          loading ? <p className="flex justify-center mt-5">Now Loading</p> : <>
            {
              authorized ? <Outlet /> : <p className="flex justify-center mt-5">認証に失敗しました</p>
            }
          </>
        }
      </main>
    </>
  );
};

export default MainLayout;
