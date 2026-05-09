import AppRoute from "@/app/_components/AppRoute";
import CompetitionMode from "@/features/competition";

export default function RewardsPage() {
  return (
    <AppRoute>
      <CompetitionMode mode="rewards" />
    </AppRoute>
  );
}
