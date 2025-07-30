import { type PropsWithChildren, Suspense } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { ROUTES } from "@/constant/routesPath";
import type { UsersSlice } from "@/interfaces";

export const UnAuthenticateRoute: React.FC<PropsWithChildren> = ({
  children,
}) => {
  const isLoggedIn = useSelector((state: UsersSlice) => state.loggedInUser);

  if (!isLoggedIn) {
    return <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>;
  }

  return <Navigate to={ROUTES.FEED.path} />;
};

export default UnAuthenticateRoute;
