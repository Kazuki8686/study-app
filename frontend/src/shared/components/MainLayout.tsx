import { Link, Outlet } from "react-router"
import Header from "./Header";
import { useAuth } from "../contexts/auth";
import { useError } from "../contexts/error";
import { useEffect } from "react";

const MainLayout = () => {
  const { tokenState, verify, isAuthorized } = useAuth();
  const { setError } = useError();

  useEffect(() => {
    verify((msg) => setError(msg));
  }, [tokenState]);

  return (
    <>
      {
        isAuthorized !== false ? <>
          <Header />
          <main>
            <Outlet />
          </main>
        </> : <Link to="/login" className="my-5 flex justify-center text-blue-400">ログインページへ</Link>
      }
    </>
  );
};

export default MainLayout;
