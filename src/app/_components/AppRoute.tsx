import type { ReactNode } from "react";
import AppShell from "@/components/AppShell";

type AppRouteProps = {
  children: ReactNode;
};

export default function AppRoute({ children }: AppRouteProps) {
  return <AppShell>{children}</AppShell>;
}
