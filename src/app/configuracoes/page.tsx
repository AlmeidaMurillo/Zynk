import AppRoute from "@/app/_components/AppRoute";
import AccountCenter from "@/features/account";

export default function SettingsPage() {
  return (
    <AppRoute>
      <AccountCenter view="profile" />
    </AppRoute>
  );
}
