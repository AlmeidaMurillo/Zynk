import AppRoute from "@/app/_components/AppRoute";
import AccountCenter from "@/features/account";

export default function HistoryPage() {
  return (
    <AppRoute>
      <AccountCenter view="history" />
    </AppRoute>
  );
}
