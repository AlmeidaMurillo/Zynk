import AppRoute from "@/app/_components/AppRoute";
import AccountCenter from "@/features/account";

export default function ProfilePage() {
  return (
    <AppRoute>
      <AccountCenter view="profile" />
    </AppRoute>
  );
}
