import { type PropsWithChildren, Suspense } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { ROUTES } from "../../constant/routesPath";
import type { Users } from "../../redux/ducks/interface";

const AuthenticateRoute: React.FC<PropsWithChildren> = ({ children }) => {
  const isLoggedIn = useSelector((state: Users) => state.loggedInUser);

  if (!isLoggedIn) {
    return <Navigate to={ROUTES.HOME.path} />;
  }

  return <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>;
};

export default AuthenticateRoute;
