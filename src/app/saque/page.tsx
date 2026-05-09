import AppRoute from "@/app/_components/AppRoute";
import AccountCenter from "@/features/account";

export default function WithdrawPage() {
  return (
    <AppRoute>
      <AccountCenter view="withdraw" />
    </AppRoute>
  );
}
