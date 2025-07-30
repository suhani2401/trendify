import { lazy } from "react";
import { Navigate, type RouteObject } from "react-router-dom";

const Register = lazy(() => import("@/pages/Auth/Register"));
const Login = lazy(() => import("@/pages/Auth/Login"));
const Feed = lazy(() => import("@/pages/Feed/Feed"));
const Messages = lazy(() => import("@/pages/Feed/Messages"));
const Friends = lazy(() => import("@/pages/Feed/Friends"));
const Profile = lazy(() => import("@/pages/Feed/Profile"));
const Settings = lazy(() => import("@/pages/Feed/Settings"));

export type RoutesType = {
  [key in
    | "LOGIN"
    | "REGISTER"
    | "FEED"
    | "MESSAGES"
    | "FRIENDS"
    | "PROFILE"
    | "SETTINGS"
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
  MESSAGES: {
    path: "/messages",
    routeType: "authenticate",
    element: <Messages />,
  },
  FRIENDS: {
    path: "/friends",
    routeType: "authenticate",
    element: <Friends />,
  },
  PROFILE: {
    path: "/profile",
    routeType: "authenticate",
    element: <Profile />,
  },
  SETTINGS: {
    path: "/settings",
    routeType: "authenticate",
    element: <Settings />,
  },
  NOT_FOUND: {
    path: "*",
    routeType: "public",
    element: <Navigate to={"/"} />,
  },
};
