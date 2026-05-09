import AppRoute from "@/app/_components/AppRoute";
import Dashboard from "@/features/dashboard";

export default function HomePage() {
  return (
    <AppRoute>
      <Dashboard />
    </AppRoute>
  );
}
