import { Suspense } from "react";
import {
  type RouteObject,
  RouterProvider,
  createBrowserRouter,
} from "react-router-dom";

import { ROUTES } from "@/constant/routesPath";
import AuthenticateRoute from "@/Router/RouteGaurd/AuthenticateRoute";
import UnAuthenticateRoute from "@/Router/RouteGaurd/UnAuthenticateRoute";
import ErrorBoundary from "@/common/ErrorBoundary";

const applySuspense = (routes: RouteObject[]): RouteObject[] => {
  return routes.map((route) => ({
    ...route,
    element: (
      <Suspense fallback={<div>Loading...</div>}>{route.element}</Suspense>
    ),
  }));
};

export const RoutesArray: RouteObject[] = applySuspense([
  ...Object.keys(ROUTES).map((key) => {
    const route = ROUTES[key as keyof typeof ROUTES];

    const routeObj: RouteObject = {
      path: route.path,
      element: route.element,
    };

    if (route.routeType === "authenticate") {
      routeObj["element"] = (
        <AuthenticateRoute>
            {ROUTES.FEED.path !== route.path ? (
              <ErrorBoundary path={ROUTES.FEED.path}>
                {route.element}
              </ErrorBoundary>
            ) : (
             route.element
            )}
        </AuthenticateRoute>
      );
    } else if (route.routeType === "un-authenticate") {
      routeObj["element"] = (
        <UnAuthenticateRoute>{route.element}</UnAuthenticateRoute>
      );
    }

    return routeObj;
  }),
]);

const AllRoute = createBrowserRouter(RoutesArray);

const Route = () => <RouterProvider router={AllRoute} />;

export default Route;
