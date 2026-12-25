"use client";

import NotFound from "@/app/not-found";
import { protectedRoutes, routes } from "@/resources";
import { isProtectedPath } from "@/utils/protectedPath";
import { Button, Column, Heading } from "@once-ui-system/core";
import { usePathname } from "next/navigation";

interface RouteGuardProps {
  children: React.ReactNode;
}

// src/proxy.ts rewrites a protected page to /locked for visitors without
// access, so that is the pathname the server renders with.
const LOCKED_PATH = "/locked";

function isRouteEnabled(pathname: string | null): boolean {
  if (!pathname) return false;
  // Static exports can pass /about/ rather than /about. Normalize before checking routes.
  pathname = pathname === "/index" ? "/" : pathname.replace(/\/+$/, "") || "/";
  if (pathname === LOCKED_PATH) return true;

  if (pathname in routes) {
    return routes[pathname as keyof typeof routes];
  }

  const dynamicRoutes = ["/blog", "/work"] as const;
  for (const route of dynamicRoutes) {
    if (pathname.startsWith(`${route}/`) && routes[route]) {
      return true;
    }
  }

  return false;
}

const RouteGuard: React.FC<RouteGuardProps> = ({ children }) => {
  const pathname = usePathname();
  const routeEnabled = isRouteEnabled(pathname);
  const isPasswordRequired = pathname === LOCKED_PATH || (pathname !== null && isProtectedPath(pathname, protectedRoutes));

  if (!routeEnabled) {
    return <NotFound />;
  }

  if (isPasswordRequired) {
    return (
      <Column paddingY="128" maxWidth="24rem" gap="24" horizontal="center">
        <Heading align="center" wrap="balance">This sample project is not available in the static preview.</Heading>
        <Button href="/work">Back to work</Button>
      </Column>
    );
  }

  return <>{children}</>;
};

export { RouteGuard };
