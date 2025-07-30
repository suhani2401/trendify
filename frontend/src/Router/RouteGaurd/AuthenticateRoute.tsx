import { type PropsWithChildren, Suspense } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { ROUTES } from "@/constant/routesPath";
import type { UsersSlice } from "@/interfaces";

const AuthenticateRoute: React.FC<PropsWithChildren> = ({ children }) => {
  const isLoggedIn = useSelector((state: UsersSlice) => state.loggedInUser);

  if (!isLoggedIn) {
    return <Navigate to={ROUTES.LOGIN.path} />;
  }

  return <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>;
};

export default AuthenticateRoute;
