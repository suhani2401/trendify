import { lazy } from "react";
import { Navigate, type RouteObject } from "react-router-dom";

const Register = lazy(() => import("../pages/Auth/Register"));
const Login = lazy(() => import("../pages/Auth/Login"));
const Feed = lazy(() => import("../pages/Feed"));

export type RoutesType = {
  [key in
    | "LOGIN"
  | "REGISTER"
  | "FEED"
    | "NOT_FOUND"]: {
    path: string;
    headerName?: string;
    routeType: "public" | "authenticate" | "un-authenticate";
    element: RouteObject["element"];
  };
};

export const ROUTES: RoutesType = {
  LOGIN: {
    path: "/login",
    routeType: "un-authenticate",
    element: <Login />,
  },
  REGISTER: {
    path: "/register",
    routeType: "un-authenticate",
    element: <Register />,
  },
  FEED: {
    path: "/",
    routeType: "authenticate",
    element: <Feed />,
  },
  NOT_FOUND: {
    path: "*",
    routeType: "public",
    element: <Navigate to={"/"} />,
  },
};
