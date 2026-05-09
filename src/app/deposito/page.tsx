import AppRoute from "@/app/_components/AppRoute";
import AccountCenter from "@/features/account";

export default function DepositPage() {
  return (
    <AppRoute>
      <AccountCenter view="deposit" />
    </AppRoute>
  );
}
