"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, ReactNode } from "react";

type RouteTarget =
  | string
  | {
      pathname?: string;
    };

type ActiveState = {
  isActive: boolean;
};

type BaseLinkProps = Omit<ComponentProps<typeof NextLink>, "href" | "className"> & {
  to?: RouteTarget;
  href?: string;
  className?: string;
  state?: unknown;
  children: ReactNode;
};

type NavLinkProps = Omit<BaseLinkProps, "className"> & {
  className?: string | ((state: ActiveState) => string);
  end?: boolean;
};

function toHref(to: RouteTarget = "/") {
  if (typeof to === "string") {
    return to;
  }

  return to.pathname || "/";
}

function isPathActive(pathname: string, href: string, end: boolean) {
  const cleanHref = href.split("#")[0] || "/";

  if (end || cleanHref === "/") {
    return pathname === cleanHref;
  }

  return pathname === cleanHref || pathname.startsWith(`${cleanHref}/`);
}

export function Link({ to = "/", href, children, ...props }: BaseLinkProps) {
  const nextHref = href || toHref(to);
  const { state, ...safeProps } = props;

  return (
    <NextLink href={nextHref} {...safeProps}>
      {children}
    </NextLink>
  );
}

export function NavLink({
  to = "/",
  href,
  className,
  end = false,
  children,
  ...props
}: NavLinkProps) {
  const pathname = usePathname();
  const nextHref = href || toHref(to);
  const active = isPathActive(pathname, nextHref, end);
  const resolvedClassName =
    typeof className === "function" ? className({ isActive: active }) : className;
  const { state, ...safeProps } = props;

  return (
    <NextLink className={resolvedClassName} href={nextHref} {...safeProps}>
      {children}
    </NextLink>
  );
}

export function useLocation() {
  const pathname = usePathname();

  if (typeof window === "undefined") {
    return { pathname, hash: "" };
  }

  return { pathname, hash: window.location.hash };
}
